"use client";

import React, { useEffect, useRef } from "react";
import anime from "animejs";
import styles from "./style.module.css";

const LISTA_PROJETOS = [
  // --- PROJETOS EM DESTAQUE (No topo da lista) ---
  {
    titulo: "DG Drop Store",
    descricao: "E-commerce de alta performance. Otimizado para conversão, com design fluido, carrinho dinâmico e SEO avançado.",
    tags: ["Next.js 14", "Tailwind", "Vercel", "Stripe"],
    linkDemo: "https://dg-drop.vercel.app/",
    linkRepo: "https://github.com/dg-2025/Dg-Drop",
    imagem: "/imagens/dg-drop-store.png",
    destaque: true,
  },
  {
    titulo: "Hespérides Indústria",
    descricao: "Portal institucional para empresa de caldeiraria. Foco em credibilidade, apresentação de catálogo e história da marca.",
    tags: ["React", "UI Design", "Vercel", "Institucional"],
    linkDemo: "https://hesperides-three.vercel.app/",
    linkRepo: "https://github.com/dg-2025/Hesperides",
    imagem: "/imagens/hesperides.png",
    destaque: true,
  },
  {
    titulo: "ATS Penetration",
    descricao: "Ferramenta ou landing page voltada para segurança da informação, testes de intrusão e automação de PWAs.",
    tags: ["PWA", "Next.js", "Security", "Tailwind"],
    linkDemo: "https://ats-penetration.vercel.app",
    linkRepo: "https://github.com/dg-2025/gerador-cv-ats",
    imagem: "/imagens/ats-penetration.png",
    destaque: true,
  },
  {
    titulo: "Mecânico Baldez",
    descricao: "Aplicação voltada para prestação de serviços automotivos, facilitando agendamentos e exibição de serviços de oficina.",
    tags: ["React", "Next.js", "Tailwind CSS", "Vercel"],
    linkDemo: "https://mecanico-baldez.vercel.app",
    linkRepo: "https://github.com/dg-2025/mecanico_baldez",
    imagem: "/imagens/mecanico-baldez.png",
    destaque: true,
  },
  {
    titulo: "Sistemas Acoplados",
    descricao: "Desenvolvimento e simulação de arquiteturas de sistemas acoplados e fluxos dinâmicos de dados em produção.",
    tags: ["JavaScript", "Next.js", "Frontend", "Software Architecture"],
    linkDemo: "https://sistemas-acoplados.vercel.app",
    linkRepo: "https://github.com/dg-2025/sistemas-acoplados",
    imagem: "/imagens/sistemas-acoplados.png",
    destaque: true,
  },
  // --- DEMAIS PROJETOS ---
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
    linkRepo: "https://github.com/dg-2025/Senai-Notes",
    imagem: "/imagens/senai-notes.png",
  },
  {
    titulo: "OmniIA Portal",
    descricao: "Landing Page futurista com foco em alta conversão. Design System exclusivo criado no Figma e animações interativas.",
    tags: ["React", "Vite", "Figma", "UI/UX"],
    linkDemo: "https://omniiasite.vercel.app",
    linkRepo: "https://github.com/dg-2025/OmniIA",
    imagem: "/imagens/omniia-portal.png",
  },
  {
    titulo: "Kernel Estrutura e Escalonamento",
    descricao: "Estudo prático focado em sistemas operacionais, simulando gerenciamento, estruturas de processos e algoritmos de escalonamento.",
    tags: ["Next.js", "Sistemas Operacionais", "Kernel", "Escalonamento"],
    linkDemo: "https://kernel-estrutura-processos-e-escalo.vercel.app",
    linkRepo: "https://github.com/dg-2025/Kernel-Estrutura-Processos-e-Escalonamento",
    imagem: "/imagens/kernel-estrutura.png",
  },
  {
    titulo: "Portfolio DG",
    descricao: "Seu próprio portfólio profissional para centralizar e expor seus principais projetos de software e habilidades.",
    tags: ["Next.js", "Anime.js", "CSS Modules", "TypeScript"],
    linkDemo: "https://portfolio-dg-rosy.vercel.app",
    linkRepo: "https://github.com/dg-2025/portfolio",
    imagem: "/imagens/portfolio-dg.png",
  },
  {
    titulo: "Flash Food",
    descricao: "Interface dinâmica para sistemas de delivery express, padronizado com foco em tempo de resposta e experiência de usuário limpa.",
    tags: ["React", "Delivery UI", "Tailwind", "Vercel"],
    linkDemo: "https://flash-food.vercel.app",
    linkRepo: "https://github.com/dg-2025/flash-food-app",
    imagem: "/imagens/flash-food.png",
  }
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
            // Injeta a classe de destaque caso a flag esteja true
            const classeCardCompleta = `${styles.cardEletrico} card-eletrico ${projeto.destaque ? styles.cardDestaque : ""}`;

            return (
              <div key={index} className={`${styles.projetoCardWrapper} projeto-card-wrapper`}>
                <div className={classeCardCompleta}>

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
                      <h3 className={styles.cardTitulo}>
                        {projeto.titulo} {projeto.destaque && <span className={styles.badgeDestaque}>★</span>}
                      </h3>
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