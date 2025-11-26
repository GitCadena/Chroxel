import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { TorusKnot } from '@react-three/drei';
import * as THREE from 'three';

// Figura compleja rotando (TorusKnot para aspecto "Tech")
function FloatingShape({ isDark }: { isDark: boolean }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += 0.2 * delta;
            meshRef.current.rotation.y += 0.3 * delta;
        }
    });

    // Cambiar color según el modo: Naranja (Light) vs Cyan Neon (Dark)
    const color = isDark ? "#00E5FF" : "#FF7A2D";

    return (
        <mesh ref={meshRef} rotation={[0, 0, 0]}>
            <torusKnotGeometry args={[1, 0.3, 100, 16]} />
            <meshStandardMaterial
                color={color}
                wireframe
                transparent
                opacity={isDark ? 0.6 : 0.8} // Reduced opacity in dark mode to prevent obscuring text
                roughness={0.2}
                metalness={0.8}
                emissive={isDark ? "#00E5FF" : "#000000"}
                emissiveIntensity={isDark ? 0.4 : 0}
            />
        </mesh>
    );
}

interface Hero3DProps {
    title?: string;
    subtitle?: string;
}

export default function Hero3D({ title = "CHROXEL", subtitle = "SYSTEMS ONLINE" }: Hero3DProps) {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        // Función para chequear el modo oscuro
        const checkDarkMode = () => {
            setIsDark(document.documentElement.classList.contains('dark'));
        };

        // Chequear al inicio
        checkDarkMode();

        // Observar cambios en la clase del elemento html
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    checkDarkMode();
                }
            });
        });

        observer.observe(document.documentElement, { attributes: true });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="h-[600px] w-full relative flex items-center justify-center overflow-hidden transition-colors duration-300 bg-white dark:bg-brand-charcoal">

            {/* Capa de Texto HTML */}
            <div className="absolute z-10 text-center pointer-events-none px-4 max-w-4xl">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-brand-text dark:text-white drop-shadow-2xl transition-colors duration-300 leading-tight">
                    {title}
                </h1>
                <p className="text-brand-accent dark:text-gray-200 tracking-[0.2em] mt-6 uppercase text-sm md:text-base font-bold drop-shadow-lg bg-white/80 dark:bg-black/40 backdrop-blur-sm py-2 px-4 rounded-full inline-block">
                    {subtitle}
                </p>
            </div>

            {/* Capa 3D (Fondo) */}
            <div className="absolute inset-0 z-0 opacity-30 dark:opacity-80 transition-opacity duration-300">
                <Canvas camera={{ position: [0, 0, 5] }}>
                    <ambientLight intensity={0.7} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} />
                    <pointLight position={[-10, -10, -10]} color={isDark ? "#00E5FF" : "#0057FF"} intensity={0.5} />
                    <FloatingShape isDark={isDark} />
                </Canvas>
            </div>

            {/* Overlay para modo claro para suavizar el wireframe */}
            <div className="absolute inset-0 bg-white/60 dark:bg-transparent pointer-events-none transition-colors duration-300"></div>
        </div>
    );
}
