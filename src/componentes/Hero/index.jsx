"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import anime from "animejs";
import "./style.css";

const Hero = () => {
    // Refs para controle de escopo e parallax
    const containerRef = useRef(null);

useEffect(() => {
        // --- 1. PREPARAÇÃO (Palco) ---
        anime.set('.titulo-principal, .subtitulo, .badge-container', { 
            translateY: 50, // Um pouco mais abaixo para subir com mais elegância
            opacity: 0, 
            filter: 'blur(15px)' // Blur inicial mais forte para "focar" lentamente
        });

        anime.set('.botao-animado', { 
            translateY: 40, 
            opacity: 0, 
            scale: 0.8 // Começa um pouco maior que antes para não variar tanto
        });

        // Garante margens zeradas para o cálculo de física funcionar
        anime.set(['.imagem-fibonacci', '.imagem-icons-hero'], {
            marginLeft: 0,
            marginTop: 0
        });

        // --- 2. ENTRADA CINEMÁTICA (Timeline) ---
        const tl = anime.timeline({
            easing: 'easeOutCubic', // Muito mais suave que o Expo
            duration: 1600,
            autoplay: true
        });

        tl
        .add({
            targets: '.badge-container',
            translateY: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1400
        })
        .add({
            targets: '.titulo-principal',
            translateY: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1600
        }, '-=1000')
        .add({
            targets: '.subtitulo',
            translateY: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1400
        }, '-=1200')
        .add({
            targets: '.botao-animado',
            translateY: 0,
            opacity: 1,
            scale: 1,
            duration: 1200,
            delay: anime.stagger(100), // Stagger mais rápido e fluido
            easing: 'spring(1, 90, 12, 0)' // Mola levemente mais macia
        }, '-=800');

        // --- 3. AMBIENTE (Levitação "Gravidade Zero") ---
        // Movimento muito lento e hipnótico
        anime({
            targets: ['.imagem-fibonacci', '.imagem-icons-hero'],
            marginTop: [
                { value: -20, duration: 6000, easing: 'easeInOutSine' }, // 6 segundos para subir
                { value: 20, duration: 7000, easing: 'easeInOutSine' }   // 7 segundos para descer (assimetria natural)
            ],
            loop: true,
            direction: 'alternate'
        });

        // Brilho pulsante "vivo"
        anime({
            targets: '.gradiente-metalico',
            filter: [
                'brightness(1) drop-shadow(0 0 5px rgba(142,197,252,0.2))',
                'brightness(1.2) drop-shadow(0 0 25px rgba(142,197,252,0.5))', // Brilho mais suave
                'brightness(1) drop-shadow(0 0 5px rgba(142,197,252,0.2))'
            ],
            duration: 4000, // Pulsação mais lenta
            easing: 'easeInOutSine',
            loop: true
        });

        // --- 4. PARALLAX "FLUIDO" (O Segredo da Suavidade) ---
        const handleMouseMove = (e) => {
            if (window.innerWidth < 768) return;

            const x = (e.clientX / window.innerWidth - 0.5) * 2; 
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            // CONFIGURAÇÃO DE FLUIDEZ:
            // duration: 1600ms (cria a sensação de "peso" ou água)
            // easing: easeOutCubic (desaceleração suave)
            
            // Camada Fundo (Fibonacci) - Mais pesada, move menos
            anime({
                targets: '.imagem-fibonacci',
                marginLeft: x * 15, 
                marginTop: y * 15,
                duration: 1600, 
                easing: 'easeOutCubic'
            });

            // Camada Frente (Ícones) - Mais leve, move mais
            anime({
                targets: '.imagem-icons-hero',
                marginLeft: x * -35, // Movimento oposto maior
                marginTop: y * -35,
                duration: 1400, // Um pouco mais responsivo que o fundo
                easing: 'easeOutCubic'
            });
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            anime.remove('.hero-anim-item');
            anime.remove('.botao-animado');
            anime.remove('.imagem-fibonacci');
            anime.remove('.imagem-icons-hero');
        };
    }, []);

    // Função de Hover avançado para botões (Magnetic Feel)
    const handleButtonHover = (e, scaleVal) => {
        anime.remove(e.currentTarget);
        anime({
            targets: e.currentTarget,
            scale: scaleVal,
            duration: 400,
            easing: 'easeOutElastic(1, .6)'
        });
    };

    return (
        
        <div className="container-hero secao-snap" id="inicio" ref={containerRef}>
            {/* VÍDEO FUNDO */}
            <video
                autoPlay muted loop playsInline
                className="video-fundo"
            >
                <source src="/videos/blackhole.webm" type="video/webm" />
            </video>

            {/* CONTEÚDO ESQUERDA */}
            <div className="conteudo-hero-body">
                
                {/* Badge */}
                <div className="badge-container hero-anim-item will-change-transform">
                    <div className="badge-glass">
                        <Image 
                            src="/icons/mulearn.svg" alt="tech icon" width={14} height={14} className="icon-spin"
                        />
                        <span className="badge-text text-indigo-100">
                            DANIEL GOMES
                        </span>
                    </div>
                </div>

                {/* Título Principal */}
                <div className="titulo-principal hero-anim-item relative z-30 will-change-transform">
                    <span>
                        Engenheiro de Software
                        <br />
                        <span className="titulo-destaque mt-2 inline-block">
                            <span className="gradiente-metalico">
                                & Dev Full Stack
                            </span>
                        </span>
                    </span>
                </div>

                {/* Subtítulo */}
                <p className="subtitulo hero-anim-item relative z-30 will-change-transform">
                    Conectando a lógica robusta do <span className="texto-destaque">Java</span> com a elegância visual do <span className="texto-destaque">React</span>. Arquitetura de sistemas escaláveis na <span className="texto-destaque">AWS</span>.
                </p>

                {/* Botões */}
                <div className="container-botoes relative z-30">
                    <a href="#projetos" 
                       className="botao-animado botao-glow hero-anim-item group will-change-transform"
                       onMouseEnter={(e) => handleButtonHover(e, 1.05)}
                       onMouseLeave={(e) => handleButtonHover(e, 1)}
                    >
                        <span className="botao-texto group-hover:tracking-widest transition-all">Explorar Universo</span>
                        <span className="botao-icone">→</span>
                    </a>
                    
                    <a 
                        href="https://www.linkedin.com/in/daniel-gomes-fullstack/" 
                        target="_blank" rel="noopener noreferrer" 
                        className="botao-animado botao-glass hero-anim-item will-change-transform"
                        onMouseEnter={(e) => handleButtonHover(e, 1.05)}
                        onMouseLeave={(e) => handleButtonHover(e, 1)}
                    >
                        <Image 
                            src="/icons/linkedin.svg" alt="LinkedIn" width={18} height={18} className="mr-2"
                        />
                        <span>Linkedin</span>
                    </a>
                </div>

                {/* Scroll indicator */}
                <div className="scroll-indicator">
                    <div className="scroll-line"></div>
                </div>
            </div>

            {/* ELEMENTO VISUAL DIREITO */}
            <div className="container-visual-direito">
                {/* 1. Fibonacci (Fundo) */}
                <div className="wrapper-fibonacci relative">
                    <Image
                        src="/imagens/Fibonacci.png"
                        alt="Fibonacci Spiral"
                        width={800}
                        height={800}
                        className="imagem-fibonacci"
                        priority
                    />
                </div>

                {/* 2. Ícones (Frente) */}
                <Image
                    src="/icons/icons.png" 
                    alt="Tech Icons"
                    width={650} 
                    height={650}
                    className="imagem-icons-hero"
                    priority
                />
            </div>
        </div>
    );
};

export default Hero;