/// <reference types="@react-three/fiber" />
"use client";

import React, { useRef, Suspense, useMemo } from "react";
import { Canvas, useFrame, ThreeElements } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";

// O @ts-ignore diz ao compilador para relevar a falta de tipagem deste caminho específico
// @ts-ignore
import * as random from "maath/random/dist/maath-random.esm"; 
import * as THREE from "three";
import styles from "./style.module.css";

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements extends ThreeElements {}
    }
  }
}

const Estrelas = (props: any) => {
    const referencia = useRef<THREE.Points>(null);
    
    const esfera = useMemo(() => {
        const positions = random.inSphere(new Float32Array(1800 * 3), { radius: 1.2 }) as Float32Array;
        for (let i = 0; i < positions.length; i++) {
            if (isNaN(positions[i])) positions[i] = 0;
        }
        return positions;
    }, []);

    useFrame((state, delta) => {
        if (referencia.current) {
            const dt = Math.min(delta, 0.1);
            referencia.current.rotation.x -= dt / 10;
            referencia.current.rotation.y -= dt / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points
                ref={referencia}
                positions={esfera}
                stride={3}
                frustumCulled
                {...props}
            >
                <PointMaterial
                    transparent
                    color="#fff"
                    size={0.002}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending} 
                />
            </Points>
        </group>
    );
};

const CAMERA_SETTINGS = { position: [0, 0, 1] as const };

const FundoEstelar = () => (
    <div className={styles.containerCanvasEstelar}>
        <Canvas 
            camera={CAMERA_SETTINGS} 
            dpr={[1, 1.5]}
            gl={{ 
                antialias: false, 
                powerPreference: "high-performance",
                stencil: false,
                depth: false
            }}
        >
            <Suspense fallback={null}>
                <Estrelas />
            </Suspense>
        </Canvas>
    </div>
);

export default FundoEstelar;