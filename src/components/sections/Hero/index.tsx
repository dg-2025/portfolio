"use client";

import React, { useEffect, useRef, memo } from "react";
import Image from "next/image";
import anime from "animejs";
import { FaReact, FaJs, FaHtml5, FaCss3, FaNodeJs, FaAws, FaJava } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiSupabase } from "react-icons/si";
import styles from "./style.module.css";
import HeroEffects from '@/components/effects/HeroEffects';

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const fibonacciRef = useRef<HTMLImageElement>(null);
    const iconsHeroRef = useRef<HTMLImageElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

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
        const handleMouseMove = (e: MouseEvent) => {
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
                            videoRef.current.play().catch(() => { });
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

    const handleButtonHover = (e: React.MouseEvent<HTMLAnchorElement>, scaleVal: number) => {
        anime.remove(e.currentTarget);
        anime({ targets: e.currentTarget, scale: scaleVal, duration: 300, easing: 'easeOutQuad' });
    };

    return (
        <div className={`${styles.containerHero} secao-snap`} id="inicio" ref={containerRef}>
            <HeroEffects />
            <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className={styles.videoFundo}
            >
                <source src="/videos/blackhole.webm" type="video/webm" />
            </video>

            <div className={styles.conteudoHeroBody}>
                <div className={`${styles.badgeContainer} badge-container hero-anim-item`} style={{ willChange: 'transform, opacity' }}>
                    <div className={styles.badgeGlass}>
                        <span className={styles.badgeText}>FULL STACK DEVELOPER</span>
                    </div>
                </div>

                <div className={`${styles.tituloPrincipal} titulo-principal hero-anim-item`} style={{ willChange: 'transform, opacity' }}>
                    <span>
                        Daniel Gomes<br />
                        <span className={styles.tituloDestaque}>
                            <span className={`${styles.gradienteMetalico} gradiente-metalico`}>Solution Engineer</span>
                        </span>
                    </span>
                </div>

                <p className={`${styles.subtitulo} subtitulo hero-anim-item`} style={{ willChange: 'transform, opacity' }}>
                    Especialista em arquitetar aplicações modernas com <span className={styles.textoDestaque}>Next.js</span> e <span className={styles.textoDestaque}>Supabase</span>, implementando fluxos financeiros complexos como <span className={styles.textoDestaque}>integração automatizada de APIs de Pix</span>, webhooks em tempo real e microsserviços corporativos com Java e AWS.
                </p>

                <div className={styles.containerBotoes}>
                    <a href="#projetos" className={`${styles.botaoAnimado} ${styles.botaoGlow} botao-animado hero-anim-item`} style={{ willChange: 'transform, opacity' }} onMouseEnter={(e) => handleButtonHover(e, 1.05)} onMouseLeave={(e) => handleButtonHover(e, 1)}>
                        <span className={styles.botaoTexto}>Ver Portfólio</span>
                        <span className={styles.botaoIcone}>→</span>
                    </a>
                    <a href="https://www.linkedin.com/in/daniel-gomes-fullstack/" target="_blank" rel="noopener noreferrer" className={`${styles.botaoAnimado} ${styles.botaoGlass} botao-animado hero-anim-item`} style={{ willChange: 'transform, opacity' }} onMouseEnter={(e) => handleButtonHover(e, 1.05)} onMouseLeave={(e) => handleButtonHover(e, 1)}>
                        <Image src="/icons/linkedin.svg" alt="LinkedIn" width={18} height={18} className={styles.imgBotaoIcone} />
                        <span>Linkedin</span>
                    </a>
                </div>

                <div className={styles.scrollIndicator}><div className={styles.scrollLine}></div></div>
            </div>

            <div className={styles.containerVisualDireito}>
                <div className={styles.wrapperFibonacci}>
                    <Image
                        src="/imagens/Fibonacci.png"
                        alt="Fibonacci Spiral"
                        width={800}
                        height={800}
                        className={`${styles.imagemFibonacci} imagem-fibonacci`}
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
                    className={`${styles.imagemIconsHero} imagem-icons-hero`}
                    priority
                    ref={iconsHeroRef}
                    style={{ willChange: 'transform' }}
                />

                <div className={styles.areaIconesMobile}>
                    <div className={`${styles.iconeMobile} ${styles.neonBlue} ${styles.icReact} icone-mobile ic-react`}><FaReact /></div>
                    <div className={`${styles.iconeMobile} ${styles.neonYellow} ${styles.icJs} icone-mobile ic-js`}><FaJs /></div>
                    <div className={`${styles.iconeMobile} ${styles.neonWhite} ${styles.icNext} icone-mobile ic-next`}><SiNextdotjs /></div>
                    <div className={`${styles.iconeMobile} ${styles.neonBlueDark} ${styles.icTs} icone-mobile ic-ts`}><SiTypescript /></div>
                    <div className={`${styles.iconeMobile} ${styles.neonOrange} ${styles.icJava} icone-mobile ic-java`}><FaJava /></div>
                    <div className={`${styles.iconeMobile} ${styles.neonGold} ${styles.icAws} icone-mobile ic-aws`}><FaAws /></div>
                    <div className={`${styles.iconeMobile} ${styles.neonGreen} ${styles.icNode} icone-mobile ic-node`}><SiSupabase /></div>
                    <div className={`${styles.iconeMobile} ${styles.neonCyan} ${styles.icTailwind} icone-mobile ic-tailwind`}><SiTailwindcss /></div>
                </div>
            </div>
        </div>
    );
};

export default memo(Hero);