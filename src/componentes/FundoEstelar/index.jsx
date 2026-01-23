"use client";

import React, { useState, useRef, Suspense, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";
import "./style.css";

const Estrelas = (props) => {
    const referencia = useRef();
    
    // CORREÇÃO: Inicializamos como null para não gerar nada no servidor
    const [esfera, setEsfera] = useState(null);

    // Geramos as estrelas APENAS quando o componente carrega no navegador
    useEffect(() => {
        const dados = random.inSphere(new Float32Array(5000), { radius: 1.2 });
        setEsfera(dados);
    }, []);

    useFrame((state, delta) => {
        if (referencia.current) {
            referencia.current.rotation.x -= delta / 10;
            referencia.current.rotation.y -= delta / 15;
        }
    });

    // Se a esfera ainda não foi gerada (está no servidor ou carregando), não renderiza nada
    if (!esfera) return null;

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