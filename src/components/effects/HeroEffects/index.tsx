"use client";

import { useEffect } from 'react';
import anime from 'animejs';

const HeroEffects = () => {
  useEffect(() => {

    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        const title = document.querySelector('.gradiente-metalico');
        if (title) {
          title.classList.add('glitch-active');
          setTimeout(() => title.classList.remove('glitch-active'), 200);
        }
      }
    }, 3000);

    let lastCall = 0;

    // TIPADO: MouseEvent
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastCall < 50) return;
      lastCall = now;

      if (window.innerWidth < 768) return;

      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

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

    const createIconParticles = () => {
      if (document.querySelector('.particle-orbiter')) return;

      const icons = document.querySelectorAll('.icone-mobile');
      if (icons.length === 0) return;

      icons.forEach(icon => {
        const color = getComputedStyle(icon).getPropertyValue('--glow-color') || '#ffffff';
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < 2; i++) {
          const particle = document.createElement('div');
          particle.className = 'particle-orbiter';
          particle.style.color = color;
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
            update: function (anim: anime.AnimeInstance) {
              const progress = anim.progress / 100;
              const currentAngle = angle + progress * Math.PI * 2;
              const r = radius + Math.sin(progress * Math.PI) * 5;
              particle.style.transform = `translate3d(${Math.cos(currentAngle) * r}px, ${Math.sin(currentAngle) * r}px, 0)`;
            }
          });
        }
        icon.appendChild(fragment);
      });
    };

    const particleTimeout = setTimeout(createIconParticles, 2000);

    const animateTextReveal = () => {
      const subtitle = document.querySelector('.subtitulo') as HTMLElement;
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