"use client";

import { useEffect } from 'react';
import anime from 'animejs';
import { aparelhoLeve } from '@/hooks/useAparelhoLeve';

const TransitionEffects = () => {
  useEffect(() => {
    // E-04: no celular/aparelho fraco, sem a onda de entrada nem os pontinhos da lateral
    if (aparelhoLeve()) return;

    const setupActiveSectionIndicator = () => {
      const sections = document.querySelectorAll('.secao-snap');
      if (sections.length === 0) return null;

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
      
      sections.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'section-dot';
        dot.dataset.sectionIndex = index.toString();
        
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
      
      let ticking = false;

      const updateIndicator = () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollPos = window.scrollY + window.innerHeight / 2;
                
                sections.forEach((section, index) => {
                    const rect = section.getBoundingClientRect();
                    const sectionTop = rect.top + window.scrollY;
                    const sectionBottom = sectionTop + rect.height;
                    
                    const dot = indicator.querySelector(`.section-dot[data-section-index="${index}"]`);
                    
                    if (dot) {
                        if (scrollPos >= sectionTop && scrollPos <= sectionBottom) {
                            anime.remove(dot);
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
                            anime.remove(dot);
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
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
      };
      
      window.addEventListener('scroll', updateIndicator, { passive: true });
      updateIndicator(); 
      
      return () => {
        window.removeEventListener('scroll', updateIndicator);
        if(indicator && indicator.parentNode) indicator.parentNode.removeChild(indicator);
      };
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
            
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
      
    document.querySelectorAll('.secao-snap').forEach(section => {
        observer.observe(section);
    });

    const cleanupIndicator = setupActiveSectionIndicator();

    return () => {
      observer.disconnect();
      if (cleanupIndicator) cleanupIndicator();
    };
  }, []);

  return null;
};

export default TransitionEffects;