"use client";

// Experiência (E-01/S03): linha do tempo com o trabalho atual e a formação.
import React, { memo, useEffect, useRef } from "react";
import anime from "animejs";
import styles from "./style.module.css";

interface Item {
    periodo: string;
    cargo: string;
    lugar: string;
    resumo: string;
    feitos: string[];
    numeros: { valor: string; rotulo: string }[];
    atual?: boolean;
}

const ITENS: Item[] = [
    {
        periodo: "ago/2026 · hoje",
        cargo: "Desenvolvedor Full Stack e de Automação com IA",
        lugar: "GV5 Assessoria · PJ",
        resumo: "Agência de marketing para restaurantes e negócios locais. Sou o desenvolvedor da casa: tudo o que é tecnologia passa por mim.",
        feitos: [
            "Construí sozinho o GV5 Insight, o sistema da agência: CRM e funil de vendas, metas com Modo TV, financeiro, tarefas em Kanban com fluxo entre áreas, social media com publicação automática na Meta e painel do cliente.",
            "Criei um funcionário de IA (Claude) com conta própria: pega a tarefa mais urgente da fila, executa no navegador com as contas da empresa, anota no caderno o que aprendeu e responde a equipe no chat.",
            "Fiz um app de desktop (Electron) que dá ao agente navegador, robôs de coleta e terminal, e um conector MCP para o Claude operar o painel com segurança (OAuth).",
            "Desenvolvo os sites e blogs dos clientes da agência, ligados ao painel.",
        ],
        numeros: [
            { valor: "443", rotulo: "commits no sistema" },
            { valor: "12", rotulo: "artigos do agente em 14 min" },
        ],
        atual: true,
    },
    {
        periodo: "set/2026 · hoje",
        cargo: "Fundador e desenvolvedor",
        lugar: "Zap CRUD",
        resumo: "Plataforma SaaS de atendimento com agentes de IA no WhatsApp, para várias empresas ao mesmo tempo.",
        feitos: [
            "Motor de atendimento em Go para várias empresas ao mesmo tempo: a IA (Claude ou OpenAI) só entende o cliente e preenche a ficha do pedido; o código confere o cardápio e calcula frete, cupom e total, agenda horário e passa para um humano quando precisa.",
            "Pedido que não duplica (resumo assinado e gravação em transação) e 112 conversas reais virando roteiros de teste, do \"oi\" ao pedido fechado.",
            "Painel em Next.js com pedidos em tempo real, Modo TV, impressão, conversas, revenda com marca própria para agências, API pública e webhooks assinados.",
        ],
        numeros: [
            { valor: "1.045", rotulo: "commits" },
            { valor: "6", rotulo: "empresas em produção" },
        ],
        atual: true,
    },
    {
        periodo: "em andamento",
        cargo: "Análise e Desenvolvimento de Sistemas",
        lugar: "FATEC São Caetano do Sul",
        resumo: "Graduação tecnológica. Antes, os cursos de Desenvolvedor Front-end e Back-end e as certificações de nuvem AWS e Google Cloud.",
        feitos: [],
        numeros: [],
    },
];

const Experiencia = () => {
    const secaoRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = secaoRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entrada]) => {
                if (!entrada.isIntersecting) return;
                anime({
                    targets: ".exp-anim-item",
                    translateY: [30, 0],
                    opacity: [0, 1],
                    duration: 900,
                    delay: anime.stagger(140),
                    easing: "easeOutCubic",
                });
                observer.disconnect();
            },
            { threshold: 0.15 }
        );
        observer.observe(el);
        return () => {
            observer.disconnect();
            anime.remove(".exp-anim-item");
        };
    }, []);

    return (
        <section id="experiencia" className={`${styles.secao} secao-snap`} ref={secaoRef}>
            <div className={styles.conteudo}>
                <h2 className={`${styles.titulo} exp-anim-item`}>
                    Onde eu <span className={styles.textoGradiente}>construo</span>
                </h2>
                <div className={`${styles.barra} exp-anim-item`} />

                <ol className={styles.linha}>
                    {ITENS.map((item) => (
                        <li key={item.lugar} className={`${styles.item} exp-anim-item`}>
                            <span className={`${styles.ponto} ${item.atual ? styles.pontoAtual : ""}`} aria-hidden="true" />
                            <article className={styles.card}>
                                <header className={styles.cabeca}>
                                    <span className={styles.periodo}>{item.periodo}</span>
                                    <h3 className={styles.cargo}>{item.cargo}</h3>
                                    <p className={styles.lugar}>{item.lugar}</p>
                                </header>
                                <p className={styles.resumo}>{item.resumo}</p>
                                {item.feitos.length > 0 && (
                                    <ul className={styles.feitos}>
                                        {item.feitos.map((f) => <li key={f}>{f}</li>)}
                                    </ul>
                                )}
                                {item.numeros.length > 0 && (
                                    <div className={styles.numeros}>
                                        {item.numeros.map((n) => (
                                            <div key={n.rotulo} className={styles.numero}>
                                                <strong>{n.valor}</strong>
                                                <span>{n.rotulo}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </article>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default memo(Experiencia);
