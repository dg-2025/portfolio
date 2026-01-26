"use client";

import React, { useEffect, useRef, memo } from "react";
import Image from "next/image"; 
import anime from "animejs";
// NOVOS IMPORTS DE ÍCONES "LEGAIS"
import { SiSpring, SiNextdotjs, SiAmazonaws } from "react-icons/si";
import "./style.css";

// Agora 'icone' é um componente React, não uma string de caminho
const CARDS = [
    {
        titulo: "Back-End & API",
        desc: "Construção de APIs RESTful seguras com Java (Spring Boot), JWT e integração com banco de dados PostgreSQL.",
        icone: <SiSpring size={28} className="text-[#6DB33F]" />, // Ícone Spring Verde
    },
    {
        titulo: "Front-End Moderno",
        desc: "Criação de interfaces dinâmicas e responsivas utilizando React, Next.js e estilização com Tailwind CSS.",
        icone: <SiNextdotjs size={28} className="text-white" />, // Ícone Next.js (Pedido)
    },
    {
        titulo: "Cloud & Deploy",
        desc: "Experiência prática em colocar projetos no ar usando AWS (Elastic Beanstalk e RDS) e Docker.",
        icone: <SiAmazonaws size={28} className="text-[#FF9900]" />, // Ícone AWS Laranja
    },
];

const Sobre = () => {
    const sectionRef = useRef(null);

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
        <section id="sobre" className="container-sobre secao-snap" ref={sectionRef}>
            <div className="conteudo-sobre">
                <div className="header-sobre sobre-anim-item">
                    <h2 className="titulo-secao">
                        Quem <span className="texto-gradiente">Sou Eu</span>
                    </h2>
                    <div className="barra-decorativa"></div>
                </div>

                <div className="container-foto-perfil sobre-anim-item">
                    <div className="wrapper-foto">
                        <Image
                            src="/imagens/eu.png"
                            alt="Daniel Gomes"
                            width={400} 
                            height={400}
                            className="foto-eu"
                            quality={100}
                            priority 
                            sizes="(max-width: 768px) 200px, 400px" 
                        />
                        <div className="bordas-neon"></div>
                    </div>
                </div>

                <div className="grid-sobre">
                    <div className="area-bio-mista sobre-anim-item">
                        <div className="coluna-texto">
                            {/* VERSÃO MOBILE: Curta e direta com menção ao Freelance */}
                            <p className="texto-mobile md:hidden">
                                Olá! Sou o <strong>Daniel Gomes</strong>.
                                <br /><br />
                                Desenvolvedor Full Stack Júnior em formação, focado em <strong>Java (Spring Boot)</strong> e <strong>React</strong>.
                                <br /><br />
                                Sou apaixonado por transformar código em soluções reais. Atualmente, <strong>atuo como freelancer</strong> desenvolvendo projetos e curso ADS na FATEC. Busco uma oportunidade formal em uma equipe experiente para aplicar minha base técnica e evoluir.
                            </p>
                            
                            {/* VERSÃO DESKTOP: Mais detalhada */}
                            <div className="texto-desktop hidden md:block">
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

                        <div className="coluna-badges">
                            <div className="stat-box">
                                <span className="stat-numero">Java</span>
                                <span className="stat-label">Spring Boot</span>
                            </div>
                            <div className="stat-box">
                                <span className="stat-numero">React</span>
                                <span className="stat-label">Front-End</span>
                            </div>
                            <div className="stat-box">
                                <span className="stat-numero">AWS</span>
                                <span className="stat-label">Cloud</span>
                            </div>
                        </div>
                    </div>

                    <div className="cards-container">
                        {CARDS.map((card, index) => (
                            <div key={index} className="card-skill sobre-anim-item backdrop-blur-md">
                                <div className="card-header">
                                    {/* MUDANÇA: Agora renderizamos o componente do ícone direto, sem <Image> */}
                                    <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                                        {card.icone}
                                    </div>
                                    <h3 className="card-titulo ml-3">{card.titulo}</h3>
                                </div>
                                <p className="card-desc">{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default memo(Sobre);