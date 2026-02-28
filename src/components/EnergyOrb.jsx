import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedSphere = () => {
    const meshRef = useRef();
    const glowRef = useRef();

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;
            meshRef.current.rotation.y = t * 0.2;
            meshRef.current.position.y = Math.sin(t * 0.5) * 0.15;
        }
        if (glowRef.current) {
            glowRef.current.rotation.y = -t * 0.15;
            glowRef.current.position.y = Math.sin(t * 0.5) * 0.15;
        }
    });

    return (
        <group>
            {/* Inner energy core */}
            <Sphere ref={meshRef} args={[1, 64, 64]}>
                <MeshDistortMaterial
                    color="#00d4ff"
                    emissive="#00d4ff"
                    emissiveIntensity={0.4}
                    roughness={0.2}
                    metalness={0.8}
                    distort={0.4}
                    speed={2}
                    transparent
                    opacity={0.85}
                />
            </Sphere>

            {/* Outer glow shell */}
            <Sphere ref={glowRef} args={[1.3, 32, 32]}>
                <meshBasicMaterial
                    color="#00d4ff"
                    transparent
                    opacity={0.07}
                    side={THREE.BackSide}
                />
            </Sphere>

            {/* Orange accent ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[1.5, 0.02, 16, 100]} />
                <meshBasicMaterial color="#ff6b35" transparent opacity={0.4} />
            </mesh>

            {/* Second ring */}
            <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
                <torusGeometry args={[1.7, 0.015, 16, 100]} />
                <meshBasicMaterial color="#00d4ff" transparent opacity={0.2} />
            </mesh>

            {/* Lights */}
            <pointLight position={[2, 2, 2]} color="#00d4ff" intensity={2} />
            <pointLight position={[-2, -1, 1]} color="#ff6b35" intensity={1} />
        </group>
    );
};

const EnergyOrb = () => {
    return (
        <div className="w-full h-full">
            <Canvas
                camera={{ position: [0, 0, 4], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <ambientLight intensity={0.3} />
                <AnimatedSphere />
            </Canvas>
        </div>
    );
};

export default EnergyOrb;
