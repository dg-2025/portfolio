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

    
    let ticking = false;
    const handleMouseMove = (e) => {
      if (window.innerWidth < 768) return;
      
      if (!ticking) {
        window.requestAnimationFrame(() => {
           const x = (e.clientX / window.innerWidth - 0.5) * 2;
           const y = (e.clientY / window.innerHeight - 0.5) * 2;
           
           
           
           anime({
             targets: '.titulo-principal',
             translateX: x * 10,
             translateY: y * 10,
             duration: 1600,
             easing: 'easeOutCubic'
           });
           
           anime({
             targets: '.subtitulo',
             translateX: x * 5,
             translateY: y * 5,
             duration: 1400,
             easing: 'easeOutCubic'
           });

           ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    
    const createIconParticles = () => {
      const icons = document.querySelectorAll('.icone-mobile');
      if (icons.length === 0) return;

      icons.forEach(icon => {
        const color = getComputedStyle(icon).getPropertyValue('--glow-color') || '#ffffff';
        const fragment = document.createDocumentFragment(); 
        
        for (let i = 0; i < 3; i++) {
          const particle = document.createElement('div');
          particle.className = 'particle-orbiter';
          particle.style.color = color;
          
          fragment.appendChild(particle);
          
          
          const angle = (i / 3) * Math.PI * 2;
          const radius = 30;

          anime({
            targets: particle,
            translateX: Math.cos(angle) * radius,
            translateY: Math.sin(angle) * radius,
            rotate: 360,
            duration: 3000 + i * 1000,
            loop: true,
            easing: 'linear',
            update: function(anim) {
              const progress = anim.progress / 100;
              const currentAngle = angle + progress * Math.PI * 2;
              const currentRadius = radius + Math.sin(progress * Math.PI) * 10;
              
              particle.style.transform = `translate(${Math.cos(currentAngle) * currentRadius}px, ${Math.sin(currentAngle) * currentRadius}px)`;
            }
          });
        }
        icon.appendChild(fragment);
      });
    };

    setTimeout(createIconParticles, 1000);

    
    const animateTextReveal = () => {
      const subtitle = document.querySelector('.subtitulo');
      if (!subtitle) return;
      
      const text = subtitle.textContent;
      
      
      subtitle.style.opacity = '0';
      
      anime({
        targets: subtitle,
        opacity: [0, 1], 
        duration: 2000,
        easing: 'easeInOutQuad'
      });
    };

    setTimeout(animateTextReveal, 500);

    return () => {
      clearInterval(glitchInterval);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return null;
};

export default HeroEffects;