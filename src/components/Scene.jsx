
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Grid,
} from "@react-three/drei";

import Shape from "./Shape";

export default function Scene({
  selectedShape,
  color,
  speed,
  wireframe,
  glow,
  pulse,
  organic,
   morphing,
  morphIntensity,
  morphSpeed,
  label,
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 1.5]}
    >
      <color attach="background" args={["#080b16"]} />

      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={2} />

      <Shape
        type={selectedShape}
        color={color}
        speed={speed}
        wireframe={wireframe}
        glow={glow}
        pulse={pulse}
        organic={organic}
        morphing={morphing}
        morphIntensity={morphIntensity}
        morphSpeed={morphSpeed}
        label={label}
      />

      <Grid
        position={[0, -1.5, 0]}
        args={[10, 10]}
        cellSize={0.5}
        sectionSize={2}
        fadeDistance={15}
        infiniteGrid
      />

      <Environment preset="city" />
      <OrbitControls enableDamping />
    </Canvas>
  );
}
