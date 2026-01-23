"use client";

import dynamic from "next/dynamic";
import React from "react";

// Movemos os imports dinâmicos para cá, onde 'ssr: false' é permitido
const FundoEstelar = dynamic(() => import("@/componentes/FundoEstelar"), { 
    ssr: false,
    loading: () => <div className="fixed inset-0 bg-black -z-50" /> 
});

const EstrelasCadentes = dynamic(() => import("@/componentes/EstrelasCadentes"), { 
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