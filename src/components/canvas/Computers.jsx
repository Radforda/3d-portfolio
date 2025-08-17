import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";
import { useTheme } from "../../contexts/ThemeContext";

const Computers = ({ isMobile }) => {
  const { isDarkMode } = useTheme();
  
  // Load plane model
  const plane = useGLTF("./plane/result.gltf");

  return (
    <mesh>
      <hemisphereLight 
        intensity={isDarkMode ? 0.15 : 0.25} 
        groundColor={isDarkMode ? 'black' : '#f0f0f0'} 
      />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={isDarkMode ? 1 : 1.2}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={isDarkMode ? 1 : 0.8} />
      
      <group
        position={isMobile ? [0, -0.5, -2.2] : [0, -1, -1.5]}
        rotation={[0.1, 0.2, 0]}
      >
        <primitive
          object={plane.scene}
          scale={isMobile ? 0.025 : 0.035}
          position={[0, 0, 1.5]} // Move plane back to pivot around center
        />
      </group>
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Add a listener for changes to the screen size
    const mediaQuery = window.matchMedia("(max-width: 500px)");

    // Set the initial value of the `isMobile` state variable
    setIsMobile(mediaQuery.matches);

    // Define a callback function to handle changes to the media query
    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    // Add the callback function as a listener for changes to the media query
    mediaQuery.addEventListener("change", handleMediaQueryChange);

    // Remove the listener when the component is unmounted
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <Canvas
      frameloop='demand'
      shadows
      dpr={[1, 2]}
      camera={{ position: [20, 3, 5], fov: 25 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Computers isMobile={isMobile} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
