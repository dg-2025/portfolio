"use client";

import React, { useEffect, useRef, useMemo } from "react";
import anime from "animejs";
import { FaLinkedin, FaGithub, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./style.css";

const Contato = () => {
  const sectionRef = useRef(null);

  // OTIMIZAÇÃO: Memoização dos contatos para evitar recriação do array e dos componentes React Icons a cada render.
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
    // OTIMIZAÇÃO: Referência local para garantir cleanup correto mesmo se ref mudar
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
    <footer id="contato" className="container-contato" ref={sectionRef}>
      <div className="conteudo-contato">
        
        {/* Header */}
        <div className="header-contato contato-item">
          <h2 className="titulo-contato">
            Vamos <span className="destaque-contato">Conversar?</span>
          </h2>
          <p className="subtitulo-contato">
            Estou disponível para novas oportunidades e projetos.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid-contato">
          {contatos.map((item, index) => (
            <a 
              key={index} 
              href={item.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="card-contato contato-item group"
              style={{ "--hover-color": item.cor }}
            >
              <div className="icon-circle">
                {item.icon}
              </div>
              <div className="info-contato">
                <span className="label-contato">{item.nome}</span>
                <span className="valor-contato">{item.valor}</span>
              </div>
            </a>
          ))}
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom contato-item">
          <div className="location-badge">
            <FaMapMarkerAlt className="mr-2" />
            <span>Diadema - SP</span>
          </div>
          <p className="copyright">
            © {new Date().getFullYear()} Daniel Gomes. Desenvolvido com Next.js & Tailwind.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default React.memo(Contato);