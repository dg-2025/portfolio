"use client";

import React, { useEffect, useRef, memo } from "react";
import Image from "next/image";
import anime from "animejs";
import styles from "./style.module.css";
import HeroEffects from '@/components/effects/HeroEffects';
import EspiralAcrecao from '@/components/effects/EspiralAcrecao';

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const espiralRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        anime.set('.titulo-principal, .subtitulo, .badge-container', {
            translateY: 50, opacity: 0, filter: 'blur(10px)'
        });
        anime.set('.botao-animado', {
            translateY: 40, opacity: 0, scale: 0.8
        });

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

        let lastTime = 0;
        const handleMouseMove = (e: MouseEvent) => {
            if (window.innerWidth < 768) return;
            const now = Date.now();
            if (now - lastTime < 40) return;
            lastTime = now;

            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            if (espiralRef.current) {
                espiralRef.current.style.transform = `translate3d(${x * -18}px, ${y * -18}px, 0)`;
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
                <div className={styles.wrapperEspiral} ref={espiralRef}>
                    <EspiralAcrecao />
                </div>
            </div>
        </div>
    );
};

export default memo(Hero);