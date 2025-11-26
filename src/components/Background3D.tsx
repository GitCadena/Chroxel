import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, Icosahedron, Torus, Octahedron } from '@react-three/drei';
import * as THREE from 'three';

function FloatingShape({ position, color, geometry: Geometry, scale }: any) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += 0.002;
            meshRef.current.rotation.y += 0.003;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <Geometry args={[1, 0]} ref={meshRef} position={position} scale={scale}>
                <meshStandardMaterial
                    color={color}
                    roughness={0.3}
                    metalness={0.8}
                    transparent
                    opacity={0.8}
                />
            </Geometry>
        </Float>
    );
}

export default function Background3D() {
    return (
        <div className="absolute inset-0 -z-10 h-full w-full opacity-40 dark:opacity-20 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 10], fov: 45 }} dpr={[1, 2]}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={1} />

                <FloatingShape position={[-4, 2, -5]} color="#0057FF" geometry={Icosahedron} scale={1.5} />
                <FloatingShape position={[4, -2, -2]} color="#0057FF" geometry={Torus} scale={1.2} />
                <FloatingShape position={[0, 3, -8]} color="#88CCFF" geometry={Octahedron} scale={2} />
                <FloatingShape position={[-3, -3, -4]} color="#0033AA" geometry={Icosahedron} scale={1} />

                <Environment preset="city" />
            </Canvas>
        </div>
    );
}
