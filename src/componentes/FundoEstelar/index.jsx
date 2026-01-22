"use client";

import React, { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
// Importação direta da biblioteca matemática para geração de pontos esféricos
import * as random from "maath/random/dist/maath-random.esm";
import "./style.css";

const Estrelas = (props) => {
    const referencia = useRef();

    // Gera 5000 pontos aleatórios distribuídos em uma esfera de raio 1.2
    // useState com função de inicialização garante que isso rode apenas uma vez
    const [esfera] = useState(() =>
        random.inSphere(new Float32Array(5000), { radius: 1.2 })
    );

    // useFrame roda a cada quadro de animação (loop de renderização)
    useFrame((state, delta) => {
        // Rotaciona o grupo de estrelas suavemente
        referencia.current.rotation.x -= delta / 10;
        referencia.current.rotation.y -= delta / 15;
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
                    depthWrite={false} // Corrigido de "dethWrite" para "depthWrite"
                />
            </Points>
        </group>
    );
};

const FundoEstelar = () => (
    <div className="container-canvas-estelar">
        <Canvas camera={{ position: [0, 0, 1] }}>
            <Suspense fallback={null}>
                <Estrelas />
            </Suspense>
        </Canvas>
    </div>
);

export default FundoEstelar;