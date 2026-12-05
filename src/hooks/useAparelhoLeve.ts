"use client";

// E-04: diz se o site deve rodar no modo leve (celular, aparelho fraco, economia de dados
// ou "reduzir movimento"). No modo leve não carrega o Three.js nem efeitos que pesam na rolagem.
import { useEffect, useState } from "react";

type Navegador = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

export function aparelhoLeve(): boolean {
    if (typeof window === "undefined") return true;
    const n = navigator as Navegador;
    return (
        window.innerWidth < 768 ||
        (n.hardwareConcurrency ?? 8) <= 4 ||
        (n.deviceMemory ?? 8) <= 4 ||
        n.connection?.saveData === true ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
    );
}

/** Começa como `null` (ainda não sabe) para não carregar nada pesado antes da hora. */
export function useAparelhoLeve(): boolean | null {
    const [leve, setLeve] = useState<boolean | null>(null);
    useEffect(() => setLeve(aparelhoLeve()), []);
    return leve;
}
