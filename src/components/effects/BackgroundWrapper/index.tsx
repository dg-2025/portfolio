"use client";

// Fundo do site: estrelas 3D (Three.js) escorrendo para o buraco negro + estrelas cadentes.
// Celular/aparelho fraco (E-05): o mesmo fundo 3D, com metade das estrelas e resolução 1x.
// Só com "reduzir movimento" ou economia de dados vira o céu parado em CSS.
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { aparelhoLeve, semMovimento } from "@/hooks/useAparelhoLeve";
import styles from "./style.module.css";

const FundoEstelar = dynamic(() => import("@/components/effects/FundoEstelar"), {
    ssr: false,
    loading: () => <div className={styles.ceuLeve} aria-hidden="true" />,
});

const EstrelasCadentes = dynamic(() => import("@/components/effects/EstrelasCadentes"), {
    ssr: false,
});

type Modo = "parado" | "leve" | "cheio";

const BackgroundWrapper = () => {
    const [modo, setModo] = useState<Modo | null>(null);
    useEffect(() => setModo(semMovimento() ? "parado" : aparelhoLeve() ? "leve" : "cheio"), []);

    if (modo === null || modo === "parado") return <div className={styles.ceuLeve} aria-hidden="true" />;
    return (
        <>
            <FundoEstelar leve={modo === "leve"} />
            <EstrelasCadentes quantidade={modo === "leve" ? 10 : 20} />
        </>
    );
};

export default BackgroundWrapper;
