// src/components/sections/Projetos/index.tsx

"use client";

import React, { useEffect, useRef, useState } from "react";
import anime from "animejs";
import styles from "./style.module.css";

// --- PROJETOS SAAS (Com Banco de Dados) ---
const PROJETOS_SAAS = [
  {
    titulo: "Zap CRUD · Atendimento com agentes de IA no WhatsApp",
    descricao: "Meu produto: plataforma SaaS para várias empresas ao mesmo tempo. Uma equipe de agentes de IA (Claude ou OpenAI) atende no WhatsApp 24 h, monta o pedido, calcula frete, agenda horário, faz orçamento e passa para um humano quando precisa, com travas para nunca inventar preço. Motor em Go com cerca de 38 ferramentas e bateria de testes com IA real; painel em Next.js com pedidos em tempo real, Modo TV, revenda com marca própria, API pública e webhooks. Em produção com pizzarias e indústrias B2B.",
    tags: ["Go", "Claude", "OpenAI", "Next.js", "Supabase", "WhatsApp", "Multi-tenant", "Fly.io"],
    linkDemo: "https://www.zapcrud.com.br",
    linkRepo: null,
    imagem: "/img-projetos/zap-crud.webp",
    destaque: true,
  },
  {
    titulo: "GV5 Insight · Sistema da agência com funcionário de IA",
    descricao: "O sistema inteiro da GV5 Assessoria, feito por mim: CRM e funil, metas com Modo TV, financeiro, tarefas em Kanban com fluxo entre áreas, social media com publicação automática na Meta, coleta de Meta Ads e Google Ads e painel do cliente com blog. Dentro dele trabalha um funcionário de IA (Claude) com conta própria, fila de tarefas, caderno de aprendizados e conector MCP. A imagem é o blog que ele escreve: 12 artigos em 14 minutos.",
    tags: ["Next.js 16", "React 19", "Supabase", "Claude", "MCP", "Electron", "Meta API", "PWA"],
    linkDemo: "https://gv5-insight.vercel.app/blog",
    linkRepo: null,
    imagem: "/img-projetos/gv5-insight-blog.webp",
    destaque: true,
  },
  {
    titulo: "Torda · Editor de código que comanda agentes de IA",
    descricao: "App de desktop que eu uso no dia a dia: a organização do VS Code (pastas, abas, terminal) com o Claude Code dentro, um navegador já logado nas minhas contas que o agente controla, e uma tela para criar vários agentes trabalhando em paralelo, cada um com a sua aba. Este portfólio foi atualizado por ele.",
    tags: ["Electron", "TypeScript", "Claude Code", "MCP", "Agentes"],
    linkDemo: null,
    linkRepo: null,
    imagem: "/img-projetos/torda.webp",
  },
  {
    titulo: "Leads com dados abertos + Google Maps",
    descricao: "Automação em Python que cruza a base de CNPJ da Receita Federal (28 GB, Brasil inteiro) com o Google Maps para montar listas de leads com o telefone atual, a nota e o link de pedido de cada empresa. A Receita tem CNPJ e sócios; o Maps tem o contato real. Juntos, viram lista pronta para o comercial.",
    tags: ["Python", "Dados abertos", "Google Maps", "Docker", "ETL"],
    linkDemo: null,
    linkRepo: null,
    imagem: "/img-projetos/leads.webp",
  },
  {
    titulo: "04 Sorteios - Plataforma de Rifas",
    descricao: "Plataforma completa de sorteios e rifas com gestão de campanhas, bilhetes gratuitos, prêmios instantâneos, competições de compras, integração com Mercado Pago via PIX, painel administrativo robusto, autenticação em duas etapas, sistema de ganhadores e distribuição de bilhetes promocionais.",
    tags: ["Next.js", "TypeScript", "Supabase", "Mercado Pago", "PIX", "JWT", "Turnstile", "SWR", "Zod"],
    linkDemo: "https://04sorteio.com.br",
    linkRepo: null,
    imagem: "/img-projetos/04-sorteios.png",
  },
  {
    titulo: "Burger Lab - Flash Food",
    descricao: "Sistema completo de hamburgueria com PWA, cardápio digital, personalização de lanches, carrinho de compras, checkout com cálculo de frete, painel administrativo com dashboard, gestão de pedidos em tempo real, PDV, integração com WhatsApp para automação de pedidos e fila de impressão automática.",
    tags: ["Next.js", "Supabase", "PWA", "WhatsApp API", "Realtime"],
    linkDemo: "https://bg-lab.vercel.app",
    linkRepo: null,
    imagem: "/img-projetos/burger-lab.png",
    destaque: true,
  },
  {
    titulo: "DG-Drop Streetwear",
    descricao: "Loja de streetwear e moda urbana com PWA, catálogo completo de produtos com variações de tamanho e estoque, carrinho de compras, sistema de favoritos, checkout com autenticação, painel administrativo completo com gerenciamento de produtos, pedidos, clientes, destaques, vídeo hero e configurações personalizáveis.",
    tags: ["Next.js", "Supabase", "E-commerce", "PWA", "Dashboard"],
    linkDemo: "https://dg-drop.vercel.app",
    linkRepo: null,
    imagem: "/img-projetos/dg-drop.png",
    destaque: true,
  },
  {
    titulo: "Senai Notes - Fullstack SaaS",
    descricao: "Sistema completo de anotações com autenticação JWT, upload de imagens para Amazon S3, documentação Swagger, Light/Dark Mode e arquitetura 100% desacoplada. Deploy Front-end na Vercel, Back-end no Render, banco de dados AWS RDS e armazenamento S3.",
    tags: ["React", "Java", "Spring Boot", "PostgreSQL", "AWS"],
    linkDemo: "https://senai-notes-xi.vercel.app",
    linkRepo: "https://github.com/dg-2025/Senai-Notes",
    imagem: "/img-projetos/senai-notes.png",
    destaque: true,
  },
  {
    titulo: "Corrente do Agasalho - Sistema de Gestão Social",
    descricao: "Sistema desktop robusto para gestão de doações, estoque e vulnerabilidade social. Desenvolvido em VB.NET com WPF, integração com APIs de Clima (Weather API) e CEP (ViaCEP), banco de dados em nuvem AWS RDS (PostgreSQL) e sistema de gamificação social com pontuação para doadores.",
    tags: ["VB.NET", "WPF", "PostgreSQL", "AWS RDS", "Desktop"],
    linkDemo: null,
    linkRepo: "https://github.com/dg-2025/Corrente-Agasalho",
    imagem: "/img-projetos/corrente-do-agasalho.png",
  },
];

// --- PROJETOS LANDING PAGE (Institucionais) ---
const PROJETOS_LANDING = [
  {
    titulo: "Gerador CV ATS",
    descricao: "Gerador de currículos otimizados para algoritmos ATS com integração com IA (Groq), templates personalizáveis, PWA offline e exportação em PDF. Interface brutalista com efeitos visuais imersivos.",
    tags: ["Next.js", "TypeScript", "IA", "PWA"],
    linkDemo: "https://ats-penetration.vercel.app",
    linkRepo: "https://github.com/dg-2025/gerador-cv-ats",
    imagem: "/img-projetos/gerador-cv-ats.png",
    destaque: true,
  },
  {
    titulo: "Portfólio Nicoly Cardoso",
    descricao: "Portfólio profissional de Nicoly Cardoso, estudante de Análise e Desenvolvimento de Sistemas com foco em Análise de Dados. Apresenta projetos em Python, SQL, Power BI e ETL, com animações interativas e design moderno.",
    tags: ["Next.js", "Framer Motion", "UI/UX", "Análise de Dados"],
    linkDemo: "https://portfolio-nicoly.vercel.app",
    linkRepo: null,
    imagem: "/img-projetos/portfolio-nicoly.png",
    destaque: true,
  },
  {
    titulo: "Portfólio Daniel Gomes",
    descricao: "Portfólio profissional de Daniel Gomes, Desenvolvedor Full Stack com foco em Java (Spring Boot), React, Next.js e AWS. Apresenta projetos em destaque, seção de tecnologias com animações interativas, efeitos visuais imersivos e scroll snap.",
    tags: ["Next.js", "Three.js", "Anime.js", "Spring Boot", "AWS"],
    linkDemo: "https://daniel-gomes.vercel.app",
    linkRepo: "https://github.com/dg-2025/portfolio",
    imagem: "/img-projetos/portfolio-dg.png",
    destaque: true,
  },
  {
    titulo: "Sistemas Acoplados e Multiprocessamento",
    descricao: "Apresentação interativa sobre arquiteturas de sistemas acoplados (forte e fraco), multiprocessamento SMP e AMP, com modelos 3D interativos (Snapdragon, Transmeta Crusoe, Server Rack), efeitos visuais com Three.js e navegação por slides otimizada.",
    tags: ["Next.js", "Three.js", "React Three Fiber", "Framer Motion"],
    linkDemo: "https://sistemas-acoplados.vercel.app",
    linkRepo: "https://github.com/dg-2025/sistemas-acoplados",
    imagem: "/img-projetos/sistemas-acoplados.png",
    destaque: true,
  },
  {
    titulo: "Matos Ar Condicionado",
    descricao: "Landing page institucional para empresa de climatização premium, com foco em serviços de instalação e manutenção de ar-condicionado. Apresenta seções de serviços, portfólio, certificações técnicas (SENAI, NR 10, NR 35), formulário de contato e integração com WhatsApp para orçamentos.",
    tags: ["Next.js", "Anime.js", "Landing Page", "CSS Modules"],
    linkDemo: "https://matos-ar-condicionado.vercel.app",
    linkRepo: null,
    imagem: "/img-projetos/matos-ar-condicionado.png",
    destaque: true,
  },
  {
    titulo: "Mecânico Baldez",
    descricao: "Landing page institucional para oficina mecânica especializada em diagnóstico avançado, motor, suspensão e freios. Apresenta seções sobre o mecânico Antony, serviços com animações, galeria de trabalhos, marcas parceiras em carrossel infinito e integração com WhatsApp para orçamentos.",
    tags: ["Next.js", "Anime.js", "Landing Page", "React Icons"],
    linkDemo: "https://mecanico-baldez.vercel.app",
    linkRepo: null,
    imagem: "/img-projetos/mecanico-baldez.png",
    destaque: true,
  },
  {
    titulo: "Hespérides Industrial",
    descricao: "Site institucional para empresa especializada em curvamento e calandragem de perfis metálicos desde 1970. Apresenta histórico da empresa, serviços especializados, portfólio industrial, integração com YouTube, materiais nobres, pilares corporativos e formulário de contato com mapa e WhatsApp.",
    tags: ["Next.js", "Anime.js", "YouTube API", "Landing Page"],
    linkDemo: "https://hesperides-three.vercel.app",
    linkRepo: null,
    imagem: "/img-projetos/hesperides.png",
    destaque: true,
  },
];

// Componente de renderização de cards
const CardProjeto = ({ 
  projeto, 
  isExpanded, 
  onToggle 
}: { 
  projeto: typeof PROJETOS_SAAS[0];
  isExpanded: boolean;
  onToggle: () => void;
}) => {
  const isImage = projeto.imagem.includes('/') || projeto.imagem.includes('.');
  const classeCardCompleta = `${styles.cardEletrico} card-eletrico ${projeto.destaque ? styles.cardDestaque : ""} ${isExpanded ? styles.cardExpandido : ""}`;

  return (
    <div className={`${styles.projetoCardWrapper} projeto-card-wrapper ${isExpanded ? styles.wrapperExpandido : ""}`}>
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
            <div className={styles.overlayImagem} onClick={onToggle}>
              <span className={styles.verDetalhes}>
                {isExpanded ? 'Ver menos' : 'Ver mais'}
              </span>
            </div>
          </div>

          <div className={styles.cardInfo}>
            <h3 className={styles.cardTitulo}>
              {projeto.titulo} {projeto.destaque && <span className={styles.badgeDestaque}>★</span>}
            </h3>
            
            {/* Descrição com expansão */}
            <div className={`${styles.descContainer} ${isExpanded ? styles.descExpandida : ''}`}>
              <p className={styles.cardDesc}>{projeto.descricao}</p>
            </div>
            
            <div className={styles.cardTags}>
              {projeto.tags.map((tag, i) => (
                <span key={i} className={styles.tagTech}>{tag}</span>
              ))}
            </div>

            <div className={styles.cardActions}>
              {projeto.linkDemo && (
                <a href={projeto.linkDemo} target="_blank" rel="noopener noreferrer" className={`${styles.btnAcao} ${styles.btnLive}`}>
                  Ver no ar
                </a>
              )}
              {projeto.linkRepo && (
                <a href={projeto.linkRepo} target="_blank" rel="noopener noreferrer" className={`${styles.btnAcao} ${styles.btnCode}`}>
                  Código
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Projetos = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedIndex, setExpandedIndex] = useState<{ category: string; index: number } | null>(null);

  const handleToggle = (category: string, index: number) => {
    if (expandedIndex?.category === category && expandedIndex?.index === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex({ category, index });
    }
  };

  useEffect(() => {
    const el = sectionRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: ".projeto-card-wrapper:not(.wrapperExpandido)",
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
          <p className={styles.subtituloProj}>Do produto com agentes de IA ao site que traz cliente</p>
        </div>

        {/* --- SEÇÃO SAAS --- */}
        <div className={styles.categoriaWrapper}>
          <div className={styles.categoriaHeader}>
            <span className={styles.categoriaIcon}>⚡</span>
            <h3 className={styles.categoriaTitulo}>Produtos, sistemas e agentes de IA</h3>
            <span className={styles.categoriaBadge}>com banco de dados</span>
          </div>
          <div className={styles.scrollContainer}>
            <div className={styles.gridProjetos}>
              {PROJETOS_SAAS.map((projeto, index) => {
                const isExpanded = expandedIndex?.category === 'saas' && expandedIndex?.index === index;
                return (
                  <CardProjeto
                    key={`saas-${index}`}
                    projeto={projeto}
                    isExpanded={isExpanded}
                    onToggle={() => handleToggle('saas', index)}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* --- SEÇÃO LANDING PAGES --- */}
        <div className={styles.categoriaWrapper}>
          <div className={styles.categoriaHeader}>
            <span className={styles.categoriaIcon}>🚀</span>
            <h3 className={styles.categoriaTitulo}>Landing Pages & Institucionais</h3>
            <span className={styles.categoriaBadge}>alta conversão</span>
          </div>
          <div className={styles.scrollContainer}>
            <div className={styles.gridProjetos}>
              {PROJETOS_LANDING.map((projeto, index) => {
                const isExpanded = expandedIndex?.category === 'landing' && expandedIndex?.index === index;
                return (
                  <CardProjeto
                    key={`landing-${index}`}
                    projeto={projeto}
                    isExpanded={isExpanded}
                    onToggle={() => handleToggle('landing', index)}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(Projetos);