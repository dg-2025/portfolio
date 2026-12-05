"use client";

// Animação do funcionário Claude (conversa real de 02/12/2026), na home e na página do GV5 Insight.
// Só anda quando está na tela. O Zap CRUD e a prospecção viraram vídeo (E-05).
import React, { useEffect, useRef, useState } from "react";
import { SiClaude } from "react-icons/si";
import styles from "./style.module.css";

/* ---------- Dados ---------- */

const ARTIGOS = [
    "Marketing para restaurante do zero",
    "9 ajustes no cardápio do iFood",
    "Foto de comida que vende",
    "Instagram para restaurante",
    "Como responder avaliações",
    "Engenharia de cardápio",
    "WhatsApp para restaurante",
    "Tráfego pago que traz pedido",
    "Fidelizar clientes",
    "Calendário de datas que vendem",
    "Combos que vendem",
    "Muita visita e pouco pedido",
];

const HORAS = ["18:41", "18:44", "18:44", "18:44", "18:44", "18:44", "18:44", "18:44", "18:44", "18:44", "18:44", "18:44"];

/* ---------- Ganchos ---------- */

function useNaTela<T extends HTMLElement>() {
    const ref = useRef<T>(null);
    const [naTela, setNaTela] = useState(false);
    const [reduzido, setReduzido] = useState(false);
    useEffect(() => {
        setReduzido(matchMedia("(prefers-reduced-motion: reduce)").matches);
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(([e]) => setNaTela(e.isIntersecting), { threshold: 0.2 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return { ref, naTela, reduzido };
}

function usePassos(total: number, intervalo: number, pausaFinal: number, ativo: boolean, reduzido: boolean) {
    const [passo, setPasso] = useState(0);
    useEffect(() => {
        if (reduzido) { setPasso(total); return; }
        if (!ativo) return;
        const espera = passo >= total ? pausaFinal : intervalo;
        const id = setTimeout(() => setPasso((p) => (p >= total ? 0 : p + 1)), espera);
        return () => clearTimeout(id);
    }, [passo, total, intervalo, pausaFinal, ativo, reduzido]);
    return passo;
}

/* ---------- Funcionário Claude ---------- */

export function DemoClaude() {
    const { ref, naTela, reduzido } = useNaTela<HTMLElement>();
    // 0 fila · 1 fazendo · 2 revisou · 3..14 artigos · 15 pronto
    const passoClaude = usePassos(15, 650, 4200, naTela, reduzido);
    const artigosFeitos = Math.max(0, Math.min(12, passoClaude - 2));
    const colunaTarefa = passoClaude === 0 ? 0 : passoClaude >= 15 ? 2 : 1;

    return (
        <article ref={ref} className={styles.demo}>
            <header className={styles.demoCabeca}>
                <span className={styles.demoIcone} style={{ color: "#D97757" }}><SiClaude /></span>
                <div>
                    <h3>Funcionário de IA na GV5</h3>
                    <p>Tem conta própria: pega a tarefa da fila, faz no navegador e avisa a equipe no chat.</p>
                </div>
            </header>

            <div className={styles.palcoClaude}>
                <div className={styles.quadro}>
                    {["Fila", "Fazendo", "Feito"].map((nome, i) => (
                        <div key={nome} className={styles.quadroColuna}>
                            <span className={styles.colunaNome}>{nome}</span>
                            {colunaTarefa === i && (
                                <div className={styles.tarefa}>
                                    <strong>12 artigos no blog da GV5</strong>
                                    <span>marketing para restaurante</span>
                                    {i === 1 && (
                                        <div className={styles.progresso}>
                                            <i style={{ width: `${(artigosFeitos / 12) * 100}%` }} />
                                        </div>
                                    )}
                                    {i === 2 && <span className={styles.feito}>✓ 12/12 publicados</span>}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className={styles.registro}>
                    <div className={styles.registroTopo}>
                        <span className={styles.ponto} /> Claude <small>online</small>
                    </div>
                    <ul className={styles.registroLista}>
                        {passoClaude >= 1 && <li><time>18:31</time>Comecei: primeiro reviso o que já existe para não repetir tema.</li>}
                        {passoClaude >= 2 && <li><time>18:32</time>O blog tem 3 posts. Separei 12 temas novos e estou montando textos e capas.</li>}
                        {ARTIGOS.slice(0, artigosFeitos).slice(-3).map((t) => {
                            const n = ARTIGOS.indexOf(t);
                            return <li key={t} className={styles.publicado}><time>{HORAS[n]}</time>Post {n + 1}/12 publicado: “{t}”</li>;
                        })}
                        {passoClaude >= 15 && <li className={styles.final}><time>18:45</time>Pronto: 12 posts com capa e resumo para o Google.</li>}
                    </ul>
                </div>
            </div>
            <footer className={styles.demoRodape}>Conversa real de 02/12/2026, resumida. Os artigos estão no ar no blog da GV5.</footer>
        </article>
    );
}
