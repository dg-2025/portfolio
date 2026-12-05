"use client";

// Vitrine (E-02/S10): os 4 projetos principais grandes e o resto numa grade com filtro.
// Cada card leva a /projetos/[slug], página própria que dá para mandar por link.
import React, { memo, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJETOS, type Categoria } from "@/conteudo/projetos";
import MolduraNavegador from "@/components/ui/MolduraNavegador";
import styles from "./style.module.css";

const FILTROS: { id: "todos" | Categoria; nome: string }[] = [
    { id: "todos", nome: "Todos" },
    { id: "produto", nome: "Produtos" },
    { id: "sistema", nome: "Sistemas" },
    { id: "site", nome: "Sites" },
];

const Projetos = () => {
    const secaoRef = useRef<HTMLElement>(null);
    const [visivel, setVisivel] = useState(false);
    const [filtro, setFiltro] = useState<"todos" | Categoria>("todos");

    useEffect(() => {
        const el = secaoRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setVisivel(true); observer.disconnect(); }
        }, { threshold: 0.05 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const principais = PROJETOS.filter((p) => p.principal);
    const outros = PROJETOS.filter((p) => !p.principal && (filtro === "todos" || p.categoria === filtro));

    return (
        <section id="projetos" ref={secaoRef} className={`${styles.secao} ${visivel ? styles.visivel : ""} secao-snap`}>
            <div className={styles.conteudo}>
                <header className={styles.cabeca}>
                    <span className={styles.rotulo}>Vitrine</span>
                    <h2 className={styles.titulo}>O que eu já construí</h2>
                    <p className={styles.subtitulo}>
                        Clique num projeto para ver o problema, o que eu fiz e como funciona. Cada um tem link próprio.
                    </p>
                </header>

                <div className={styles.principais}>
                    {principais.map((p, i) => (
                        <article key={p.slug} className={styles.destaque} style={{ "--i": i } as React.CSSProperties}>
                            <Link href={`/projetos/${p.slug}`} className={styles.destaqueImagem} aria-label={`Ver o projeto ${p.nome}`}>
                                <MolduraNavegador projeto={p} tamanhos="(min-width: 1024px) 640px, 100vw" />
                            </Link>

                            <div className={styles.destaqueTexto}>
                                <span className={styles.selo}>{p.selo}</span>
                                <h3 className={styles.destaqueNome}>
                                    {p.logo && <Image src={p.logo} alt="" width={40} height={40} className={styles.logo} />}
                                    {p.nome}
                                </h3>
                                <p className={styles.destaqueResumo}>{p.resumo}</p>

                                {p.numeros && (
                                    <dl className={styles.numeros}>
                                        {p.numeros.map((n) => (
                                            <div key={n.rotulo}>
                                                <dt>{n.valor}</dt>
                                                <dd>{n.rotulo}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                )}

                                <p className={styles.stack}>{p.stack.join(" · ")}</p>

                                <div className={styles.acoes}>
                                    <Link href={`/projetos/${p.slug}`} className={styles.botaoPrincipal}>
                                        Ver como funciona <span aria-hidden="true">→</span>
                                    </Link>
                                    {p.linkNoAr && (
                                        <a href={p.linkNoAr} target="_blank" rel="noopener noreferrer" className={styles.botaoSecundario}>
                                            Ver no ar <span aria-hidden="true">↗</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className={styles.maisCabeca}>
                    <h3 className={styles.maisTitulo}>Mais projetos</h3>
                    <div className={styles.filtros} role="tablist" aria-label="Filtrar projetos">
                        {FILTROS.map((f) => (
                            <button
                                key={f.id}
                                role="tab"
                                aria-selected={filtro === f.id}
                                className={`${styles.filtro} ${filtro === f.id ? styles.filtroAtivo : ""}`}
                                onClick={() => setFiltro(f.id)}
                            >
                                {f.nome}
                            </button>
                        ))}
                    </div>
                </div>

                <ul className={styles.grade}>
                    {outros.map((p) => (
                        <li key={p.slug}>
                            <Link href={`/projetos/${p.slug}`} className={styles.card}>
                                <div className={styles.cardImagem}>
                                    <Image src={p.imagem} alt={`Tela do ${p.nome}`} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
                                </div>
                                <div className={styles.cardTexto}>
                                    <span className={styles.selo}>{p.selo}</span>
                                    <strong>
                                        {p.logo && <Image src={p.logo} alt="" width={22} height={22} className={styles.logoPequena} />}
                                        {p.nome}
                                    </strong>
                                    <p>{p.resumo}</p>
                                    <small>{p.stack.slice(0, 4).join(" · ")}</small>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default memo(Projetos);
