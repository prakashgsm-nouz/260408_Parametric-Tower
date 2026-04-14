import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Grid, ContactShadows } from '@react-three/drei';
import { useControls, folder } from 'leva';
import Tower from './Tower';
import './index.css';

function App() {
  const controls = useControls('Tower Parameters', {
    'Base Configuration': folder({
      floorCount: { value: 15, min: 1, max: 50, step: 1 },
      floorHeight: { value: 1.2, min: 0.5, max: 3.0, step: 0.1 },
      slabThickness: { value: 0.15, min: 0.05, max: 1.0, step: 0.01 },
      edgeCount: { value: 4, min: 3, max: 32, step: 1 },
    }),
    'Facade Panelisation': folder({
      facadeU: { value: 2, min: 1, max: 10, step: 1 },
      facadeV: { value: 2, min: 1, max: 10, step: 1 },
      mullionThickness: { value: 0.05, min: 0.01, max: 0.5, step: 0.01 },
      mullionExtrusion: { value: 0.1, min: 0.01, max: 0.5, step: 0.01 },
    }),
    'Transform: Twist': folder({
      minTwist: { value: 0, min: -Math.PI, max: Math.PI },
      maxTwist: { value: Math.PI / 2, min: -Math.PI * 2, max: Math.PI * 2 },
      twistEase: { options: ['Linear', 'Ease-In', 'Ease-Out', 'Ease-In-Out'] },
    }),
    'Transform: Scale': folder({
      minScale: { value: 0.9, min: 0.1, max: 3.0, step: 0.1 },
      maxScale: { value: 0.4, min: 0.1, max: 3.0, step: 0.1 },
      scaleEase: { options: ['Linear', 'Ease-In', 'Ease-Out', 'Ease-In-Out'] },
    }),
    'Aesthetics': folder({
      baseColor: '#0a1d56',
      topColor: '#ff2079',
      glassColor: '#9ec1d9',
      mullionColor: '#101015'
    })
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
        <Tower {...controls} />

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
