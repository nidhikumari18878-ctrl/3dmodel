import * as THREE from "three";
import { Decal  } from "@react-three/drei";
import { useRef, useMemo,useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import ObjShape from "./ObjShape";


function createGeometry(type) {
  switch (type) {
    case "cube":
      return new THREE.BoxGeometry(1.7, 1.7, 1.7, 32, 32, 32);

    case "torus":
      return new THREE.TorusGeometry(0.8, 0.3, 32, 64);

    case "icosahedron":
      return new THREE.IcosahedronGeometry(1, 4);

    case "octahedron":
      return new THREE.OctahedronGeometry(1.2, 4);

    case "sphere":
    default:
      return new THREE.SphereGeometry(1, 64, 64);
  }
}

export default function Shape({
  type = "sphere",
  color = "#8b5cf6",
  speed = 0.5,
  wireframe = false,
  glow = false,
  pulse = false,
  organic = false,

  // New Morphing Engine settings
  morphing = false,
  morphIntensity = 50,
  morphSpeed = 1,
  label = "Miss_Dubey..love you",

}) {
  const meshRef = useRef();

  // Selected shape ki geometry
  const geometry = useMemo(() => {
    return createGeometry(type);
  }, [type]);

  // Original vertex positions save karna
  const basePositions = useMemo(() => {
    return geometry.attributes.position.array.slice();
  }, [geometry]);
  // Text ko transparent image texture mein convert karna
  const textTexture = useMemo(() => {
    const canvas = document.createElement("canvas");

    canvas.width = 1024;
    canvas.height = 512;

    const context = canvas.getContext("2d");

    context.clearRect(0, 0, 1024, 512);

    context.font = "bold 100px Arial";
    context.textAlign = "center";
    context.textBaseline = "middle";

    // Text ko canvas mein fit karna
    let fontSize = 100;

    while (
      context.measureText(label).width > 850 &&
      fontSize > 20
    ) {
      fontSize -= 5;
      context.font = `bold ${fontSize}px Arial`;
    }

    context.lineWidth = 8;
    context.strokeStyle = "black";
    context.fillStyle = "white";

    context.strokeText(label, 512, 256);
    context.fillText(label, 512, 256);

    const texture = new THREE.CanvasTexture(canvas);

    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;

    return texture;
  }, [label]);
   // Purani texture ko clean karna
  useEffect(() => {
    return () => {
      textTexture.dispose();
    };
  }, [textTexture]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const time = state.clock.elapsedTime;
    const mesh = meshRef.current;

    // Rotation
    mesh.rotation.x += delta * speed;
    mesh.rotation.y += delta * speed * 1.4;

    const positions = geometry.attributes.position;

    // Morphing intensity ko 0-1 range mein convert karna
    const intensity = morphIntensity / 100;

    for (let i = 0; i < positions.count; i++) {
      const x = basePositions[i * 3];
      const y = basePositions[i * 3 + 1];
      const z = basePositions[i * 3 + 2];

      const length = Math.sqrt(x * x + y * y + z * z) || 1;

      // Original position ki direction
      const dx = x / length;
      const dy = y / length;
      const dz = z / length;

      let newX = x;
      let newY = y;
      let newZ = z;

      // --------------------------------
      // OLD FEATURE: ORGANIC
      // --------------------------------

      if (organic) {
        const wave =
          Math.sin(x * 4 + time * 2) *
          Math.cos(y * 4 + time * 2) *
          0.08;

        newX += x * wave;
        newY += y * wave;
        newZ += z * wave;
      }

      // --------------------------------
      // NEW FEATURE: MORPHING ENGINE
      // --------------------------------

      if (morphing) {
        let wave = 0;

        if (type === "sphere") {
          wave =
            Math.sin(dx * 5 + time * morphSpeed * 1.5) *
            Math.cos(dy * 4 - time * morphSpeed) *
            Math.sin(dz * 5 + time * morphSpeed);
        }

        else if (type === "cube") {
          wave =
            Math.sin(x * 3 + time * morphSpeed) *
            Math.cos(y * 3 - time * morphSpeed) *
            Math.sin(z * 3 + time * morphSpeed);
        }

        else if (type === "torus") {
          wave =
            Math.sin(x * 5 + time * morphSpeed * 1.5) *
            Math.cos(z * 7 - time * morphSpeed);
        }

        else if (type === "icosahedron") {
          wave =
            Math.sin(dx * 8 + time * morphSpeed) *
            Math.cos(dy * 8 + time * morphSpeed * 0.8);
        }

        else if (type === "octahedron") {
          wave =
            Math.cos(dx * 6 - time * morphSpeed) *
            Math.sin(dz * 7 + time * morphSpeed);
        }

        // Torus ke liye tube ki outward direction
        let mx = dx;
        let my = dy;
        let mz = dz;

        if (type === "torus") {
          const ringRadius = Math.sqrt(x * x + y * y) || 1;
          const centerX = (x / ringRadius) * 0.8;
          const centerY = (y / ringRadius) * 0.8;

          const nx = x - centerX;
          const ny = y - centerY;
          const nz = z;

          const normalLength =
            Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;

          mx = nx / normalLength;
          my = ny / normalLength;
          mz = nz / normalLength;
        }

        const displacement = wave * 0.18 * intensity;

        newX += mx * displacement;
        newY += my * displacement;
        newZ += mz * displacement;
      }

      // Final vertex position
      positions.setXYZ(i, newX, newY, newZ);
    }

    // Geometry update
    positions.needsUpdate = true;
    geometry.computeVertexNormals();

    // Pulse effect
    if (pulse) {
      const scale = 1 + Math.sin(time * 3) * 0.08;
      mesh.scale.setScalar(scale);
    } else {
      mesh.scale.setScalar(1);
    }
  });
   // Har shape ke liye decal placement
  const decalPosition = {
    sphere: [0, 0, 0.98],
    cube: [0, 0, 0.86],
    torus: [0, 0, 1.08],
    icosahedron: [0, 0, 0.95],
    octahedron: [0, 0, 1.14],
  };

 const decalScale = {
  sphere: [2.2, 1.6, 0.5],
  cube: [2.5, 1.8, 0.5],
  torus: [1.9, 1.5, 0.5],
  icosahedron: [3.1, 1.6, 0.5],
  octahedron: [2.1, 1.6, 0.5],
};


  // --------------------------------
  // CUSTOM OBJ SHAPE
  // --------------------------------
  if (type === "obj") {
    return (
      <ObjShape
        url="/7.obj"
        color={color}
        speed={speed}
        wireframe={wireframe}
        glow={glow}
        pulse={pulse}
      />
    );
  }

  return (
    
    <mesh ref={meshRef} geometry={geometry}>
      <meshStandardMaterial
        color={color}
        roughness={0.25}
        metalness={0.5}
        wireframe={wireframe}
        emissive={glow ? color : "#000000"}
        emissiveIntensity={glow ? 1.5 : 0}
      />
      {/* Surface par chipka hua text */}
      {label.trim() !== "" && (
        <Decal
          position={decalPosition[type] || decalPosition.sphere}
          rotation={[0, 0, 0]}
          scale={decalScale[type] || decalScale.sphere}
          map={textTexture}
          transparent
          polygonOffset
          polygonOffsetFactor={-1}
        />
      )}
    </mesh>
  );
}
