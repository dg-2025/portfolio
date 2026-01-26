"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import "./style.css";

// OTIMIZAÇÃO: Dados estáticos movidos para fora do componente para evitar recriação na memória a cada render.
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

const Cabecalho = () => {
    const [visivel, setVisivel] = useState(true);
    const [menuAberto, setMenuAberto] = useState(false);
    const ultimoScrollYRef = React.useRef(0); 
    
    useEffect(() => {
        let ticking = false;

        const controlarHeader = () => {
            const scrollAtual = window.scrollY;

            // OTIMIZAÇÃO: Early return se o menu estiver aberto, economizando processamento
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
    }, [menuAberto, visivel]); // Adicionado visivel às deps para consistência

    const fecharMenu = useCallback(() => {
        setMenuAberto(false);
    }, []);

    const toggleMenu = useCallback(() => {
        setMenuAberto(prev => !prev);
    }, []);

    return (
        <nav 
            className={`container-cabecalho ${visivel ? "translate-y-0" : "-translate-y-[200%]"}`}
            style={{ willChange: 'transform' }} 
        >
            <div className="conteudo-cabecalho">
                
                {/* Logo */}
                <div className="area-lateral area-esquerda">
                    <a href="#inicio" className="container-logo" onClick={fecharMenu}>
                        {/* Imagem logo removida no original, mantendo estrutura */}
                        <span className="logo-texto" style={{ marginLeft: 0 }}>
                            Daniel Gomes
                        </span>
                    </a>
                </div>

                {/* Desktop Nav */}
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

                {/* Social Desktop */}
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

                {/* Mobile Button */}
                <div className="md:hidden flex items-center justify-end flex-1">
                    <button 
                        className="botao-menu-mobile"
                        onClick={toggleMenu}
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

            {/* Mobile Menu Overlay */}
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