import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

// Simple moving light lines (road effect)
const Lights = () => {
  const groupRef = useRef();

  useFrame((state) => {
    groupRef.current.children.forEach((light, i) => {
      light.position.z += 0.5;

      if (light.position.z > 10) {
        light.position.z = -100;
      }
    });
  });

  const lights = new Array(200).fill();

  return (
    <group ref={groupRef}>
      {lights.map((_, i) => (
        <mesh key={i} position={[Math.random() * 4 - 2, 0, -i * 5]}>
          <boxGeometry args={[0.05, 0.05, 2]} />
          <meshBasicMaterial color={i % 2 === 0 ? "red" : "white"} />
        </mesh>
      ))}
    </group>
  );
};

const Road = () => {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[10, 200]} />
      <meshBasicMaterial color="black" />
    </mesh>
  );
};

const InfiniteLights = () => {
  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <Canvas camera={{ position: [0, 2, 5], fov: 75 }}>
        
        {/* Background */}
        <color attach="background" args={["black"]} />

        {/* Road */}
        <Road />

        {/* Moving Lights */}
        <Lights />

      </Canvas>
    </div>
  );
};

export default InfiniteLights;
