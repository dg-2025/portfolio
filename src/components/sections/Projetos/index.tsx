"use client";

import React, { useEffect, useRef } from "react";
import anime from "animejs";
import styles from "./style.module.css";

const LISTA_PROJETOS = [
  {
    titulo: "Corrente do Agasalho",
    descricao: "Sistema Desktop ERP para gestão social. Gamificação, controle de estoque na AWS (RDS) e integração com APIs de Clima.",
    tags: ["VB.NET", "WPF", "AWS RDS", "PostgreSQL"],
    linkDemo: null,
    linkRepo: "https://github.com/dg-2025/Corrente-Agasalho",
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
    linkRepo: null,
    imagem: "/imagens/dg-drop-store.png",
  },
  {
    titulo: "Hespérides Indústria",
    descricao: "Portal institucional para empresa de caldeiraria. Foco em credibilidade, apresentação de catálogo e história da marca.",
    tags: ["React", "UI Design", "Vercel", "Institucional"],
    linkDemo: "https://hesperides-three.vercel.app/",
    linkRepo: null,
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

const Projetos = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;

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

    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  return (
    <section id="projetos" className={`${styles.containerProjetos} secao-snap`} ref={sectionRef}>

      <svg className={styles.filtroSvgEscondido} aria-hidden="true">
        <defs>
          <filter id="distorcao-eletrica" colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="3" result="ruido1" seed="1" />
            <feOffset in="ruido1" dx="0" dy="0" result="ruidoDeslocado1">
              <animate attributeName="dy" values="700; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="3" result="ruido2" seed="1" />
            <feOffset in="ruido2" dx="0" dy="0" result="ruidoDeslocado2">
              <animate attributeName="dy" values="0; -700" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feComposite in="ruidoDeslocado1" in2="ruidoDeslocado2" result="parte1" />
            <feBlend in="parte1" mode="color-dodge" result="ruidoCombinado" />
            <feDisplacementMap in="SourceGraphic" in2="ruidoCombinado" scale="15" xChannelSelector="R" yChannelSelector="B" />
          </filter>
        </defs>
      </svg>
      <div className={styles.conteudoProjetos}>
        <div className={styles.headerProjetos}>
          <h2 className={styles.tituloSecaoProj}>
            Meus <span className={styles.textoGradienteProj}>Projetos</span>
          </h2>
          <p className={styles.subtituloProj}>De sistemas desktop complexos a web apps modernos</p>
        </div>

        <div className={styles.gridProjetos}>
          {LISTA_PROJETOS.map((projeto, index) => {
            const isImage = projeto.imagem.includes('/') || projeto.imagem.includes('.');

            return (
              <div key={index} className={`${styles.projetoCardWrapper} projeto-card-wrapper`}>
                <div className={`${styles.cardEletrico} card-eletrico`}>

                  <div className={styles.camadasInternas}>
                    <div className={styles.bordaPrincipal}></div>
                    <div className={styles.bordaBase}></div>
                    <div className={styles.glowExterno}></div>
                  </div>

                  <div className={styles.conteudoCard}>
                    <div
                      className={`${styles.cardImagem} ${!isImage ? projeto.imagem : ''}`}
                      style={isImage ? {
                        backgroundImage: `url(${projeto.imagem})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      } : {}}
                    >
                      <div className={styles.overlayImagem}>
                        <span className={styles.verDetalhes}>Ver Detalhes</span>
                      </div>
                    </div>

                    <div className={styles.cardInfo}>
                      <h3 className={styles.cardTitulo}>{projeto.titulo}</h3>
                      <p className={styles.cardDesc}>{projeto.descricao}</p>
                      <div className={styles.cardTags}>
                        {projeto.tags.map((tag, i) => (
                          <span key={i} className={styles.tagTech}>{tag}</span>
                        ))}
                      </div>

                      <div className={styles.cardActions}>
                        {projeto.linkDemo && (
                          <a href={projeto.linkDemo} target="_blank" rel="noopener noreferrer" className={`${styles.btnAcao} ${styles.btnLive}`}>
                            Live Demo
                          </a>
                        )}

                        {projeto.linkRepo && (
                          <a href={projeto.linkRepo} target="_blank" rel="noopener noreferrer" className={`${styles.btnAcao} ${styles.btnCode}`}>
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

export default React.memo(Projetos);