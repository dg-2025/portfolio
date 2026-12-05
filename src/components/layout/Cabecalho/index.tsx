// src/components/layout/Cabecalho/index.tsx

"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import styles from "./style.module.css";
import VidroLiquido from "@/components/ui/VidroLiquido";

const REDES_SOCIAIS = [
    {
        nome: "Linkedin",
        src: "/linkedin.svg",
        link: "https://www.linkedin.com/in/daniel-gomes-fullstack/",
    },
    {
        nome: "Github",
        src: "/github.svg",
        link: "https://github.com/dg-2025",
    },
];

const LINKS_NAV = [
    { nome: "Sobre", href: "/#sobre" },
    { nome: "Experiência", href: "/#experiencia" },
    { nome: "Na prática", href: "/#na-pratica" },
    { nome: "Stack", href: "/#tecnologias" },
    { nome: "Projetos", href: "/#projetos" },
    { nome: "Contato", href: "/#contato" },
];

const Cabecalho = () => {
    const [visivel, setVisivel] = useState<boolean>(true);
    const [menuAberto, setMenuAberto] = useState<boolean>(false);
    const ultimoScrollYRef = React.useRef<number>(0);

    useEffect(() => {
        let ticking = false;

        const controlarHeader = () => {
            const scrollAtual = window.scrollY;

            if (menuAberto) {
                if (!visivel) setVisivel(true);
                return;
            }

            if (!ticking) {
                window.requestAnimationFrame(() => {
                    if (Math.abs(scrollAtual - ultimoScrollYRef.current) > 5) {
                        if (scrollAtual < 10) {
                            setVisivel(true);
                        } else if (scrollAtual > ultimoScrollYRef.current) {
                            setVisivel(false);
                        } else {
                            setVisivel(true);
                        }
                        ultimoScrollYRef.current = scrollAtual;
                    }
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", controlarHeader, { passive: true });
        return () => window.removeEventListener("scroll", controlarHeader);
    }, [menuAberto, visivel]);

    const fecharMenu = useCallback(() => {
        setMenuAberto(false);
    }, []);

    const toggleMenu = useCallback(() => {
        setMenuAberto((prev) => !prev);
    }, []);

    return (
        <nav
            className={`${styles.containerCabecalho} ${visivel ? styles.translateY0 : styles.translateYHidden}`}
            style={{ willChange: "transform" }}
        >
            <div className={styles.conteudoCabecalho}>
                
                {/* Logo */}
                <div className={`${styles.areaLateral} ${styles.areaEsquerda}`}>
                    <a href="/#inicio" className={styles.containerLogo} onClick={fecharMenu}>
                        <span className={styles.logoTexto} style={{ marginLeft: 0 }}>
                            Daniel Gomes
                        </span>
                    </a>
                </div>

                {/* Desktop Nav */}
                <div className={styles.containerNavegacao}>
                    <VidroLiquido elemento="div" className={styles.navVidro} classeRotulo={styles.navLinks} forca={60} ganho={0.45}>
                        {LINKS_NAV.map((item) => (
                            <a
                                key={item.nome}
                                href={item.href}
                                className={styles.linkNav}
                            >
                                {item.nome}
                            </a>
                        ))}
                    </VidroLiquido>
                </div>

                {/* Social Desktop */}
                <div className={`${styles.areaLateral} ${styles.areaDireita}`}>
                    <div className={styles.containerSociais}>
                        {REDES_SOCIAIS.map((redeSocial) => (
                            <a
                                href={redeSocial.link}
                                key={redeSocial.nome}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Image
                                    src={`/icons${redeSocial.src}`}
                                    alt={redeSocial.nome}
                                    width={22}
                                    height={22}
                                    className={styles.iconeSocial}
                                />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Mobile Button */}
                <div className={styles.containerBotaoMobile}>
                    <button
                        className={styles.botaoMenuMobile}
                        onClick={toggleMenu}
                        aria-label="Menu"
                    >
                        {menuAberto ? (
                            <svg className={styles.iconeSvgMobile} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className={styles.iconeSvgMobile} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`${styles.menuMobilePainel} ${menuAberto ? styles.aberto : ""}`}>
                <div className={styles.menuMobileLinks}>
                    {LINKS_NAV.map((item) => (
                        <a
                            key={item.nome}
                            href={item.href}
                            className={styles.linkMobile}
                            onClick={fecharMenu}
                        >
                            {item.nome}
                        </a>
                    ))}
                </div>

                <div className={styles.menuMobileSociais}>
                    {REDES_SOCIAIS.map((redeSocial) => (
                        <a
                            href={redeSocial.link}
                            key={redeSocial.nome}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.iconeMobileSocial}
                        >
                            <Image
                                src={`/icons${redeSocial.src}`}
                                alt={redeSocial.nome}
                                width={30}
                                height={30}
                            />
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default React.memo(Cabecalho);