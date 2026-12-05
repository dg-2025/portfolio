// Página de um projeto (E-02/S11): link próprio para mandar ("olha como funciona o Zap CRUD").
// Gerada no build a partir de src/conteudo/projetos.ts; slug que não existe dá 404.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJETOS, buscarProjeto } from "@/conteudo/projetos";
import MolduraNavegador from "@/components/ui/MolduraNavegador";
import { DemoZap, DemoClaude, DemoLdr } from "@/components/sections/AgentesEmAcao/Demos";
import VideoCelular from "@/components/ui/VideoCelular";
import BotaoCompartilhar from "./BotaoCompartilhar";
import styles from "./style.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return PROJETOS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const projeto = buscarProjeto((await params).slug);
    if (!projeto) return {};
    const titulo = `${projeto.nome} | Daniel Gomes`;
    return {
        title: titulo,
        description: projeto.resumo,
        alternates: { canonical: `/projetos/${projeto.slug}` },
        openGraph: {
            title: titulo,
            description: projeto.resumo,
            url: `/projetos/${projeto.slug}`,
            type: "article",
            locale: "pt_BR",
            images: [{ url: projeto.imagem }],
        },
    };
}

export default async function PaginaProjeto({ params }: Props) {
    const projeto = buscarProjeto((await params).slug);
    if (!projeto) notFound();

    const indice = PROJETOS.indexOf(projeto);
    const proximos = [1, 2, 3].map((n) => PROJETOS[(indice + n) % PROJETOS.length]);
    const mensagem = encodeURIComponent(`Oi, Daniel! Vi o ${projeto.nome} no seu portfólio e queria conversar.`);

    return (
        <article className={styles.pagina}>
            <div className={styles.conteudo}>
                <nav className={styles.trilha} aria-label="Você está em">
                    <Link href="/#projetos">← Todos os projetos</Link>
                </nav>

                <header className={styles.cabeca}>
                    <span className={styles.selo}>{projeto.selo}</span>
                    <h1 className={styles.nome}>
                        {projeto.logo && <Image src={projeto.logo} alt="" width={64} height={64} className={styles.logo} priority />}
                        {projeto.nome}
                    </h1>
                    <p className={styles.resumo}>{projeto.resumo}</p>
                    <div className={styles.acoes}>
                        {projeto.linkNoAr && (
                            <a href={projeto.linkNoAr} target="_blank" rel="noopener noreferrer" className={styles.botaoPrincipal}>
                                Ver no ar <span aria-hidden="true">↗</span>
                            </a>
                        )}
                        {projeto.linkCodigo && (
                            <a href={projeto.linkCodigo} target="_blank" rel="noopener noreferrer" className={styles.botaoSecundario}>
                                Código <span aria-hidden="true">↗</span>
                            </a>
                        )}
                        <BotaoCompartilhar titulo={projeto.nome} className={styles.botaoSecundario} />
                    </div>
                </header>

                <div className={styles.imagem}>
                    <MolduraNavegador projeto={projeto} tamanhos="(min-width: 1200px) 1100px, 100vw" prioridade />
                </div>

                {projeto.numeros && (
                    <dl className={styles.numeros}>
                        {projeto.numeros.map((n) => (
                            <div key={n.rotulo}>
                                <dt>{n.valor}</dt>
                                <dd>{n.rotulo}</dd>
                            </div>
                        ))}
                    </dl>
                )}

                <div className={styles.corpo}>
                    <section className={styles.bloco}>
                        <h2>O problema</h2>
                        <p>{projeto.problema}</p>
                    </section>

                    <section className={styles.bloco}>
                        <h2>O que eu construí</h2>
                        <ul className={styles.lista}>
                            {projeto.construi.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </section>

                    {projeto.comoFunciona && (
                        <section className={styles.bloco}>
                            <h2>Como funciona</h2>
                            <ol className={styles.passos}>
                                {projeto.comoFunciona.map((passo) => <li key={passo}>{passo}</li>)}
                            </ol>
                        </section>
                    )}
                </div>

                {projeto.videos && (
                    <section className={styles.demo}>
                        <h2>Gravado no ar</h2>
                        <div className={styles.videos}>
                            {projeto.videos.map((v) => <VideoCelular key={v.src} {...v} />)}
                        </div>
                    </section>
                )}

                {projeto.demos && (
                    <section className={styles.demo}>
                        <h2>Rodando</h2>
                        <div className={styles.demos}>
                            {projeto.demos.map((d) =>
                                d === "zap" ? <DemoZap key={d} /> : d === "ldr" ? <DemoLdr key={d} /> : <DemoClaude key={d} />
                            )}
                        </div>
                    </section>
                )}

                <section className={styles.bloco}>
                    <h2>Stack</h2>
                    <ul className={styles.stack}>
                        {projeto.stack.map((s) => <li key={s}>{s}</li>)}
                    </ul>
                </section>

                <aside className={styles.chamada}>
                    <div>
                        <strong>Quer algo assim na sua empresa?</strong>
                        <p>Eu entendo o problema e construo a solução completa: o sistema, as integrações e os agentes de IA.</p>
                    </div>
                    <a href={`https://wa.me/5511992270266?text=${mensagem}`} target="_blank" rel="noopener noreferrer" className={styles.botaoPrincipal}>
                        Falar no WhatsApp
                    </a>
                </aside>

                <section className={styles.outros}>
                    <h2>Outros projetos</h2>
                    <ul>
                        {proximos.map((p) => (
                            <li key={p.slug}>
                                <Link href={`/projetos/${p.slug}`}>
                                    <span>{p.selo}</span>
                                    <strong>{p.nome}</strong>
                                    <small>{p.resumo}</small>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </article>
    );
}
