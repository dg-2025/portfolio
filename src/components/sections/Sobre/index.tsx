"use client";

import React, { useEffect, useRef, memo } from "react";
import Image from "next/image"; 
import anime from "animejs";
import { SiSpring, SiNextdotjs } from "react-icons/si";
import { FaAws } from "react-icons/fa"; // Usando a versão estável da FontAwesome
import styles from "./style.module.css";

const CARDS = [
    {
        titulo: "Back-End & API",
        desc: "Construção de APIs RESTful seguras com Java (Spring Boot), JWT e integração com banco de dados PostgreSQL.",
        icone: <SiSpring size={28} className={styles.iconSpring} />, 
    },
    {
        titulo: "Front-End Moderno",
        desc: "Criação de interfaces dinâmicas e responsivas utilizando React, Next.js e estilização com Tailwind CSS.",
        icone: <SiNextdotjs size={28} className={styles.iconWhite} />, 
    },
    {
        titulo: "Cloud & Deploy",
        desc: "Experiência prática em colocar projetos no ar usando AWS (Elastic Beanstalk e RDS) e Docker.",
        icone: <FaAws size={28} className={styles.iconAws} />, 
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
                        Quem <span className={styles.textoGradiente}>Sou Eu</span>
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
                                Desenvolvedor Full Stack Júnior em formação, focado em <strong>Java (Spring Boot)</strong> e <strong>React</strong>.
                                <br /><br />
                                Sou apaixonado por transformar código em soluções reais. Atualmente, <strong>atuo como freelancer</strong> desenvolvendo projetos e curso ADS na FATEC. Busco uma oportunidade formal em uma equipe experiente para aplicar minha base técnica e evoluir.
                            </p>
                            
                            {/* VERSÃO DESKTOP */}
                            <div className={styles.textoDesktop}>
                                <p>
                                    Olá! Sou o <strong>Daniel Gomes</strong>, Desenvolvedor Full Stack Júnior em formação, com foco principal em <strong>Java (Spring Boot)</strong> e <strong>React</strong>.
                                </p>
                                <br />
                                <p>
                                    Sou apaixonado por transformar linhas de código em soluções reais. Meu diferencial é a prática: desenvolvo APIs RESTful, integro bancos de dados <strong>PostgreSQL</strong> e realizo o deploy na nuvem <strong>AWS</strong>.
                                </p>
                                <br />
                                <p>
                                    Hoje, <strong>atuo como freelancer</strong> entregando projetos funcionais, ao mesmo tempo que curso Análise e Desenvolvimento de Sistemas na <strong>FATEC</strong>. Busco minha primeira oportunidade formal (Estágio/Júnior) para somar essa vivência prática a um time de desenvolvimento.
                                </p>
                            </div>
                        </div>

                        <div className={styles.colunaBadges}>
                            <div className={styles.statBox}>
                                <span className={styles.statNumero}>Java</span>
                                <span className={styles.statLabel}>Spring Boot</span>
                            </div>
                            <div className={styles.statBox}>
                                <span className={styles.statNumero}>React</span>
                                <span className={styles.statLabel}>Front-End</span>
                            </div>
                            <div className={styles.statBox}>
                                <span className={styles.statNumero}>AWS</span>
                                <span className={styles.statLabel}>Cloud</span>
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