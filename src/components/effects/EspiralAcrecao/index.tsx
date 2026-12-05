"use client";

// Espiral de acreção (E-01/S08): a stack atual cai girando pela espiral áurea até o centro e renasce na borda.
// Substitui a imagem Fibonacci (PNG com a stack antiga). Só computador (>= 1024 px, no CSS).
import React, { memo, useEffect, useRef } from "react";
import type { IconType } from "react-icons";
import {
    SiNextdotjs, SiReact, SiTypescript, SiSupabase, SiPostgresql, SiGo,
    SiPython, SiClaude, SiOpenai, SiElectron, SiWhatsapp, SiModelcontextprotocol,
} from "react-icons/si";
import styles from "./style.module.css";

interface Tech { Icone: IconType; nome: string; cor: string }

const STACK: Tech[] = [
    { Icone: SiClaude, nome: "Claude", cor: "#D97757" },
    { Icone: SiNextdotjs, nome: "Next.js", cor: "#ffffff" },
    { Icone: SiSupabase, nome: "Supabase", cor: "#3ECF8E" },
    { Icone: SiGo, nome: "Go", cor: "#00ADD8" },
    { Icone: SiOpenai, nome: "OpenAI", cor: "#ffffff" },
    { Icone: SiTypescript, nome: "TypeScript", cor: "#3178C6" },
    { Icone: SiWhatsapp, nome: "WhatsApp", cor: "#25D366" },
    { Icone: SiPython, nome: "Python", cor: "#FFD43B" },
    { Icone: SiModelcontextprotocol, nome: "MCP", cor: "#ffffff" },
    { Icone: SiReact, nome: "React", cor: "#61DAFB" },
    { Icone: SiPostgresql, nome: "PostgreSQL", cor: "#4169E1" },
    { Icone: SiElectron, nome: "Electron", cor: "#9FEAF9" },
];

const PHI = (1 + Math.sqrt(5)) / 2;
const B = Math.log(PHI) / (Math.PI / 2); // espiral áurea: cresce PHI a cada quarto de volta
const R_MIN = 0.1; // fração do raio onde o ícone some (borda do núcleo)
const THETA_MAX = -Math.log(R_MIN) / B; // ângulo da borda até o núcleo pela espiral áurea
const PERIODO = 26; // segundos de uma queda completa
const FIB = "1 · 1 · 2 · 3 · 5 · 8 · 13 · 21 · 34 · 55 · 89 · 144 · 233 · 377 · 610 · 987 · 1597 · 2584 · ";

/** Ponto da espiral áurea com raio máximo R, a `theta` radianos da borda (theta = 0 na borda). */
function pontoEspiral(R: number, theta: number, giro: number) {
    const r = R * Math.exp(-B * theta);
    const a = theta + giro;
    return { x: Math.cos(a) * r, y: Math.sin(a) * r, r };
}

/** Caminho SVG de um braço da espiral, centrado em (c, c). */
function bracoSvg(c: number, R: number, giro: number) {
    const pts: string[] = [];
    const total = THETA_MAX;
    for (let t = 0; t <= total; t += 0.05) {
        const p = pontoEspiral(R, t, giro);
        pts.push(`${(c + p.x).toFixed(1)},${(c + p.y).toFixed(1)}`);
    }
    return `M${pts.join(" L")}`;
}

const TAM = 520;
const C = TAM / 2;
const R = 238;

const EspiralAcrecao = () => {
    const iconesRef = useRef<(HTMLDivElement | null)[]>([]);
    const raizRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const raiz = raizRef.current;
        if (!raiz) return;
        const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const n = STACK.length;
        let visivel = true;
        let quadro = 0;
        let ultimo = performance.now();
        let tempo = 0;

        const posicionar = () => {
            for (let i = 0; i < n; i++) {
                const el = iconesRef.current[i];
                if (!el) continue;
                // cada ícone começa num ponto diferente da queda
                const t = ((tempo / PERIODO) + i / n) % 1;
                // o raio cai devagar na borda e rápido perto do núcleo (disco de acreção)
                const fr = 1 - (1 - R_MIN) * Math.pow(t, 1.3);
                const theta = -Math.log(fr) / B;
                const p = pontoEspiral(R, theta, -tempo * 0.05);
                const escala = 0.35 + 0.65 * (p.r / R);
                const entrada = Math.min(1, t / 0.12);
                const saida = t > 0.85 ? 1 - (t - 0.85) / 0.15 : 1;
                el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) scale(${escala})`;
                el.style.opacity = String(Math.max(0, Math.min(entrada, saida)));
            }
        };

        const passo = (agora: number) => {
            const dt = Math.min((agora - ultimo) / 1000, 0.1);
            ultimo = agora;
            tempo += dt;
            posicionar();
            if (visivel) quadro = requestAnimationFrame(passo);
        };

        posicionar();
        if (reduzido) return;

        const observer = new IntersectionObserver(([entrada]) => {
            visivel = entrada.isIntersecting;
            if (visivel && !quadro) {
                ultimo = performance.now();
                quadro = requestAnimationFrame(passo);
            } else if (!visivel && quadro) {
                cancelAnimationFrame(quadro);
                quadro = 0;
            }
        });
        observer.observe(raiz);

        return () => {
            observer.disconnect();
            if (quadro) cancelAnimationFrame(quadro);
        };
    }, []);

    return (
        <div className={styles.espiral} ref={raizRef} aria-hidden="true">
            <svg className={styles.linhas} viewBox={`0 0 ${TAM} ${TAM}`}>
                <defs>
                    <radialGradient id="espiral-nucleo">
                        <stop offset="0%" stopColor="#000" />
                        <stop offset="55%" stopColor="#000" />
                        <stop offset="75%" stopColor="#ff9a3c" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#7042f8" stopOpacity="0" />
                    </radialGradient>
                    <path id="espiral-texto" d={`M ${C},${C} m -${R + 8},0 a ${R + 8},${R + 8} 0 1,1 ${(R + 8) * 2},0 a ${R + 8},${R + 8} 0 1,1 -${(R + 8) * 2},0`} />
                </defs>
                <g className={styles.giro}>
                    <circle cx={C} cy={C} r={R} className={styles.aro} />
                    <circle cx={C} cy={C} r={Math.round(R / PHI)} className={styles.aroFraco} />
                    <circle cx={C} cy={C} r={Math.round(R / PHI / PHI)} className={styles.aroFraco} />
                    <path d={bracoSvg(C, R, 0)} className={styles.braco} />
                    <path d={bracoSvg(C, R, Math.PI)} className={styles.bracoFraco} />
                    <text className={styles.numeros}>
                        <textPath href="#espiral-texto">{FIB.repeat(3)}</textPath>
                    </text>
                </g>
                <circle cx={C} cy={C} r={Math.round(R * R_MIN * 1.6)} fill="url(#espiral-nucleo)" className={styles.nucleo} />
            </svg>

            {STACK.map(({ Icone, nome, cor }, i) => (
                <div
                    key={nome}
                    ref={(el) => { iconesRef.current[i] = el; }}
                    className={styles.icone}
                    style={{ "--cor": cor } as React.CSSProperties}
                    title={nome}
                >
                    <Icone />
                </div>
            ))}
        </div>
    );
};

export default memo(EspiralAcrecao);
