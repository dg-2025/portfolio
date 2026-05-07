"use client";

import dynamic from "next/dynamic";
import React from "react";
import styles from "./style.module.css";

const FundoEstelar = dynamic(() => import("@/components/effects/FundoEstelar"), { 
    ssr: false,
    loading: () => <div className={styles.loadingFallback} /> 
});

const EstrelasCadentes = dynamic(() => import("@/components/effects/EstrelasCadentes"), { 
    ssr: false 
});

const BackgroundWrapper = () => {
    return (
        <>
            <FundoEstelar />
            <EstrelasCadentes />
        </>
    );
};

export default BackgroundWrapper;