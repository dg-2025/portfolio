"use client";

import React, { useEffect, useRef } from "react";
import anime from "animejs";

// Removi o SiCss3, SiHtml5, SiMysql e SiNodedotjs que eram "fantasmas" e não estavam na estante
import { 
  SiReact, SiNextdotjs, SiJavascript, SiTypescript, SiTailwindcss,
  SiSpring, SiPostgresql, 
  SiDocker, SiGit, SiGithub, SiLinux,
  SiDotnet, SiGooglecloud, SiVercel, SiFigma, SiBlender, SiPostman
} from "react-icons/si";

import { FaJava, FaAws, FaFileExcel, FaChartBar, FaWindows } from "react-icons/fa";

import styles from "./style.module.css";
import TechEffects from '@/components/effects/TechEffects';

const PRATELEIRAS = [
  {
    nome: "Front-End & Design",
    icons: [
      { Component: SiReact, name: "React", color: "#61DAFB" },
      { Component: SiNextdotjs, name: "Next.js", color: "#FFFFFF" },
      { Component: SiTypescript, name: "TypeScript", color: "#3178C6" },
      { Component: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
      { Component: SiFigma, name: "Figma", color: "#F24E1E" },
      { Component: SiBlender, name: "Blender", color: "#E87D0D" },
      { Component: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
    ]
  },
  {
    nome: "Back-End & Data",
    icons: [
      { Component: FaJava, name: "Java", color: "#ED8B00" },
      { Component: SiSpring, name: "Spring Boot", color: "#6DB33F" },
      { Component: SiDotnet, name: ".NET", color: "#512BD4" },
      { Component: SiPostgresql, name: "PostgreSQL", color: "#4169E1" },
      { Component: FaFileExcel, name: "Excel", color: "#217346" },
      { Component: FaChartBar, name: "Power BI", color: "#F2C811" },
      { Component: FaWindows, name: "VBA", color: "#005A9E" },
    ]
  },
  {
    nome: "Cloud & DevOps",
    icons: [
      { Component: FaAws, name: "AWS", color: "#FF9900" },
      { Component: SiGooglecloud, name: "Google Cloud", color: "#4285F4" },
      { Component: SiDocker, name: "Docker", color: "#2496ED" },
      { Component: SiVercel, name: "Vercel", color: "#FFFFFF" },
      { Component: SiPostman, name: "Postman", color: "#FF6C37" },
      { Component: SiGit, name: "Git", color: "#F05032" },
      { Component: SiLinux, name: "Linux", color: "#FCC624" },
    ]
  }
];

const Tecnologias = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            
            anime({
              targets: ".shelf-line",
              width: ["0%", "100%"],
              opacity: [0, 1],
              duration: 1500,
              easing: "easeInOutExpo",
              delay: anime.stagger(200)
            });

            anime({
              targets: ".tech-icon-wrapper",
              translateY: [-50, 0],
              opacity: [0, 1],
              duration: 800,
              delay: anime.stagger(50, { start: 500 }),
              easing: "easeOutBounce",
              complete: () => {
                const icons = document.querySelectorAll(".tech-icon-wrapper");
                icons.forEach((icon, i) => {
                  setTimeout(() => {
                    icon.classList.add(styles.activeEffect);
                  }, i * 100); 
                });
              }
            });

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (el) {
      observer.observe(el);
    }

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  return (
    <section id="tecnologias" className={`${styles.containerTech} secao-snap`} ref={sectionRef}>
      <TechEffects />
      <div className={styles.conteudoTech}>
        
        <h2 className={styles.tituloTech}>
          Minha <span className={styles.destaqueTech}>Stack</span>
        </h2>

        <div className={styles.estanteContainer}>
          {PRATELEIRAS.map((shelf, index) => (
            <div key={index} className={styles.shelfGroup}>
              <h3 className={styles.shelfLabel}>{shelf.nome}</h3>
              
              <div className={`${styles.iconsRow} icons-row`}>
                {shelf.icons.map((tech, idx) => (
                  <div 
                    key={idx} 
                    className={`${styles.techIconWrapper} tech-icon-wrapper group`}
                    style={{ "--tech-color": tech.color } as React.CSSProperties}
                  >
                    <div className={styles.iconBox}>
                        <tech.Component size={50} className={styles.techSvg} />
                    </div>
                    
                    <span className={styles.techTooltip}>{tech.name}</span>
                    
                    <div className={styles.iconReflection}>
                        <tech.Component size={50} className={styles.techSvgBlur} />
                    </div>
                  </div>
                ))}
              </div>

              <div className={`${styles.shelfLine} shelf-line`}></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default React.memo(Tecnologias);