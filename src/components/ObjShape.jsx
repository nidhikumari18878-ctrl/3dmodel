import * as THREE from "three";
import { useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";

export default function ObjShape({
  url = "/7.obj",
  color = "#8b5cf6",
  speed = 0.5,
  wireframe = false,
  glow = false,
  pulse = false,
}) {
  const groupRef = useRef();

  // Load the OBJ file
  const obj = useLoader(OBJLoader, url);

  // Clone so multiple instances don't share state, and center + normalize scale
  const model = obj.clone();
  const box = new THREE.Box3().setFromObject(model);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);
  const scale = maxDim > 0 ? 2 / maxDim : 1;

  model.position.sub(center.multiplyScalar(scale));
  model.scale.setScalar(scale);

  // Apply material to every mesh inside the OBJ
  model.traverse((child) => {
    if (child.isMesh) {
      child.material = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.25,
        metalness: 0.5,
        wireframe,
        emissive: glow ? color : "#000000",
        emissiveIntensity: glow ? 1.5 : 0,
      });
    }
  });

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;

    groupRef.current.rotation.x += delta * speed;
    groupRef.current.rotation.y += delta * speed * 1.4;

    if (pulse) {
      const s = 1 + Math.sin(time * 3) * 0.08;
      groupRef.current.scale.setScalar(s);
    } else {
      groupRef.current.scale.setScalar(1);
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={model} />
    </group>
  );
}
