"use client";

// Agentes em ação (E-01/S05 e S06): números reais e, desde a E-05, os 4 vídeos do Zap CRUD e do
// funcionário Claude (telas recriadas com dados fictícios). Os vídeos só baixam quando aparecem na tela.
// A seção inteira também tem página própria, /na-pratica, para mandar por link.
import React, { memo, useEffect, useRef, useState } from "react";
import VideoCelular from "@/components/ui/VideoCelular";
import { buscarProjeto } from "@/conteudo/projetos";
import styles from "./style.module.css";

const VIDEOS = [...(buscarProjeto("gv5-insight")?.videos ?? []), ...(buscarProjeto("zap-crud")?.videos ?? [])];

/* ---------- Números (git e registros dos projetos, 04/12/2026) ---------- */

const NUMEROS = [
    { valor: 1536, sufixo: "", rotulo: "commits em 3 meses", detalhe: "Zap CRUD, GV5 Insight e app de desktop" },
    { valor: 135, sufixo: " mil", rotulo: "linhas de Go", detalhe: "no motor de atendimento do Zap CRUD" },
    { valor: 52, sufixo: "", rotulo: "pedidos numa noite pelo robô", detalhe: "numa pizzaria com o Zap CRUD, resposta em 1,2 s" },
    { valor: 14, sufixo: " min", rotulo: "para 12 artigos de SEO", detalhe: "escritos e publicados pelo agente na GV5" },
];

const formatar = (n: number) => n.toLocaleString("pt-BR");

function Contador({ valor, sufixo, ativo }: { valor: number; sufixo: string; ativo: boolean }) {
    const [atual, setAtual] = useState(0);
    useEffect(() => {
        if (!ativo) return;
        let quadro = 0;
        const inicio = performance.now();
        const passo = (agora: number) => {
            const t = Math.min(1, (agora - inicio) / 1600);
            setAtual(Math.round(valor * (1 - Math.pow(1 - t, 3))));
            if (t < 1) quadro = requestAnimationFrame(passo);
        };
        quadro = requestAnimationFrame(passo);
        return () => cancelAnimationFrame(quadro);
    }, [valor, ativo]);
    return <>{formatar(atual)}{sufixo}</>;
}

const AgentesEmAcao = () => {
    const secaoRef = useRef<HTMLElement>(null);
    const [jaViu, setJaViu] = useState(false);

    useEffect(() => {
        const el = secaoRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setJaViu(true); observer.disconnect(); }
        }, { threshold: 0.2 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="na-pratica" className={`${styles.secao} secao-snap`} ref={secaoRef}>
            <div className={styles.conteudo}>
                <h2 className={styles.titulo}>
                    Agentes em <span className={styles.textoGradiente}>ação</span>
                </h2>
                <div className={styles.barra} />
                <p className={styles.subtitulo}>
                    O Claude trabalhando sozinho na GV5 e o Zap CRUD fechando pedido. Telas dos sistemas, com dados fictícios.
                </p>

                <div className={styles.numeros}>
                    {NUMEROS.map((n) => (
                        <div key={n.rotulo} className={styles.numero}>
                            <strong><Contador valor={n.valor} sufixo={n.sufixo} ativo={jaViu} /></strong>
                            <span className={styles.numeroRotulo}>{n.rotulo}</span>
                            <span className={styles.numeroDetalhe}>{n.detalhe}</span>
                        </div>
                    ))}
                </div>

                <div className={styles.videos}>
                    {VIDEOS.map((v) => <VideoCelular key={v.src} {...v} />)}
                </div>
            </div>
        </section>
    );
};

export default memo(AgentesEmAcao);
