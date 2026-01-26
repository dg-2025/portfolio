"use client";

import { useEffect } from 'react';
import anime from 'animejs';

const TechEffects = () => {
  useEffect(() => {
    let resizeTimeout;

    const createConnections = () => {
      const iconWrappers = document.querySelectorAll('.tech-icon-wrapper');
      
      // Validação de segurança
      if (!iconWrappers.length) return;

      const container = document.querySelector('.icons-row');
      if (!container || iconWrappers.length < 2) return;
      
      // Cleanup de conexões antigas antes de criar novas
      document.querySelectorAll('.tech-connection').forEach(el => el.remove());
      
      const fragment = document.createDocumentFragment();

      // Cálculo e criação das linhas
      for (let i = 0; i < iconWrappers.length - 1; i++) {
        const icon1 = iconWrappers[i];
        const icon2 = iconWrappers[i + 1];
        
        const rect1 = icon1.getBoundingClientRect();
        const rect2 = icon2.getBoundingClientRect();
        
        // Verifica se estão na mesma linha visual para conectar
        if (Math.abs(rect1.top - rect2.top) > 50) continue; 

        const x1 = rect1.left + rect1.width / 2;
        const y1 = rect1.top + rect1.height / 2;
        const x2 = rect2.left + rect2.width / 2;
        const y2 = rect2.top + rect2.height / 2;
        
        const connection = document.createElement('div');
        connection.className = 'tech-connection';
        
        const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
        const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
        
        connection.style.cssText = `
          position: fixed;
          left: ${x1}px;
          top: ${y1}px;
          width: ${length}px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(112, 66, 248, 0.3), transparent);
          transform: rotate(${angle}deg);
          transform-origin: 0 0;
          pointer-events: none;
          z-index: 5;
          opacity: 0;
        `;
        
        const energy = document.createElement('div');
        energy.className = 'energy-particle';
        energy.style.cssText = `
          position: absolute;
          left: 0;
          top: -1px;
          width: 10px;
          height: 3px;
          background: linear-gradient(90deg, #00d2ff, transparent);
          border-radius: 2px;
          filter: blur(1px);
        `;
        
        connection.appendChild(energy);
        fragment.appendChild(connection);
      }
      
      document.body.appendChild(fragment);

      // Animações
      anime({
        targets: '.tech-connection',
        opacity: [0, 0.3],
        duration: 1000,
        delay: anime.stagger(100),
        easing: 'easeOutQuad'
      });
      
      anime({
        targets: '.energy-particle',
        left: ['0%', '100%'],
        duration: 2000,
        loop: true,
        direction: 'alternate',
        easing: 'easeInOutSine',
        delay: anime.stagger(200)
      });
    };

    const animateShelfEnergy = () => {
      const shelves = document.querySelectorAll('.shelf-line');
      
      shelves.forEach((shelf, index) => {
        // Evitar duplicatas
        if(shelf.querySelector('.shelf-energy')) return;

        const energy = document.createElement('div');
        energy.className = 'shelf-energy';
        energy.style.cssText = `
          position: absolute;
          top: 0;
          left: 0;
          width: 20%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(0, 210, 255, 0.5), transparent);
          border-radius: 3px;
          filter: blur(2px);
        `;
        
        shelf.appendChild(energy);
        
        anime({
          targets: energy,
          left: ['0%', '100%'],
          duration: 3000 + index * 500,
          loop: true,
          easing: 'easeInOutSine',
          direction: 'alternate'
        });
      });
    };

    const setup3DHover = () => {
      const icons = document.querySelectorAll('.tech-icon-wrapper');
      
      icons.forEach(icon => {
        // Remover listeners antigos se houver (safety check)
        const newIcon = icon.cloneNode(true);
        icon.parentNode.replaceChild(newIcon, icon);
        
        newIcon.addEventListener('mousemove', (e) => {
            // Otimização: RequestAnimationFrame não necessário aqui pois AnimeJS lida bem,
            // mas o cálculo é leve.
          const rect = newIcon.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const rotateY = ((x / rect.width) - 0.5) * 20;
          const rotateX = ((y / rect.height) - 0.5) * -20;
          
          const box = newIcon.querySelector('.icon-box');
          if(box) {
            anime({
                targets: box,
                rotateY: rotateY,
                rotateX: rotateX,
                duration: 300,
                easing: 'easeOutCubic'
            });
          }
        }, { passive: true });
        
        newIcon.addEventListener('mouseleave', () => {
          const box = newIcon.querySelector('.icon-box');
          if(box) {
            anime({
                targets: box,
                rotateY: 0,
                rotateX: 0,
                duration: 500,
                easing: 'easeOutElastic(1, .6)'
            });
          }
        }, { passive: true });
      });
    };

    // Debounce no resize para performance
    const handleResize = () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(createConnections, 200);
    };

    // Delay inicial para garantir DOM
    const initTimer = setTimeout(() => {
      createConnections();
      animateShelfEnergy();
      setup3DHover();
    }, 1000);

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      clearTimeout(initTimer);
      clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
      document.querySelectorAll('.tech-connection, .shelf-energy').forEach(el => el.remove());
    };
  }, []);

  return null;
};

export default TechEffects;