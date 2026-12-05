"use client";

// Certificados (E-01/S07): cursos e badges da pasta de certificados do Daniel (sem o de eletricista, D-05).
import React, { memo, useEffect, useRef } from "react";
import anime from "animejs";
import type { IconType } from "react-icons";
import { SiGooglecloud, SiCisco } from "react-icons/si";
import { FaAws, FaChartBar, FaServer, FaCode } from "react-icons/fa";
import styles from "./style.module.css";

interface Certificado {
    titulo: string;
    emissor: string;
    detalhe: string;
    Icone: IconType;
    cor: string;
    link?: string;
}

const CERTIFICADOS: Certificado[] = [
    { titulo: "Desenvolvedor Back-end", emissor: "SENAI São Paulo", detalhe: "160 h · 2025", Icone: FaServer, cor: "#b49bff" },
    { titulo: "Desenvolvedor Front-end", emissor: "SENAI São Paulo", detalhe: "160 h · 2025", Icone: FaCode, cor: "#8ec5fc" },
    { titulo: "Google Cloud Foundations", emissor: "SENAI São Paulo", detalhe: "40 h · 2025", Icone: SiGooglecloud, cor: "#4285F4" },
    { titulo: "AWS Cloud Practitioner Foundational", emissor: "SENAI São Paulo", detalhe: "40 h · 2023", Icone: FaAws, cor: "#FF9900" },
    { titulo: "AWS Academy Graduate · Cloud Foundations", emissor: "AWS Academy", detalhe: "20 h · 2023", Icone: FaAws, cor: "#FF9900", link: "https://www.credly.com/go/kDpR4A0X" },
    { titulo: "Microsoft Power BI", emissor: "SENAI São Paulo", detalhe: "32 h · 2026", Icone: FaChartBar, cor: "#F2C811" },
    { titulo: "Introduction to Cybersecurity", emissor: "Cisco Networking Academy", detalhe: "2026", Icone: SiCisco, cor: "#1BA0D7" },
    { titulo: "IT Essentials", emissor: "Cisco Networking Academy", detalhe: "2025", Icone: SiCisco, cor: "#1BA0D7" },
];

const Certificados = () => {
    const secaoRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = secaoRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return;
            anime({
                targets: ".cert-anim-item",
                translateY: [24, 0],
                opacity: [0, 1],
                duration: 800,
                delay: anime.stagger(70),
                easing: "easeOutCubic",
            });
            observer.disconnect();
        }, { threshold: 0.15 });
        observer.observe(el);
        return () => {
            observer.disconnect();
            anime.remove(".cert-anim-item");
        };
    }, []);

    return (
        <section id="certificados" className={`${styles.secao} secao-snap`} ref={secaoRef}>
            <div className={styles.conteudo}>
                <h2 className={`${styles.titulo} cert-anim-item`}>
                    <span className={styles.textoGradiente}>Certificados</span>
                </h2>
                <div className={`${styles.barra} cert-anim-item`} />

                <ul className={styles.grade}>
                    {CERTIFICADOS.map(({ titulo, emissor, detalhe, Icone, cor, link }) => {
                        const conteudo = (
                            <>
                                <span className={styles.icone} style={{ color: cor }}><Icone /></span>
                                <span className={styles.texto}>
                                    <strong>{titulo}</strong>
                                    <span>{emissor}</span>
                                    <small>{detalhe}{link ? " · verificar ↗" : ""}</small>
                                </span>
                            </>
                        );
                        return (
                            <li key={titulo} className={`${styles.item} cert-anim-item`} style={{ "--cor": cor } as React.CSSProperties}>
                                {link ? (
                                    <a href={link} target="_blank" rel="noopener noreferrer" className={styles.card}>{conteudo}</a>
                                ) : (
                                    <div className={styles.card}>{conteudo}</div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};

export default memo(Certificados);
