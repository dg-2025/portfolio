"use client";

import React, { useEffect, useRef, memo } from "react";
import Image from "next/image"; 
import anime from "animejs";
import { SiSpring, SiNextdotjs, SiSupabase } from "react-icons/si";
import styles from "./style.module.css";

const CARDS = [
    {
        titulo: "Next.js Architecture & UX",
        desc: "Desenvolvimento de aplicações server-side completas focadas em performance, roteamento dinâmico otimizado, segurança de ponta e interfaces responsivas de altíssima conversão.",
        icone: <SiNextdotjs size={28} className={styles.iconWhite} />, 
    },
    {
        titulo: "BaaS & Serverless com Supabase",
        desc: "Domínio na modelagem de bancos relacionais com PostgreSQL, triggers reativos, Row Level Security (RLS) avançado para proteção de dados e autenticação escalável.",
        icone: <SiSupabase size={28} className={styles.iconSpring} style={{ color: '#3ECF8E' }} />, 
    },
    {
        titulo: "Gateways Financeiros & Pix",
        desc: "Especialista na integração segura de APIs de pagamento síncronas (Pix/Méliuz/Stripe), arquitetura de webhooks assíncronos e tratamento de concorrência transacional.",
        icone: <SiSpring size={28} className={styles.iconSpring} />, 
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
                                Olá! Sou o <strong>Daniel Gomes</strong>.
                                <br /><br />
                                Engenheiro de Software Full Stack especializado em acelerar e otimizar produtos através de arquiteturas modernas baseadas em <strong>Next.js</strong> e <strong>Supabase</strong>.
                                <br /><br />
                                Domino a engenharia de ponta a ponta: desde o design do produto e interfaces reativas até a camada crítica de negócios, desenvolvendo automações complexas com <strong>APIs transacionais de Pix</strong> e processamento distribuído.
                            </p>
                            
                            {/* VERSÃO DESKTOP */}
                            <div className={styles.textoDesktop}>
                                <p>
                                    Olá! Sou o <strong>Daniel Gomes</strong>, Engenheiro de Software focado no desenvolvimento de ecossistemas digitais de alto impacto, combinando foco em produto, engenharia de software e visão orientada a resultados de negócio.
                                </p>
                                <br />
                                <p>
                                    Minha especialidade técnica está concentrada na criação de aplicações web robustas escaladas através da pilha <strong>Next.js (TypeScript)</strong> e <strong>Supabase</strong>. Construo fluxos reativos em tempo real, combinando segurança de nível corporativo via RLS à automação de fluxos financeiros eficientes com o consumo de <strong>APIs síncronas de Pix</strong>, conciliação bancária automática e disparo assíncrono de Webhooks.
                                </p>
                                <br />
                                <p>
                                    Atuo ativamente de forma autônoma (Freelancer) materializando ideias de negócio em sistemas estáveis em nuvem, enquanto curso Análise e Desenvolvimento de Sistemas na <strong>FATEC</strong>. Busco somar essa agilidade técnica e maturidade arquitetural a times de desenvolvimento focados na entrega de soluções reais.
                                </p>
                            </div>
                        </div>

                        <div className={styles.colunaBadges}>
                            <div className={styles.statBox}>
                                <span className={styles.statNumero}>Next.js</span>
                                <span className={styles.statLabel}>TypeScript</span>
                            </div>
                            <div className={styles.statBox}>
                                <span className={styles.statNumero}>Supabase</span>
                                <span className={styles.statLabel}>PostgreSQL</span>
                            </div>
                            <div className={styles.statBox}>
                                <span className={styles.statNumero}>Pix API</span>
                                <span className={styles.statLabel}>Fintech Solution</span>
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