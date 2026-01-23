"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import "./style.css";

const Cabecalho = () => {
    const [visivel, setVisivel] = useState(true);
    const ultimoScrollYRef = React.useRef(0); 
    
    const [menuAberto, setMenuAberto] = useState(false);

    useEffect(() => {
        let ticking = false;

        const controlarHeader = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollAtual = window.scrollY;

                    if (menuAberto) {
                        setVisivel(true);
                        ticking = false;
                        return;
                    }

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
    }, [menuAberto]);

    const fecharMenu = useCallback(() => {
        setMenuAberto(false);
    }, []);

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
        { nome: "Início", href: "#inicio" },
        { nome: "Sobre", href: "#sobre" },
        { nome: "Stack", href: "#tecnologias" },
        { nome: "Projetos", href: "#projetos" },
        { nome: "Contato", href: "#contato" },
    ];

    return (
        <nav 
            className={`container-cabecalho ${visivel ? "translate-y-0" : "-translate-y-[200%]"}`}
            style={{ willChange: 'transform' }} 
        >
            <div className="conteudo-cabecalho">
                
                {/* 1. Lado Esquerdo (Logo - ÍCONE REMOVIDO) */}
                <div className="area-lateral area-esquerda">
                    <a href="#inicio" className="container-logo" onClick={fecharMenu}>
                        {/* IMAGEM REMOVIDA CONFORME SOLICITADO */}
                        <span className="logo-texto" style={{ marginLeft: 0 }}>
                            Daniel Gomes
                        </span>
                    </a>
                </div>

                {/* 2. Centro: NAVEGAÇÃO DESKTOP */}
                <div className="container-navegacao hidden md:flex">
                    <div className="nav-vidro">
                        {LINKS_NAV.map((item) => (
                            <a 
                                key={item.nome} 
                                href={item.href}
                                className="link-nav"
                            >
                                {item.nome}
                            </a>
                        ))}
                    </div>
                </div>

                {/* 3. Lado Direito: REDES DESKTOP */}
                <div className="area-lateral area-direita hidden md:flex">
                    <div className="container-sociais">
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
                                    className="icone-social"
                                />
                            </a>
                        ))}
                    </div>
                </div>

                {/* 4. BOTÃO MOBILE */}
                <div className="md:hidden flex items-center justify-end flex-1">
                    <button 
                        className="botao-menu-mobile"
                        onClick={() => setMenuAberto(prev => !prev)}
                        aria-label="Menu"
                    >
                        {menuAberto ? (
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>

            </div>

            {/* === 5. MENU MOBILE OVERLAY === */}
            <div className={`menu-mobile-painel ${menuAberto ? "aberto" : ""}`}>
                <div className="menu-mobile-links">
                    {LINKS_NAV.map((item) => (
                        <a 
                            key={item.nome} 
                            href={item.href}
                            className="link-mobile"
                            onClick={fecharMenu}
                        >
                            {item.nome}
                        </a>
                    ))}
                </div>

                <div className="menu-mobile-sociais">
                      {REDES_SOCIAIS.map((redeSocial) => (
                        <a
                            href={redeSocial.link}
                            key={redeSocial.nome}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icone-mobile-social"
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