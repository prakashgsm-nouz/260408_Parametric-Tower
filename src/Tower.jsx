import { useMemo } from 'react';
import * as THREE from 'three';

export default function Tower({
  floorCount = 10,
  floorHeight = 1,
  scaleFactor = 0.95,
  twistAngle = Math.PI / 8,
  baseColor = '#0d226a',
  topColor = '#e01669',
}) {
  const floors = useMemo(() => {
    const list = [];
    const colorStart = new THREE.Color(baseColor);
    const colorEnd = new THREE.Color(topColor);

    for (let i = 0; i < floorCount; i++) {
        // Calculate interpolation factor [0, 1]
        const t = floorCount > 1 ? i / (floorCount - 1) : 0;
        
        // Interpolate color per floor
        const floorColor = colorStart.clone().lerp(colorEnd, t);
        
        // Calculate scale and twist
        const currentScale = Math.pow(scaleFactor, i);
        const currentRotation = twistAngle * i;
        const currentY = i * floorHeight;

        list.push(
            <mesh 
                key={i} 
                position={[0, currentY + floorHeight / 2, 0]} 
                rotation={[0, currentRotation, 0]}
                scale={[currentScale, currentScale, currentScale]}
                castShadow
                receiveShadow
            >
                {/* using a BoxGeometry with width, height, depth */}
                <boxGeometry args={[4, floorHeight, 4]} />
                <meshStandardMaterial 
                    color={floorColor} 
                    roughness={0.2}
                    metalness={0.1}
                />
            </mesh>
        );
    }
    return list;
  }, [floorCount, floorHeight, scaleFactor, twistAngle, baseColor, topColor]);

  return (
    <group>
        {floors}
    </group>
  );
}
