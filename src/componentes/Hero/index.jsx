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
    const videoRef = useRef(null);

    useEffect(() => {
        anime.set('.titulo-principal, .subtitulo, .badge-container', { 
            translateY: 50, opacity: 0, filter: 'blur(10px)' 
        });
        anime.set('.botao-animado', { 
            translateY: 40, opacity: 0, scale: 0.8 
        });
        anime.set('.icone-mobile', { scale: 0, opacity: 0 });

        const tl = anime.timeline({
            easing: 'easeOutCubic',
            duration: 1200,
            autoplay: true
        });

        tl
        .add({ targets: '.badge-container', translateY: 0, opacity: 1, filter: 'blur(0px)', duration: 1000 })
        .add({ targets: '.titulo-principal', translateY: 0, opacity: 1, filter: 'blur(0px)', duration: 1200 }, '-=800')
        .add({ targets: '.subtitulo', translateY: 0, opacity: 1, filter: 'blur(0px)', duration: 1000 }, '-=900')
        .add({ targets: '.botao-animado', translateY: 0, opacity: 1, scale: 1, duration: 1000, delay: anime.stagger(100) }, '-=600');

        anime({
            targets: '.icone-mobile',
            scale: [0, 1],
            opacity: [0, 1],
            translateY: [50, 0],
            duration: 1000,
            delay: anime.stagger(100, { start: 500 }),
            complete: () => { iniciarFlutuacao(); }
        });

        function iniciarFlutuacao() {
            anime({
                targets: '.icone-mobile',
                translateY: () => anime.random(-10, 10),
                translateX: () => anime.random(-5, 5),
                duration: () => anime.random(3000, 5000),
                direction: 'alternate',
                loop: true,
                easing: 'easeInOutSine'
            });
        }

        anime({
            targets: ['.imagem-fibonacci', '.imagem-icons-hero'],
            marginTop: [
                { value: -15, duration: 6000, easing: 'easeInOutSine' },
                { value: 15, duration: 7000, easing: 'easeInOutSine' }
            ],
            loop: true, 
            direction: 'alternate'
        });

        let lastTime = 0;
        const handleMouseMove = (e) => {
            if (window.innerWidth < 768) return;
            const now = Date.now();
            if (now - lastTime < 40) return; 
            lastTime = now;

            const x = (e.clientX / window.innerWidth - 0.5) * 2; 
            const y = (e.clientY / window.innerHeight - 0.5) * 2;
            
            if (fibonacciRef.current) {
                fibonacciRef.current.style.transform = `translate3d(${x * 15}px, ${y * 15}px, 0)`; 
            }
            if (iconsHeroRef.current) {
                iconsHeroRef.current.style.transform = `translate3d(calc(-50% + ${x * -35}px), calc(-50% + ${y * -35}px), 0)`;
            }
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        
        const observerVideo = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (videoRef.current) {
                        if (entry.isIntersecting) {
                            videoRef.current.play().catch(() => {});
                        } else {
                            videoRef.current.pause();
                        }
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (containerRef.current) {
            observerVideo.observe(containerRef.current);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            if (containerRef.current) observerVideo.unobserve(containerRef.current);
            anime.remove('.hero-anim-item');
            anime.remove('.botao-animado');
            anime.remove('.imagem-fibonacci');
            anime.remove('.imagem-icons-hero');
            anime.remove('.icone-mobile');
        };
    }, []);

    const handleButtonHover = (e, scaleVal) => {
        anime.remove(e.currentTarget);
        anime({ targets: e.currentTarget, scale: scaleVal, duration: 300, easing: 'easeOutQuad' });
    };

    return (
        <div className="container-hero secao-snap" id="inicio" ref={containerRef}>
            <HeroEffects />
            <video 
                ref={videoRef}
                autoPlay 
                muted 
                loop 
                playsInline 
                preload="none" 
                className="video-fundo"
            >
                <source src="/videos/blackhole.webm" type="video/webm" />
            </video>

            <div className="conteudo-hero-body">
                <div className="badge-container hero-anim-item" style={{ willChange: 'transform, opacity' }}>
                    <div className="badge-glass">
                        <span className="badge-text text-indigo-100">DANIEL GOMES</span>
                    </div>
                </div>

                <div className="titulo-principal hero-anim-item relative z-30" style={{ willChange: 'transform, opacity' }}>
                    <span>
                        Desenvolvedor<br />
                        <span className="titulo-destaque mt-2 inline-block">
                            <span className="gradiente-metalico">Full Stack</span>
                        </span>
                    </span>
                </div>

                {/* TEXTO ATUALIZADO: Mais sincero e focado na sua stack real */}
                <p className="subtitulo hero-anim-item relative z-30" style={{ willChange: 'transform, opacity' }}>
                    Transformo ideias em aplicações escaláveis, unindo a robustez do <span className="texto-destaque">Java (Spring Boot)</span> com a interatividade do <span className="texto-destaque">React</span> e a infraestrutura da <span className="texto-destaque">AWS</span>.
                </p>

                <div className="container-botoes relative z-30">
                    <a href="#projetos" className="botao-animado botao-glow hero-anim-item group" style={{ willChange: 'transform, opacity' }} onMouseEnter={(e) => handleButtonHover(e, 1.05)} onMouseLeave={(e) => handleButtonHover(e, 1)}>
                        <span className="botao-texto group-hover:tracking-widest transition-all">Explorar Projetos</span>
                        <span className="botao-icone">→</span>
                    </a>
                    <a href="https://www.linkedin.com/in/daniel-gomes-fullstack/" target="_blank" rel="noopener noreferrer" className="botao-animado botao-glass hero-anim-item" style={{ willChange: 'transform, opacity' }} onMouseEnter={(e) => handleButtonHover(e, 1.05)} onMouseLeave={(e) => handleButtonHover(e, 1)}>
                        <Image src="/icons/linkedin.svg" alt="LinkedIn" width={18} height={18} className="mr-2" />
                        <span>Linkedin</span>
                    </a>
                </div>

                <div className="scroll-indicator"><div className="scroll-line"></div></div>
            </div>

            <div className="container-visual-direito">
                <div className="wrapper-fibonacci relative hidden lg:block">
                    <Image 
                        src="/imagens/Fibonacci.png" 
                        alt="Fibonacci Spiral" 
                        width={800} 
                        height={800} 
                        className="imagem-fibonacci" 
                        priority 
                        ref={fibonacciRef}
                        style={{ willChange: 'transform' }} 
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
                    style={{ willChange: 'transform' }} 
                />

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