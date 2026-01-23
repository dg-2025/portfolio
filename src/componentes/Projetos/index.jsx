"use client";

import React, { useEffect, useRef } from "react";
import anime from "animejs";
import "./style.css";

const Projetos = () => {
  const sectionRef = useRef(null);

  // Animação de entrada (Anime.js)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: ".projeto-card-wrapper",
              translateY: [40, 0], 
              scale: [0.95, 1],    
              opacity: [0, 1],
              duration: 800,
              delay: anime.stagger(100), 
              easing: "easeOutCubic",    
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const listaProjetos = [
    {
      titulo: "Corrente do Agasalho",
      descricao: "Sistema Desktop ERP para gestão social. Gamificação, controle de estoque na AWS (RDS) e integração com APIs de Clima.",
      tags: ["VB.NET", "WPF", "AWS RDS", "PostgreSQL"],
      linkDemo: null, // Desktop App
      linkRepo: "https://github.com/dg-2025/Corrente-Agasalho", 
      // DICA: Salve o print em public/imagens e mude aqui para: "/imagens/nome-do-arquivo.png"
      imagem: "/imagens/corrente-do-agasalho.png", 
    },
    {
      titulo: "Senai Notes SaaS",
      descricao: "Plataforma completa de gestão acadêmica. Segurança via Spring Security, JWT e arquitetura robusta em camadas.",
      tags: ["Java 17", "Spring Boot", "PostgreSQL", "React"],
      linkDemo: "https://senai-notes-xi.vercel.app/login",
      linkRepo: "https://github.com/dg-2025", 
      imagem: "/imagens/senai-notes.png",
    },
    {
      titulo: "DG Drop Store",
      descricao: "E-commerce de alta performance. Otimizado para conversão, com design fluido, carrinho dinâmico e SEO avançado.",
      tags: ["Next.js 14", "Tailwind", "Vercel", "Stripe"],
      linkDemo: "https://dg-drop.vercel.app/",
      linkRepo: null, // Código privado
      imagem: "/imagens/dg-drop-store.png",
    },
    {
      titulo: "Hespérides Indústria",
      descricao: "Portal institucional para empresa de caldeiraria. Foco em credibilidade, apresentação de catálogo e história da marca.",
      tags: ["React", "UI Design", "Vercel", "Institucional"],
      linkDemo: "https://hesperides-three.vercel.app/",
      linkRepo: null, // Código privado
      imagem: "/imagens/hesperides.png",
    },
    {
      titulo: "OmniIA Portal",
      descricao: "Landing Page futurista com foco em alta conversão. Design System exclusivo criado no Figma e animações interativas.",
      tags: ["React", "Vite", "Figma", "UI/UX"],
      linkDemo: "https://omniiasite.vercel.app",
      linkRepo: "https://github.com/dg-2025",
      imagem: "/imagens/omniia-portal.png",
    },
  ];

  return (
    <section id="projetos" className="container-projetos secao-snap" ref={sectionRef}>      
      {/* SVG GLOBAL DO FILTRO - MANTIDO INTACTO */}
      <svg className="filtro-svg-escondido" aria-hidden="true">
        <defs>
          <filter id="distorcao-eletrica" colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="ruido1" seed="1" />
            <feOffset in="ruido1" dx="0" dy="0" result="ruidoDeslocado1">
              <animate attributeName="dy" values="700; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="ruido2" seed="1" />
            <feOffset in="ruido2" dx="0" dy="0" result="ruidoDeslocado2">
              <animate attributeName="dy" values="0; -700" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feComposite in="ruidoDeslocado1" in2="ruidoDeslocado2" result="parte1" />
            <feBlend in="parte1" mode="color-dodge" result="ruidoCombinado" />
            <feDisplacementMap in="SourceGraphic" in2="ruidoCombinado" scale="15" xChannelSelector="R" yChannelSelector="B" />
          </filter>
        </defs>
      </svg>

      <div className="conteudo-projetos">
        <div className="header-projetos">
          <h2 className="titulo-secao-proj">
            Meus <span className="texto-gradiente-proj">Projetos</span>
          </h2>
          <p className="subtitulo-proj">De sistemas desktop complexos a web apps modernos</p>
        </div>

        <div className="grid-projetos">
          {listaProjetos.map((projeto, index) => {
            // Lógica para detectar se é imagem (caminho) ou classe CSS (gradiente)
            const isImage = projeto.imagem.includes('/') || projeto.imagem.includes('.');
            
            return (
            <div key={index} className="projeto-card-wrapper opacity-0">
              
              <div className="card-eletrico relative group">
                
                {/* 1. EFEITO ELÉTRICO (RAIO) - MANTIDO */}
                <div className="camadas-internas">
                  <div className="borda-principal"></div> 
                  <div className="borda-base"></div>      
                  <div className="glow-externo"></div>    
                </div>

                {/* 2. CONTEÚDO INTERNO */}
                <div className="conteudo-card relative z-10 flex flex-col h-full">
                  
                  {/* Imagem (Agora suporta URL de arquivo ou classe de gradiente) */}
                  <div 
                    className={`card-imagem ${!isImage ? projeto.imagem : ''}`}
                    style={isImage ? { 
                        backgroundImage: `url(${projeto.imagem})`, 
                        backgroundSize: 'cover', 
                        backgroundPosition: 'center' 
                    } : {}}
                  >
                    <div className="overlay-imagem">
                      <span className="ver-detalhes">Ver Detalhes</span>
                    </div>
                  </div>

                  {/* Infos */}
                  <div className="card-info flex-1 bg-[#0c0c1d]">
                    <h3 className="card-titulo">{projeto.titulo}</h3>
                    
                    <p className="card-desc">{projeto.descricao}</p>
                    
                    <div className="card-tags">
                      {projeto.tags.map((tag, i) => (
                        <span key={i} className="tag-tech">{tag}</span>
                      ))}
                    </div>

                    <div className="card-actions mt-auto">
                      {projeto.linkDemo && (
                        <a href={projeto.linkDemo} target="_blank" rel="noopener noreferrer" className="btn-acao btn-live">
                          Live Demo
                        </a>
                      )}
                      
                      {/* Renderização Condicional do Botão CODE */}
                      {projeto.linkRepo && (
                        <a href={projeto.linkRepo} target="_blank" rel="noopener noreferrer" className="btn-acao btn-code">
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projetos;