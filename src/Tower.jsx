import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';

const easeFunctions = {
  'Linear': (t) => t,
  'Ease-In': (t) => t * t,
  'Ease-Out': (t) => t * (2 - t),
  'Ease-In-Out': (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
};

function bilinear(A, B, C, D, u, v) {
    const bottom = A.clone().lerp(B, u);
    const top = D.clone().lerp(C, u);
    return bottom.lerp(top, v);
}

export default function Tower({
  floorCount = 15,
  floorHeight = 1.2,
  slabThickness = 0.15,
  edgeCount = 4,

  minTwist = 0,
  maxTwist = Math.PI / 2,
  twistEase = 'Linear',

  minScale = 1.0,
  maxScale = 0.5,
  scaleEase = 'Linear',

  facadeU = 2,
  facadeV = 2,
  mullionThickness = 0.05,
  mullionExtrusion = 0.1,

  baseColor = '#0a1d56',
  topColor = '#ff2079',
  glassColor = '#9ec1d9',
  mullionColor = '#101015'
}) {

  // State calculations for floors and facades
  const { floorsData, glassGeo, mullionSegments } = useMemo(() => {
    const computedFloors = [];
    const colorStart = new THREE.Color(baseColor);
    const colorEnd = new THREE.Color(topColor);
    
    // Safety check
    const safeFloorCount = Math.max(1, floorCount);

    for (let i = 0; i < safeFloorCount; i++) {
        // T-factor mapping
        const t = safeFloorCount > 1 ? i / (safeFloorCount - 1) : 0;
        
        // Easing evaluations
        const tTwist = easeFunctions[twistEase] ? easeFunctions[twistEase](t) : t;
        const tScale = easeFunctions[scaleEase] ? easeFunctions[scaleEase](t) : t;
        
        // Transform Maths
        const currentScale = THREE.MathUtils.lerp(minScale, maxScale, tScale);
        const currentTwist = THREE.MathUtils.lerp(minTwist, maxTwist, tTwist);
        const floorColor = colorStart.clone().lerp(colorEnd, t);
        const currentY = i * floorHeight + floorHeight / 2;

        computedFloors.push({
            index: i,
            scale: currentScale,
            twist: currentTwist,
            y: currentY,
            color: floorColor
        });
    }

    // --- FACADE ENGINE ---
    const glassPositions = [];
    const glassIndices = [];
    let vertexCounter = 0;
    const computedMullions = [];

    const baseRadius = 2.5;

    for (let i = 0; i < safeFloorCount - 1; i++) {
        const floor = computedFloors[i];
        const nextFloor = computedFloors[i + 1];

        const y1 = floor.y + slabThickness / 2;
        const y2 = nextFloor.y - slabThickness / 2;

        for (let j = 0; j < edgeCount; j++) {
            // Find angles (ThreeJS cylinder math aligns with Math.sin and Math.cos offset by rotation)
            const angle0 = j * (2 * Math.PI / edgeCount) + floor.twist;
            const angle1 = ((j + 1) % edgeCount) * (2 * Math.PI / edgeCount) + floor.twist;

            const nextAngle0 = j * (2 * Math.PI / edgeCount) + nextFloor.twist;
            const nextAngle1 = ((j + 1) % edgeCount) * (2 * Math.PI / edgeCount) + nextFloor.twist;

            // Quadrilateral defining the architectural bay
            const A = new THREE.Vector3(baseRadius * floor.scale * Math.sin(angle0), y1, baseRadius * floor.scale * Math.cos(angle0));
            const B = new THREE.Vector3(baseRadius * floor.scale * Math.sin(angle1), y1, baseRadius * floor.scale * Math.cos(angle1));
            const D = new THREE.Vector3(baseRadius * nextFloor.scale * Math.sin(nextAngle0), y2, baseRadius * nextFloor.scale * Math.cos(nextAngle0));
            const C = new THREE.Vector3(baseRadius * nextFloor.scale * Math.sin(nextAngle1), y2, baseRadius * nextFloor.scale * Math.cos(nextAngle1));

            // Subdivide bay
            for (let u = 0; u < facadeU; u++) {
                for (let v = 0; v < facadeV; v++) {
                    const uRatio0 = u / facadeU;
                    const uRatio1 = (u + 1) / facadeU;
                    const vRatio0 = v / facadeV;
                    const vRatio1 = (v + 1) / facadeV;

                    const p00 = bilinear(A, B, C, D, uRatio0, vRatio0);
                    const p10 = bilinear(A, B, C, D, uRatio1, vRatio0);
                    const p01 = bilinear(A, B, C, D, uRatio0, vRatio1);
                    const p11 = bilinear(A, B, C, D, uRatio1, vRatio1);

                    // Add Glass Triangles
                    glassPositions.push(
                        p00.x, p00.y, p00.z,
                        p10.x, p10.y, p10.z,
                        p11.x, p11.y, p11.z,
                        p01.x, p01.y, p01.z
                    );
                    glassIndices.push(
                        vertexCounter, vertexCounter + 1, vertexCounter + 2,
                        vertexCounter, vertexCounter + 2, vertexCounter + 3
                    );
                    vertexCounter += 4;

                    // Add Mullion Sticks (Deduplicated properly)
                    computedMullions.push({ start: p00, end: p10 }); // Bottom
                    computedMullions.push({ start: p00, end: p01 }); // Left
                    
                    if (v === facadeV - 1) computedMullions.push({ start: p01, end: p11 }); // Top
                    if (u === facadeU - 1) computedMullions.push({ start: p10, end: p11 }); // Right
                }
            }
        }
    }

    const compiledGlassGeo = new THREE.BufferGeometry();
    if (glassPositions.length > 0) {
        compiledGlassGeo.setAttribute('position', new THREE.Float32BufferAttribute(glassPositions, 3));
        compiledGlassGeo.setIndex(glassIndices);
        compiledGlassGeo.computeVertexNormals();
    }

    return { floorsData: computedFloors, glassGeo: compiledGlassGeo, mullionSegments: computedMullions };
  }, [
      floorCount, floorHeight, slabThickness, edgeCount, 
      facadeU, facadeV, 
      minTwist, maxTwist, twistEase, 
      minScale, maxScale, scaleEase, 
      baseColor, topColor
  ]);

  // Handle instanced mesh for high-performance mullions rendering
  const mullionsRef = useRef();
  useEffect(() => {
      if (!mullionsRef.current || mullionSegments.length === 0) return;
      const dummy = new THREE.Object3D();
      const instanceMesh = mullionsRef.current;
      instanceMesh.count = mullionSegments.length;

      mullionSegments.forEach((seg, i) => {
          const length = seg.start.distanceTo(seg.end);
          const midPoint = seg.start.clone().lerp(seg.end, 0.5);
          
          dummy.position.copy(midPoint);
          
          // Set the 'up' vector to the outward normal so Y points Out to apply the extrusion
          const outwardNormal = midPoint.clone().setY(0).normalize();
          if (outwardNormal.lengthSq() > 0.001) {
              dummy.up.copy(outwardNormal);
          }
          dummy.lookAt(seg.end);
          
          dummy.scale.set(mullionThickness, mullionExtrusion, length); 
          dummy.updateMatrix();
          instanceMesh.setMatrixAt(i, dummy.matrix);
      });
      instanceMesh.instanceMatrix.needsUpdate = true;
  }, [mullionSegments, mullionThickness, mullionExtrusion]);


  return (
    <group>
        {/* Render Slabs */}
        {floorsData.map((f, i) => (
            <mesh 
                key={f.index} 
                position={[0, f.y, 0]} 
                rotation={[0, f.twist, 0]}
                scale={[f.scale, 1, f.scale]} // Note: Y scale remains 1 so thickness does not balloon
                castShadow
                receiveShadow
            >
                {/* Cylinder acts as custom polygons -> Using radialSegments = edgeCount */}
                <cylinderGeometry args={[2.5, 2.5, slabThickness, edgeCount]} />
                <meshStandardMaterial 
                    color={f.color} 
                    roughness={0.8}
                    metalness={0.2}
                />
            </mesh>
        ))}

        {/* Render Glass Facade */}
        {glassGeo.index && glassGeo.index.count > 0 && (
            <mesh geometry={glassGeo} castShadow receiveShadow>
                <meshPhysicalMaterial 
                    color={glassColor}
                    transparent={true}
                    opacity={0.4}
                    roughness={0.1}
                    metalness={0.9}
                    transmission={0.5} // adds glass refraction
                />
            </mesh>
        )}

        {/* Render Mullions */}
        {mullionSegments.length > 0 && (
            <instancedMesh ref={mullionsRef} args={[null, null, mullionSegments.length]} castShadow receiveShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={mullionColor} roughness={0.5} metalness={0.8} />
            </instancedMesh>
        )}
    </group>
  );
}
