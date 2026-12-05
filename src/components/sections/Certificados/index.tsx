"use client";

// Certificados (E-01/S07, refeita na E-02/S12): lista sóbria, tipo currículo, sem ícone colorido nem brilho.
// Sem o de eletricista (D-05).
import React, { memo, useEffect, useRef, useState } from "react";
import styles from "./style.module.css";

interface Certificado {
    titulo: string;
    emissor: string;
    horas?: string;
    ano: string;
    link?: string;
}

const CERTIFICADOS: Certificado[] = [
    { titulo: "Microsoft Power BI", emissor: "SENAI São Paulo", horas: "32 h", ano: "2026" },
    { titulo: "Introduction to Cybersecurity", emissor: "Cisco Networking Academy", ano: "2026" },
    { titulo: "Desenvolvedor Back-end", emissor: "SENAI São Paulo", horas: "160 h", ano: "2025" },
    { titulo: "Desenvolvedor Front-end", emissor: "SENAI São Paulo", horas: "160 h", ano: "2025" },
    { titulo: "Google Cloud Foundations", emissor: "SENAI São Paulo", horas: "40 h", ano: "2025" },
    { titulo: "IT Essentials", emissor: "Cisco Networking Academy", ano: "2025" },
    { titulo: "AWS Academy Graduate · Cloud Foundations", emissor: "AWS Academy", horas: "20 h", ano: "2023", link: "https://www.credly.com/go/kDpR4A0X" },
    { titulo: "AWS Cloud Practitioner Foundational", emissor: "SENAI São Paulo", horas: "40 h", ano: "2023" },
];

const Certificados = () => {
    const secaoRef = useRef<HTMLElement>(null);
    const [visivel, setVisivel] = useState(false);

    useEffect(() => {
        const el = secaoRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setVisivel(true); observer.disconnect(); }
        }, { threshold: 0.15 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="certificados" ref={secaoRef} className={`${styles.secao} ${visivel ? styles.visivel : ""} secao-snap`}>
            <div className={styles.conteudo}>
                <header className={styles.cabeca}>
                    <span className={styles.rotulo}>Formação</span>
                    <h2 className={styles.titulo}>Certificados</h2>
                    <p className={styles.texto}>
                        Cursos que fiz junto com a faculdade de Análise e Desenvolvimento de Sistemas na FATEC.
                    </p>
                </header>

                <ol className={styles.lista}>
                    {CERTIFICADOS.map((c, i) => (
                        <li key={c.titulo} className={styles.item} style={{ "--i": i } as React.CSSProperties}>
                            <span className={styles.ano}>{c.ano}</span>
                            <div className={styles.nome}>
                                <strong>{c.titulo}</strong>
                                <span>{c.emissor}{c.horas ? ` · ${c.horas}` : ""}</span>
                            </div>
                            {c.link ? (
                                <a href={c.link} target="_blank" rel="noopener noreferrer" className={styles.verificar}>
                                    Verificar <span aria-hidden="true">↗</span>
                                </a>
                            ) : <span />}
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default memo(Certificados);
