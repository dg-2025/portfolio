"use client";

// Fundo do site. No computador: estrelas 3D (Three.js) + estrelas cadentes.
// No modo leve (celular/aparelho fraco, E-04): céu de estrelas em CSS, sem baixar o Three.js,
// e menos estrelas cadentes.
import dynamic from "next/dynamic";
import React from "react";
import { useAparelhoLeve } from "@/hooks/useAparelhoLeve";
import styles from "./style.module.css";

const FundoEstelar = dynamic(() => import("@/components/effects/FundoEstelar"), {
    ssr: false,
    loading: () => <div className={styles.loadingFallback} />,
});

const EstrelasCadentes = dynamic(() => import("@/components/effects/EstrelasCadentes"), {
    ssr: false,
});

const BackgroundWrapper = () => {
    const leve = useAparelhoLeve();
    if (leve === null) return <div className={styles.ceuLeve} aria-hidden="true" />;
    return (
        <>
            {leve ? <div className={styles.ceuLeve} aria-hidden="true" /> : <FundoEstelar />}
            <EstrelasCadentes quantidade={leve ? 6 : 20} />
        </>
    );
};

export default BackgroundWrapper;
