import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Grid, ContactShadows } from '@react-three/drei';
import { useControls } from 'leva';
import Tower from './Tower';
import './index.css';

function App() {
  const {
    floorCount,
    floorHeight,
    scaleFactor,
    twistAngle,
    baseColor,
    topColor
  } = useControls('Tower Parameters', {
    floorCount: { value: 15, min: 1, max: 50, step: 1 },
    floorHeight: { value: 1.2, min: 0.5, max: 3.0, step: 0.1 },
    scaleFactor: { value: 0.96, min: 0.5, max: 1.05, step: 0.01 },
    twistAngle: { value: Math.PI / 10, min: -Math.PI / 2, max: Math.PI / 2 },
    baseColor: '#0a1d56',
    topColor: '#ff2079'
  });

  return (
    <div className="app-container">
      <div className="header">
        <h1>Parametric Tower Generator</h1>
        <p>Adjust the parameters via the panel to reshape the tower live.</p>
      </div>

      <Canvas camera={{ position: [15, 15, 15], fov: 45 }}>
        {/* Lights */}
        <ambientLight intensity={0.5} />
        <directionalLight 
          position={[10, 20, 10]} 
          intensity={1} 
          castShadow 
          shadow-bias={-0.0001}
        />

        {/* Scene Environment */}
        <Environment preset="city" />

        {/* The Generative Tower */}
        <Tower 
          floorCount={floorCount} 
          floorHeight={floorHeight}
          scaleFactor={scaleFactor}
          twistAngle={twistAngle}
          baseColor={baseColor}
          topColor={topColor}
        />

        {/* Base Grid and Shadows */}
        <Grid 
          infiniteGrid 
          fadeDistance={50} 
          fadeStrength={5} 
          cellColor="#555" 
          sectionColor="#999" 
        />
        <ContactShadows 
          resolution={1024} 
          scale={30} 
          blur={2} 
          opacity={0.6} 
          far={10} 
          color="#000000" 
        />

        {/* Camera Controls */}
        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}

export default App;
