// ARQUIVO: src/efeitos/TransitionEffects.jsx
"use client";

import { useEffect } from 'react';
import anime from 'animejs';

const TransitionEffects = () => {
  useEffect(() => {
    // 1. ANIMAÇÃO DE ENTRADA DAS SEÇÕES
    const animateSectionEntrance = () => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Adiciona classe de entrada
            entry.target.classList.add('section-visible');
            
            // Efeito de onda de entrada
            const wave = document.createElement('div');
            wave.className = 'section-entrance-wave';
            wave.style.cssText = `
              position: absolute;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              background: radial-gradient(circle at center, rgba(112, 66, 248, 0.1), transparent 70%);
              opacity: 0;
              pointer-events: none;
              z-index: 1;
            `;
            
            entry.target.appendChild(wave);
            
            anime({
              targets: wave,
              opacity: [0, 0.3, 0],
              scale: [0.8, 1.2],
              duration: 1500,
              easing: 'easeOutCubic',
              complete: () => wave.remove()
            });
          }
        });
      }, { threshold: 0.1 });
      
      // Observa todas as seções com snap
      document.querySelectorAll('.secao-snap').forEach(section => {
        observer.observe(section);
      });
    };

    // 2. INDICADOR DE SEÇÃO ATIVA
    const setupActiveSectionIndicator = () => {
      const sections = document.querySelectorAll('.secao-snap');
      const indicator = document.createElement('div');
      indicator.className = 'active-section-indicator';
      
      indicator.style.cssText = `
        position: fixed;
        right: 20px;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        flex-direction: column;
        gap: 10px;
        z-index: 1000;
        pointer-events: none;
      `;
      
      // Cria pontos para cada seção
      sections.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'section-dot';
        dot.dataset.sectionIndex = index;
        
        dot.style.cssText = `
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
        `;
        
        indicator.appendChild(dot);
      });
      
      document.body.appendChild(indicator);
      
      // Atualiza indicador baseado no scroll
      const updateIndicator = () => {
        const scrollPos = window.scrollY + window.innerHeight / 2;
        
        sections.forEach((section, index) => {
          const rect = section.getBoundingClientRect();
          const sectionTop = rect.top + window.scrollY;
          const sectionBottom = sectionTop + rect.height;
          
          const dot = indicator.querySelector(`.section-dot[data-section-index="${index}"]`);
          
          if (scrollPos >= sectionTop && scrollPos <= sectionBottom) {
            // Seção ativa
            anime({
              targets: dot,
              background: 'rgba(112, 66, 248, 1)',
              scale: 1.2,
              borderColor: 'rgba(112, 66, 248, 0.5)',
              boxShadow: '0 0 10px rgba(112, 66, 248, 0.5)',
              duration: 300,
              easing: 'easeOutCubic'
            });
          } else {
            // Seção inativa
            anime({
              targets: dot,
              background: 'rgba(255, 255, 255, 0.2)',
              scale: 1,
              borderColor: 'rgba(255, 255, 255, 0.1)',
              boxShadow: 'none',
              duration: 300,
              easing: 'easeOutCubic'
            });
          }
        });
      };
      
      window.addEventListener('scroll', updateIndicator);
      updateIndicator(); // Inicializa
      
      return () => {
        window.removeEventListener('scroll', updateIndicator);
        indicator.remove();
      };
    };

    // Inicializa efeitos
    animateSectionEntrance();
    const cleanupIndicator = setupActiveSectionIndicator();

    return () => {
      if (cleanupIndicator) cleanupIndicator();
    };
  }, []);

  return null;
};

export default TransitionEffects;