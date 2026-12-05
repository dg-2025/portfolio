"use client";

// Vídeo gravado do sistema no ar, numa moldura de celular (E-05).
// Só baixa e toca quando aparece na tela; com "reduzir movimento" fica parado na capa com os controles.
import React, { useEffect, useRef, useState } from "react";
import styles from "./style.module.css";

type Props = { src: string; capa: string; titulo: string; legenda: string };

export default function VideoCelular({ src, capa, titulo, legenda }: Props) {
    const ref = useRef<HTMLVideoElement>(null);
    const [reduzido, setReduzido] = useState(false);

    useEffect(() => {
        const video = ref.current;
        if (!video) return;
        const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
        setReduzido(parado);
        if (parado) return;
        const observer = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) video.play().catch(() => {});
                else video.pause();
            },
            { threshold: 0.4 }
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <figure className={styles.figura}>
            <div className={styles.celular}>
                <video
                    ref={ref}
                    src={src}
                    poster={capa}
                    muted
                    loop
                    playsInline
                    preload="none"
                    controls={reduzido}
                    aria-label={`${titulo}: ${legenda}`}
                />
            </div>
            <figcaption>
                <strong>{titulo}</strong>
                <span>{legenda}</span>
            </figcaption>
        </figure>
    );
}
