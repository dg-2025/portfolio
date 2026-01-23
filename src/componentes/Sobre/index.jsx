"use client";

import React, { useEffect, useRef, memo } from "react";
import Image from "next/image"; 
import anime from "animejs";
import "./style.css";

const Sobre = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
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

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        
        return () => {
             observer.disconnect();
             anime.remove(".sobre-anim-item");
        };
    }, []);

    const cards = [
        {
            titulo: "Engenharia de Software",
            desc: "Arquitetura de sistemas distribuídos utilizando Java (Spring Boot) e .NET, com foco em Clean Code, escalabilidade e segurança.",
            icone: "/icons/mulearn.svg",
        },
        {
            titulo: "Full Stack & UI/UX",
            desc: "Desenvolvimento de interfaces modernas e responsivas com React/Next.js e Tailwind, prototipadas no Figma.",
            icone: "/icons/icons.png",
        },
        {
            titulo: "Cloud & DevOps",
            desc: "Deploy e orquestração em nuvem AWS (RDS, Elastic Beanstalk) e Google Cloud, garantindo alta disponibilidade.",
            icone: "/icons/logo.png",
        },
    ];

    return (
        <section id="sobre" className="container-sobre secao-snap" ref={sectionRef}>
            <div className="conteudo-sobre">
                <div className="header-sobre sobre-anim-item">
                    <h2 className="titulo-secao">
                        Quem <span className="texto-gradiente">Sou Eu</span>
                    </h2>
                    <div className="barra-decorativa"></div>
                </div>

                {/* --- FOTO DE PERFIL --- */}
                <div className="container-foto-perfil sobre-anim-item">
                    <div className="wrapper-foto">
                        {/* Certifique-se de que a imagem 'eu.png' está em public/imagens/ */}
                        <Image
                            src="/imagens/eu.png"
                            alt="Daniel Gomes"
                            width={400} 
                            height={400}
                            className="foto-eu"
                            quality={100}
                            priority 
                        />
                        <div className="bordas-neon"></div>
                    </div>
                </div>
                {/* ----------------------------- */}

                <div className="grid-sobre">
                    <div className="area-bio-mista sobre-anim-item">
                        <div className="coluna-texto">
                            <p className="texto-mobile md:hidden">
                                Olá! Sou o <strong>Daniel Gomes</strong>.
                                <br /><br />
                                Engenheiro de Software Full Stack focado em Java, React e Nuvem.
                                <br /><br />
                                Transformo requisitos complexos em sistemas robustos. Do back-end seguro com <strong>Spring Boot</strong> e <strong>JWT</strong>, passando por interfaces modernas, até o deploy escalável na <strong>AWS</strong>.
                            </p>
                            <div className="texto-desktop hidden md:block">
                                <p>
                                    Olá! Sou o <strong>Daniel Gomes</strong>, um Desenvolvedor Full Stack apaixonado por construir soluções de software completas e escaláveis, do código à nuvem.
                                </p>
                                <br />
                                <p>
                                    Minha especialidade é a arquitetura de sistemas desacoplados: crio APIs RESTful seguras e performáticas com <strong>Java (Spring Boot)</strong> e interfaces de usuário dinâmicas com <strong>React</strong>.
                                </p>
                                <br />
                                <p>
                                    Além do código, tenho vivência prática em <strong>DevOps e Cloud Computing</strong>, realizando deploys automatizados na <strong>AWS (Elastic Beanstalk, RDS)</strong> e garantindo que as aplicações estejam sempre disponíveis e seguras.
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
                        {cards.map((card, index) => (
                            <div key={index} className="card-skill sobre-anim-item backdrop-blur-md">
                                <div className="card-header">
                                    <h3 className="card-titulo">{card.titulo}</h3>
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