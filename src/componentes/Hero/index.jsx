"use client";

import React, { useEffect, useRef, memo } from "react";
import Image from "next/image";
import anime from "animejs";
import { FaReact, FaJs, FaHtml5, FaCss3, FaNodeJs, FaAws, FaJava } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript } from "react-icons/si";
import "./style.css";
import HeroEffects from '@/efeitos/HeroEffects';

const Hero = () => {
    const containerRef = useRef(null);
    const fibonacciRef = useRef(null);
    const iconsHeroRef = useRef(null);

    useEffect(() => {
        // --- 1. CONFIGURAÇÃO INICIAL ---
        anime.set('.titulo-principal, .subtitulo, .badge-container', { 
            translateY: 50, opacity: 0, filter: 'blur(15px)'
        });
        anime.set('.botao-animado', { 
            translateY: 40, opacity: 0, scale: 0.8 
        });
        
        // Inicializa ícones mobile
        anime.set('.icone-mobile', { scale: 0, opacity: 0 });

        // --- 2. TIMELINE DO TEXTO ---
        const tl = anime.timeline({
            easing: 'easeOutCubic',
            duration: 1600,
            autoplay: true
        });

        tl
        .add({ targets: '.badge-container', translateY: 0, opacity: 1, filter: 'blur(0px)', duration: 1400 })
        .add({ targets: '.titulo-principal', translateY: 0, opacity: 1, filter: 'blur(0px)', duration: 1600 }, '-=1000')
        .add({ targets: '.subtitulo', translateY: 0, opacity: 1, filter: 'blur(0px)', duration: 1400 }, '-=1200')
        .add({ targets: '.botao-animado', translateY: 0, opacity: 1, scale: 1, duration: 1200, delay: anime.stagger(100), easing: 'spring(1, 90, 12, 0)' }, '-=800');

        // --- 3. ANIMAÇÃO ÍCONES MOBILE ---
        anime({
            targets: '.icone-mobile',
            scale: [0, 1],
            opacity: [0, 1],
            translateY: [50, 0],
            duration: 1000,
            delay: anime.stagger(100, { start: 500 }),
            easing: 'spring(1, 80, 10, 0)',
            complete: () => {
                iniciarFlutuacao();
            }
        });

        function iniciarFlutuacao() {
            anime({
                targets: '.icone-mobile',
                translateY: function() { return anime.random(-10, 10); },
                translateX: function() { return anime.random(-5, 5); },
                rotate: function() { return anime.random(-5, 5); },
                duration: function() { return anime.random(2000, 4000); },
                direction: 'alternate',
                loop: true,
                easing: 'easeInOutQuad'
            });
        }

        // --- 4. EFEITOS GERAIS ---
        anime({
            targets: '.gradiente-metalico',
            filter: [
                'brightness(1) drop-shadow(0 0 5px rgba(142,197,252,0.2))',
                'brightness(1.2) drop-shadow(0 0 25px rgba(142,197,252,0.5))',
                'brightness(1) drop-shadow(0 0 5px rgba(142,197,252,0.2))'
            ],
            duration: 4000, easing: 'easeInOutSine', loop: true
        });

        anime({
            targets: ['.imagem-fibonacci', '.imagem-icons-hero'],
            marginTop: [
                { value: -20, duration: 6000, easing: 'easeInOutSine' },
                { value: 20, duration: 7000, easing: 'easeInOutSine' }
            ],
            loop: true, direction: 'alternate'
        });

        // --- 5. PARALLAX OTIMIZADO (rAF) ---
        let ticking = false;
        
        const handleMouseMove = (e) => {
            if (window.innerWidth < 768) return;
            
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const x = (e.clientX / window.innerWidth - 0.5) * 2; 
                    const y = (e.clientY / window.innerHeight - 0.5) * 2;
                    
                    if (fibonacciRef.current) {
                        fibonacciRef.current.style.transform = `translate(${x * 15}px, ${y * 15}px) rotate(${performance.now() / 100}deg)`; 
                    }
                    
                    anime({ 
                        targets: '.imagem-fibonacci', 
                        marginLeft: x * 15, 
                        marginTop: y * 15, 
                        duration: 1600, 
                        easing: 'easeOutCubic' 
                    });
                    
                    anime({ 
                        targets: '.imagem-icons-hero', 
                        marginLeft: x * -35, 
                        marginTop: y * -35, 
                        duration: 1400, 
                        easing: 'easeOutCubic' 
                    });

                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            anime.remove('.hero-anim-item');
            anime.remove('.botao-animado');
            anime.remove('.imagem-fibonacci');
            anime.remove('.imagem-icons-hero');
            anime.remove('.icone-mobile');
        };
    }, []);

    const handleButtonHover = (e, scaleVal) => {
        anime.remove(e.currentTarget);
        anime({ targets: e.currentTarget, scale: scaleVal, duration: 400, easing: 'easeOutElastic(1, .6)' });
    };

    return (
        <div className="container-hero secao-snap" id="inicio" ref={containerRef}>
            <HeroEffects />
            <video autoPlay muted loop playsInline className="video-fundo">
                <source src="/videos/blackhole.webm" type="video/webm" />
            </video>

            <div className="conteudo-hero-body">
                <div className="badge-container hero-anim-item will-change-transform">
                    <div className="badge-glass">
                        {/* ÍCONE mulearn.svg REMOVIDO AQUI */}
                        <span className="badge-text text-indigo-100">DANIEL GOMES</span>
                    </div>
                </div>

                <div className="titulo-principal hero-anim-item relative z-30 will-change-transform">
                    <span>
                        Engenheiro de Software<br />
                        <span className="titulo-destaque mt-2 inline-block">
                            <span className="gradiente-metalico">& Dev Full Stack</span>
                        </span>
                    </span>
                </div>

                <p className="subtitulo hero-anim-item relative z-30 will-change-transform">
                    Conectando a lógica robusta do <span className="texto-destaque">Java</span> e <span className="texto-destaque">.NET</span> com a inteligência de dados e a elegância visual do <span className="texto-destaque">React</span>.
                </p>

                <div className="container-botoes relative z-30">
                    <a href="#projetos" className="botao-animado botao-glow hero-anim-item group will-change-transform" onMouseEnter={(e) => handleButtonHover(e, 1.05)} onMouseLeave={(e) => handleButtonHover(e, 1)}>
                        <span className="botao-texto group-hover:tracking-widest transition-all">Explorar Projetos</span>
                        <span className="botao-icone">→</span>
                    </a>
                    <a href="https://www.linkedin.com/in/daniel-gomes-fullstack/" target="_blank" rel="noopener noreferrer" className="botao-animado botao-glass hero-anim-item will-change-transform" onMouseEnter={(e) => handleButtonHover(e, 1.05)} onMouseLeave={(e) => handleButtonHover(e, 1)}>
                        <Image src="/icons/linkedin.svg" alt="LinkedIn" width={18} height={18} className="mr-2" />
                        <span>Linkedin</span>
                    </a>
                </div>

                <div className="scroll-indicator"><div className="scroll-line"></div></div>
            </div>

            <div className="container-visual-direito">
                {/* DESKTOP */}
                <div className="wrapper-fibonacci relative hidden lg:block">
                    <Image 
                        src="/imagens/Fibonacci.png" 
                        alt="Fibonacci Spiral" 
                        width={800} 
                        height={800} 
                        className="imagem-fibonacci" 
                        priority 
                        ref={fibonacciRef}
                    />
                </div>
                <Image 
                    src="/icons/icons.png" 
                    alt="Tech Icons" 
                    width={650} 
                    height={650} 
                    className="imagem-icons-hero hidden lg:block" 
                    priority 
                    ref={iconsHeroRef}
                />

                {/* MOBILE */}
                <div className="area-icones-mobile lg:hidden">
                    <div className="icone-mobile ic-react neon-blue"><FaReact /></div>
                    <div className="icone-mobile ic-js neon-yellow"><FaJs /></div>
                    <div className="icone-mobile ic-next neon-white"><SiNextdotjs /></div>
                    <div className="icone-mobile ic-ts neon-blue-dark"><SiTypescript /></div>
                    <div className="icone-mobile ic-java neon-orange"><FaJava /></div>
                    <div className="icone-mobile ic-aws neon-gold"><FaAws /></div>
                    <div className="icone-mobile ic-node neon-green"><FaNodeJs /></div>
                    <div className="icone-mobile ic-tailwind neon-cyan"><SiTailwindcss /></div>
                </div>
            </div>
        </div>
    );
};

export default memo(Hero);