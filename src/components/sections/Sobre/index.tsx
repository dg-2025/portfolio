"use client";

import React, { useEffect, useRef, memo } from "react";
import Image from "next/image"; 
import anime from "animejs";
import { SiClaude, SiNextdotjs } from "react-icons/si";
import { HiOutlineSparkles } from "react-icons/hi2";
import styles from "./style.module.css";

const CARDS = [
    {
        titulo: "Agentes de IA que trabalham",
        desc: "Agentes com ferramentas, memória e regras que executam tarefas reais: atendem no WhatsApp, fecham pedidos, publicam conteúdo e pegam tarefas da fila sozinhos. Não é só um chat: é um funcionário.",
        icone: <SiClaude size={28} style={{ color: "#D97757" }} />,
    },
    {
        titulo: "Sistemas de ponta a ponta",
        desc: "O sistema inteiro da operação: CRM, financeiro, tarefas, painel do cliente, integrações com Meta, Google e pagamentos. Next.js, Supabase com RLS e Go quando o motor precisa aguentar carga.",
        icone: <SiNextdotjs size={28} className={styles.iconWhite} />,
    },
    {
        titulo: "Sites que trazem cliente",
        desc: "Landing pages e blogs com SEO, rápidos e com identidade própria, ligados ao painel para o cliente publicar sozinho e receber os contatos na hora.",
        icone: <HiOutlineSparkles size={28} style={{ color: "#8ec5fc" }} />,
    },
];

const Sobre = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = sectionRef.current;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        anime({
                            targets: ".sobre-anim-item",
                            translateY: [30, 0],
                            opacity: [0, 1],
                            duration: 1000,
                            delay: anime.stagger(100),
                            easing: "easeOutCubic",
                        });
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );

        if (el) {
            observer.observe(el);
        }
        
        return () => {
             if (el) observer.unobserve(el);
             anime.remove(".sobre-anim-item");
        };
    }, []);

    return (
        <section id="sobre" className={`${styles.containerSobre} secao-snap`} ref={sectionRef}>
            <div className={styles.conteudoSobre}>
                <div className={`${styles.headerSobre} sobre-anim-item`}>
                    <h2 className={styles.tituloSecao}>
                        Engenharia & <span className={styles.textoGradiente}>Soluções</span>
                    </h2>
                    <div className={styles.barraDecorativa}></div>
                </div>

                <div className={`${styles.containerFotoPerfil} sobre-anim-item`}>
                    <div className={styles.wrapperFoto}>
                        <Image
                            src="/imagens/eu.png"
                            alt="Daniel Gomes"
                            width={400} 
                            height={400}
                            className={styles.fotoEu}
                            quality={100}
                            priority 
                            sizes="(max-width: 768px) 200px, 400px" 
                        />
                        <div className={styles.bordasNeon}></div>
                    </div>
                </div>

                <div className={styles.gridSobre}>
                    <div className={`${styles.areaBioMista} sobre-anim-item`}>
                        <div className={styles.colunaTexto}>
                            {/* VERSÃO MOBILE */}
                            <p className={styles.textoMobile}>
                                Olá! Sou o <strong>Daniel Gomes</strong>, engenheiro de software.
                                <br /><br />
                                Construo a tecnologia de uma empresa de ponta a ponta: o <strong>site</strong> que traz o cliente, o <strong>sistema</strong> que organiza a operação e os <strong>agentes de IA</strong> que fazem o trabalho repetitivo.
                                <br /><br />
                                Sou o desenvolvedor da <strong>GV5 Assessoria</strong> e criei o <strong>Zap CRUD</strong>, atendimento com IA no WhatsApp em produção.
                            </p>

                            {/* VERSÃO DESKTOP */}
                            <div className={styles.textoDesktop}>
                                <p>
                                    Olá! Sou o <strong>Daniel Gomes</strong>, engenheiro de software. Construo a tecnologia de uma empresa de ponta a ponta: o site que traz o cliente, o sistema que organiza a operação e os <strong>agentes de IA</strong> que fazem o trabalho repetitivo.
                                </p>
                                <br />
                                <p>
                                    Hoje sou o desenvolvedor da <strong>GV5 Assessoria</strong>, onde construí sozinho o sistema interno da agência (CRM, comercial, financeiro, tarefas e painel do cliente) e um <strong>funcionário de IA</strong> que pega tarefas da fila e executa sozinho. Também criei o <strong>Zap CRUD</strong>, plataforma de atendimento com agentes de IA no WhatsApp, em produção com empresas reais.
                                </p>
                                <br />
                                <p>
                                    Curso Análise e Desenvolvimento de Sistemas na <strong>FATEC São Caetano do Sul</strong>. Meu foco agora é IA aplicada: agentes que trabalham dentro da empresa, com ferramentas, memória e travas para não inventar nada.
                                </p>
                            </div>
                        </div>

                        <div className={styles.colunaBadges}>
                            <div className={styles.statBox}>
                                <span className={styles.statNumero}>Zap CRUD</span>
                                <span className={styles.statLabel}>SaaS em produção</span>
                            </div>
                            <div className={styles.statBox}>
                                <span className={styles.statNumero}>GV5</span>
                                <span className={styles.statLabel}>Sistema da agência</span>
                            </div>
                            <div className={styles.statBox}>
                                <span className={styles.statNumero}>Agentes</span>
                                <span className={styles.statLabel}>Claude · OpenAI</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.cardsContainer}>
                        {CARDS.map((card, index) => (
                            <div key={index} className={`${styles.cardSkill} sobre-anim-item`}>
                                <div className={styles.cardHeader}>
                                    <div className={styles.cardIconWrapper}>
                                        {card.icone}
                                    </div>
                                    <h3 className={styles.cardTitulo}>{card.titulo}</h3>
                                </div>
                                <p className={styles.cardDesc}>{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default memo(Sobre);