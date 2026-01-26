"use client";

import { useEffect } from 'react';
import anime from 'animejs';

const HeroEffects = () => {
  useEffect(() => {
    
    // Efeito Glitch - Mantido, baixo custo
    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.7) { 
        const title = document.querySelector('.gradiente-metalico');
        if (title) {
          title.classList.add('glitch-active');
          setTimeout(() => title.classList.remove('glitch-active'), 200);
        }
      }
    }, 3000);

    // OTIMIZAÇÃO: THROTTLE NO MOUSE MOVE
    // Em vez de rodar a cada frame, roda no máximo a cada 50ms.
    let lastCall = 0;
    
    const handleMouseMove = (e) => {
      const now = Date.now();
      // Se passou menos de 50ms desde a última execução, ignora (alivia CPU)
      if (now - lastCall < 50) return;
      
      lastCall = now;

      if (window.innerWidth < 768) return;
      
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      
      // Anime.js é inteligente, não precisamos recriar a timeline,
      // apenas atualizar os valores finais se não estiver rodando.
      anime({
        targets: '.titulo-principal',
        translateX: x * 10,
        translateY: y * 10,
        duration: 1600,
        easing: 'easeOutQuad'
      });
      
      anime({
        targets: '.subtitulo',
        translateX: x * 5,
        translateY: y * 5,
        duration: 1400,
        easing: 'easeOutQuad'
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // OTIMIZAÇÃO DE PARTÍCULAS
    const createIconParticles = () => {
      // Verifica se já criou para não duplicar e pesar a memória
      if (document.querySelector('.particle-orbiter')) return;

      const icons = document.querySelectorAll('.icone-mobile');
      if (icons.length === 0) return;

      icons.forEach(icon => {
        const color = getComputedStyle(icon).getPropertyValue('--glow-color') || '#ffffff';
        const fragment = document.createDocumentFragment(); 
        
        // Reduzido de 3 para 2 partículas por ícone para aliviar animação CSS/JS
        for (let i = 0; i < 2; i++) {
          const particle = document.createElement('div');
          particle.className = 'particle-orbiter';
          particle.style.color = color;
          // Força aceleração de hardware
          particle.style.willChange = 'transform'; 
          
          fragment.appendChild(particle);
          
          const angle = (i / 2) * Math.PI * 2;
          const radius = 30;

          anime({
            targets: particle,
            translateX: Math.cos(angle) * radius,
            translateY: Math.sin(angle) * radius,
            rotate: 360,
            duration: 3000 + i * 1000,
            loop: true,
            easing: 'linear',
            // Otimização: Update manual removido se possível, 
            // mas necessário para circular. Mantendo simplificado.
            update: function(anim) {
              const progress = anim.progress / 100;
              const currentAngle = angle + progress * Math.PI * 2;
              // Simplificação matemática
              const r = radius + Math.sin(progress * Math.PI) * 5;
              particle.style.transform = `translate3d(${Math.cos(currentAngle) * r}px, ${Math.sin(currentAngle) * r}px, 0)`;
            }
          });
        }
        icon.appendChild(fragment);
      });
    };

    // Delay maior para não travar o carregamento inicial da página
    const particleTimeout = setTimeout(createIconParticles, 2000);

    const animateTextReveal = () => {
      const subtitle = document.querySelector('.subtitulo');
      if (!subtitle) return;
      subtitle.style.opacity = '0';
      anime({
        targets: subtitle,
        opacity: [0, 1], 
        duration: 2000,
        easing: 'easeInOutQuad'
      });
    };

    const textTimeout = setTimeout(animateTextReveal, 500);

    return () => {
      clearInterval(glitchInterval);
      clearTimeout(particleTimeout);
      clearTimeout(textTimeout);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return null;
};

export default HeroEffects;