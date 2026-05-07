"use client";

import React, { useEffect, useRef, useMemo } from "react";
import anime from "animejs";
import { FaLinkedin, FaGithub, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import styles from "./style.module.css";

const Contato = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const contatos = useMemo(() => [
    {
      nome: "LinkedIn",
      valor: "linkedin.com/in/daniel-gomes-fullstack",
      link: "https://linkedin.com/in/daniel-gomes-fullstack",
      icon: <FaLinkedin size={24} />,
      cor: "#0077b5"
    },
    {
      nome: "GitHub",
      valor: "github.com/dg-2025",
      link: "https://github.com/dg-2025",
      icon: <FaGithub size={24} />,
      cor: "#ffffff"
    },
    {
      nome: "WhatsApp",
      valor: "(11) 99227-0266",
      link: "https://wa.me/5511992270266",
      icon: <FaWhatsapp size={24} />,
      cor: "#25D366"
    },
    {
      nome: "Email",
      valor: "danielgomes5039@gmail.com",
      link: "mailto:danielgomes5039@gmail.com",
      icon: <MdEmail size={24} />,
      cor: "#ea4335"
    }
  ], []);

  useEffect(() => {
    const el = sectionRef.current;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: ".contato-item",
              translateY: [20, 0],
              opacity: [0, 1],
              duration: 800,
              delay: anime.stagger(100),
              easing: "easeOutQuad",
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (el) {
      observer.observe(el);
    }

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  return (
    <footer id="contato" className={`${styles.containerContato} secao-snap`} ref={sectionRef}>
      <div className={styles.conteudoContato}>
        
        <div className={`${styles.headerContato} contato-item`}>
          <h2 className={styles.tituloContato}>
            Vamos <span className={styles.destaqueContato}>Conversar?</span>
          </h2>
          <p className={styles.subtituloContato}>
            Estou disponível para novas oportunidades e projetos.
          </p>
        </div>

        <div className={styles.gridContato}>
          {contatos.map((item, index) => (
            <a 
              key={index} 
              href={item.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`${styles.cardContato} contato-item group`}
              style={{ "--hover-color": item.cor } as React.CSSProperties}
            >
              <div className={styles.iconCircle}>
                {item.icon}
              </div>
              <div className={styles.infoContato}>
                <span className={styles.labelContato}>{item.nome}</span>
                <span className={styles.valorContato}>{item.valor}</span>
              </div>
            </a>
          ))}
        </div>

        <div className={`${styles.footerBottom} contato-item`}>
          <div className={styles.locationBadge}>
            <FaMapMarkerAlt className="mr-2" style={{ marginRight: '0.5rem' }} />
            <span>Diadema - SP</span>
          </div>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Daniel Gomes. Desenvolvido com Next.js & CSS Modules.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default React.memo(Contato);