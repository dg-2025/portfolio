"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image"; // Manteremos preparado para imagens
import anime from "animejs";
import "./style.css";

const Projetos = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animação de entrada dos cards (efeito cascata)
            anime({
              targets: ".projeto-card",
              translateY: [50, 0],
              opacity: [0, 1],
              duration: 800,
              delay: anime.stagger(150), // Um card aparece depois do outro
              easing: "easeOutQuad",
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  // Dados extraídos do seu PDF
  const listaProjetos = [
    {
      titulo: "Senai Notes (SaaS)",
      descricao: "Plataforma completa de gestão hospedada na AWS. API Java Spring Boot segura (JWT) e Front-end React.",
      tags: ["Java", "Spring Boot", "AWS RDS", "React"],
      linkDemo: "https://senai-notes-xi.vercel.app/login",
      linkRepo: "https://github.com/dq-2025", // Ajustado para o perfil geral pois o PDF cita repositórios separados
      imagem: "gradient-1", // Placeholder de estilo
    },
    {
      titulo: "Koki Surf",
      descricao: "E-commerce moderno e responsivo desenvolvido com Next.js, focado em performance e experiência do usuário.",
      tags: ["Next.js", "React", "Tailwind", "Vercel"],
      linkDemo: "https://koki-surf.vercel.app/",
      linkRepo: "https://github.com/dq-2025",
      imagem: "gradient-2",
    },
    {
      titulo: "Senai GPT (IA)",
      descricao: "Chatbot inteligente integrado à API da OpenAI. Manipulação de tokens em tempo real e requisições assíncronas.",
      tags: ["React", "OpenAI API", "Axios", "CSS Modules"],
      linkDemo: null, // Apenas código disponível segundo o PDF
      linkRepo: "https://github.com/dq-2025/senai-gpt-web-react",
      imagem: "gradient-3",
    },
    {
      titulo: "OmniIA Portal",
      descricao: "Landing Page institucional focada em UX/UI, apresentando soluções de inteligência artificial com design limpo.",
      tags: ["React", "Vite", "UX/UI", "Responsivo"],
      linkDemo: "https://omniiasite.vercel.app",
      linkRepo: "https://github.com/dq-2025",
      imagem: "gradient-1",
    },
  ];

  return (
    <section id="projetos" className="container-projetos secao-snap" ref={sectionRef}>
      <div className="conteudo-projetos">
        
        {/* Título da Seção */}
        <div className="header-projetos">
          <h2 className="titulo-secao-proj">
            Meus <span className="texto-gradiente-proj">Projetos</span>
          </h2>
          <p className="subtitulo-proj">
            Da concepção ao deploy na nuvem
          </p>
        </div>

        {/* Grid de Cards */}
        <div className="grid-projetos">
          {listaProjetos.map((projeto, index) => (
            <div key={index} className="projeto-card group">
              
              {/* Área da Imagem (Placeholder visual por enquanto) */}
              <div className={`card-imagem ${projeto.imagem}`}>
                {/* Aqui futuramente você colocará <Image /> das telas reais */}
                <div className="overlay-imagem">
                    <span className="ver-detalhes">Ver Projeto</span>
                </div>
              </div>

              {/* Conteúdo do Card */}
              <div className="card-info">
                <h3 className="card-titulo">{projeto.titulo}</h3>
                <p className="card-desc">{projeto.descricao}</p>
                
                {/* Tags de Tecnologia */}
                <div className="card-tags">
                  {projeto.tags.map((tag, i) => (
                    <span key={i} className="tag-tech">{tag}</span>
                  ))}
                </div>

                {/* Botões de Ação */}
                <div className="card-actions">
                  {projeto.linkDemo && (
                    <a href={projeto.linkDemo} target="_blank" rel="noopener noreferrer" className="btn-acao btn-live">
                      Live Demo
                    </a>
                  )}
                  <a href={projeto.linkRepo} target="_blank" rel="noopener noreferrer" className="btn-acao btn-code">
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projetos;