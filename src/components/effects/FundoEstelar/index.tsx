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

const Estrelas = ({ quantidade = 1800, ...props }: any) => {
    const referencia = useRef<THREE.Points>(null);
    
    const esfera = useMemo(() => {
        const positions = random.inSphere(new Float32Array(quantidade * 3), { radius: 1.2 }) as Float32Array;
        for (let i = 0; i < positions.length; i++) {
            if (isNaN(positions[i])) positions[i] = 0;
        }
        return positions;
    }, []);

    // E-01/S08: as estrelas escorrem para o buraco negro (alto da tela) e renascem na borda da esfera.
    const atrator = useMemo(() => new THREE.Vector3(), []);
    const reduzido = useMemo(
        () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches,
        []
    );

    useFrame((state, delta) => {
        const pontos = referencia.current;
        if (!pontos || reduzido) return;
        const dt = Math.min(delta, 0.1);
        pontos.rotation.x -= dt / 10;
        pontos.rotation.y -= dt / 15;

        // o buraco negro fica no alto da tela; levado para o espaço local (que gira) a cada quadro
        atrator.set(0, 0.55, 0);
        pontos.worldToLocal(atrator);
        const pos = pontos.geometry.attributes.position as THREE.BufferAttribute;
        const arr = pos.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
            const dx = atrator.x - arr[i], dy = atrator.y - arr[i + 1], dz = atrator.z - arr[i + 2];
            const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (d < 0.04) {
                // caiu: renasce num ponto aleatório da casca da esfera
                const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
                arr[i] = s * Math.cos(a) * 1.2; arr[i + 1] = s * Math.sin(a) * 1.2; arr[i + 2] = u * 1.2;
                continue;
            }
            // gravidade fraca: mais rápido perto do centro, com teto
            const v = Math.min(0.012 / (d * d), 0.25) * dt;
            arr[i] += (dx / d) * v; arr[i + 1] += (dy / d) * v; arr[i + 2] += (dz / d) * v;
        }
        pos.needsUpdate = true;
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

// E-05: no celular volta o fundo 3D (o Daniel gosta dele), com metade das estrelas e resolução 1x.
const FundoEstelar = ({ leve = false }: { leve?: boolean }) => (
    <div className={styles.containerCanvasEstelar}>
        <Canvas 
            camera={CAMERA_SETTINGS} 
            dpr={leve ? 1 : [1, 1.5]}
            gl={{ 
                antialias: false, 
                powerPreference: "high-performance",
                stencil: false,
                depth: false
            }}
        >
            <Suspense fallback={null}>
                <Estrelas quantidade={leve ? 900 : 1800} />
            </Suspense>
        </Canvas>
    </div>
);

export default FundoEstelar;