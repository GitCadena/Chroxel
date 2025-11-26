import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

function Model({ url }: { url: string }) {
    const { scene } = useGLTF(url);
    const meshRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (meshRef.current) {
            // Slow rotation
            meshRef.current.rotation.y += 0.005;
            // Micro-oscillation handled by Float, but we can add more if needed
        }
    });

    return (
        <primitive
            object={scene}
            ref={meshRef}
            scale={2}
            position={[0, 0, 0]}
        />
    );
}

export default function ThreeModelWrapper({ modelUrl }: { modelUrl: string }) {
    return (
        <div className="h-[400px] w-full md:h-[600px]">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={1} />

                <Suspense fallback={null}>
                    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                        <Model url={modelUrl} />
                    </Float>
                    <Environment preset="city" />
                </Suspense>
            </Canvas>
        </div>
    );
}
