"use client";

import React, { useEffect, useRef } from "react";
import anime from "animejs";
// Importando ícones da biblioteca react-icons
import { 
  SiReact, SiNextdotjs, SiJavascript, SiTypescript, SiHtml5, SiCss3, SiTailwindcss,
  SiSpring, SiPostgresql, SiMysql, SiNodedotjs, 
  SiAmazonaws, SiDocker, SiGit, SiGithub, SiLinux 
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import "./style.css";

const Tecnologias = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            
            // 1. Anima a linha (Prateleira)
            anime({
              targets: ".shelf-line",
              width: ["0%", "100%"],
              opacity: [0, 1],
              duration: 1500,
              easing: "easeInOutExpo",
              delay: anime.stagger(200)
            });

            // 2. Anima a entrada dos ícones (Descendo para a posição)
            anime({
              targets: ".tech-icon-wrapper",
              translateY: [-50, 0],
              opacity: [0, 1],
              duration: 800,
              delay: anime.stagger(50, { start: 500 }),
              easing: "easeOutBounce",
              complete: () => {
                // 3. APÓS ENTRAR: Ativa o efeito "Glow" um por um
                const icons = document.querySelectorAll(".tech-icon-wrapper");
                icons.forEach((icon, i) => {
                  setTimeout(() => {
                    icon.classList.add("active-effect");
                  }, i * 100); // 100ms de intervalo entre cada um acendendo
                });
              }
            });

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const prateleiras = [
    {
      nome: "Front-End",
      icons: [
        { Component: SiReact, name: "React", color: "#61DAFB" },
        { Component: SiNextdotjs, name: "Next.js", color: "#FFFFFF" },
        { Component: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
        { Component: SiTypescript, name: "TypeScript", color: "#3178C6" },
        { Component: SiHtml5, name: "HTML5", color: "#E34F26" },
        { Component: SiCss3, name: "CSS3", color: "#1572B6" },
        { Component: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
      ]
    },
    {
      nome: "Back-End & Banco",
      icons: [
        { Component: FaJava, name: "Java", color: "#ED8B00" },
        { Component: SiSpring, name: "Spring Boot", color: "#6DB33F" },
        { Component: SiPostgresql, name: "PostgreSQL", color: "#4169E1" },
        { Component: SiMysql, name: "MySQL", color: "#4479A1" },
        { Component: SiNodedotjs, name: "Node.js", color: "#339933" },
      ]
    },
    {
      nome: "DevOps & Cloud",
      icons: [
        { Component: SiAmazonaws, name: "AWS", color: "#FF9900" },
        { Component: SiDocker, name: "Docker", color: "#2496ED" },
        { Component: SiGit, name: "Git", color: "#F05032" },
        { Component: SiGithub, name: "GitHub", color: "#FFFFFF" },
        { Component: SiLinux, name: "Linux", color: "#FCC624" },
      ]
    }
  ];

  return (
    <section id="tecnologias" className="container-tech secao-snap" ref={sectionRef}>
      <div className="conteudo-tech">
        
        <h2 className="titulo-tech">
          Minha <span className="destaque-tech">Stack</span>
        </h2>

        <div className="estante-container">
          {prateleiras.map((shelf, index) => (
            <div key={index} className="shelf-group">
              <h3 className="shelf-label">{shelf.nome}</h3>
              
              <div className="icons-row">
                {shelf.icons.map((tech, idx) => (
                  <div 
                    key={idx} 
                    className="tech-icon-wrapper group"
                    style={{ "--tech-color": tech.color }}
                  >
                    <div className="icon-box">
                        <tech.Component size={50} className="tech-svg" />
                    </div>
                    
                    {/* Tooltip agora aparecerá fixo ou no hover? 
                        Vou deixar no hover para não poluir, mas o brilho fica fixo */}
                    <span className="tech-tooltip">{tech.name}</span>
                    
                    <div className="icon-reflection">
                        <tech.Component size={50} className="tech-svg-blur" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="shelf-line"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Tecnologias;