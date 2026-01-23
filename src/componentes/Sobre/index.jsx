"use client";

import React, { useEffect, useRef } from "react";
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
                            translateY: [50, 0],
                            opacity: [0, 1],
                            duration: 1000,
                            delay: anime.stagger(200),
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
    }, []);

    const cards = [
        {
            titulo: "Back-End & API",
            desc: "Construção de APIs RESTful seguras e escaláveis com Java 17, Spring Boot 3 e Spring Security (JWT).",
            icone: "/icons/mulearn.svg",
        },
        {
            titulo: "Front-End Moderno",
            desc: "Interfaces reativas com React.js, Next.js e Tailwind CSS, focando em UX e integração limpa.",
            icone: "/icons/icons.png",
        },
        {
            titulo: "Cloud & DevOps",
            desc: "Deploy em produção na AWS (Elastic Beanstalk, RDS), Docker e CI/CD para automação.",
            icone: "/icons/logo.png",
        },
    ];

    return (
        // ADICIONADO: className="secao-snap"
        <section id="sobre" className="container-sobre secao-snap" ref={sectionRef}>
            <div className="conteudo-sobre">
                <div className="header-sobre sobre-anim-item">
                    <h2 className="titulo-secao">
                        Quem <span className="texto-gradiente">Sou Eu</span>
                    </h2>
                    <div className="barra-decorativa"></div>
                </div>

                <div className="grid-sobre">
                    <div className="texto-bio sobre-anim-item">
                        <p>
                            Olá! Sou o <strong>Daniel Gomes</strong>, um Desenvolvedor Full Stack apaixonado por transformar lógica complexa em experiências digitais fluidas.
                        </p>
                        <br />
                        <p>
                            Minha jornada começou na infraestrutura e suporte técnico, o que me deu uma base sólida sobre como o software "conversa" com o hardware. Hoje, utilizo essa visão sistêmica para arquitetar soluções completas.
                        </p>
                        <br />
                        {/* CORRIGIDO: Removido e outros lixos de texto */}
                        <p>
                            Atualmente, estou focado no ecossistema <strong>Java (Spring Boot)</strong> para criar back-ends robustos e <strong>React</strong> para front-ends dinâmicos, sempre visando a nuvem com <strong>AWS</strong>.
                        </p>
                        
                        <div className="stats-container">
                            <div className="stat-box">
                                <span className="stat-numero">AWS</span>
                                <span className="stat-label">Cloud Practitioner</span>
                            </div>
                            <div className="stat-box">
                                <span className="stat-numero">Java</span>
                                <span className="stat-label">Spring Boot Exp.</span>
                            </div>
                            <div className="stat-box">
                                <span className="stat-numero">FATEC</span>
                                <span className="stat-label">Sist. Info.</span>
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

export default Sobre;