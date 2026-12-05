"use client";

// Agentes em ação (E-01/S05 e S06): números reais e duas animações que mostram o que o Daniel faz.
// 1) Zap CRUD: o cliente escreve no WhatsApp, a IA usa as ferramentas e o pedido cai no painel.
// 2) Funcionário Claude na GV5: a tarefa sai da fila e o agente publica 12 artigos (conversa real de 02/12/2026).
import React, { memo, useEffect, useRef, useState } from "react";
import { SiWhatsapp, SiClaude } from "react-icons/si";
import styles from "./style.module.css";

/* ---------- Números (git e registros dos projetos, 04/12/2026) ---------- */

const NUMEROS = [
    { valor: 1536, sufixo: "", rotulo: "commits em 3 meses", detalhe: "Zap CRUD, GV5 Insight e app de desktop" },
    { valor: 135, sufixo: " mil", rotulo: "linhas de Go", detalhe: "no motor de atendimento do Zap CRUD" },
    { valor: 6, sufixo: "", rotulo: "empresas atendidas por IA", detalhe: "pizzarias e indústrias B2B no Zap CRUD" },
    { valor: 14, sufixo: " min", rotulo: "para 12 artigos de SEO", detalhe: "escritos e publicados pelo agente na GV5" },
];

const formatar = (n: number) => n.toLocaleString("pt-BR");

/* ---------- Demo 1: Zap CRUD ---------- */

type PassoZap =
    | { tipo: "cliente" | "ia"; texto: string; hora: string }
    | { tipo: "ferramenta"; texto: string };

const ZAP: PassoZap[] = [
    { tipo: "cliente", texto: "boa noite! quero uma grande meio calabresa meio frango com catupiry", hora: "20:14" },
    { tipo: "ferramenta", texto: "consultar_cardapio" },
    { tipo: "ferramenta", texto: "adicionar_ao_carrinho · ½ + ½" },
    { tipo: "ia", texto: "Grande ½ Calabresa + ½ Frango c/ Catupiry: R$ 64,90. Quer borda ou bebida?", hora: "20:14" },
    { tipo: "cliente", texto: "só isso. entrega no Jardim das Flores, pago no pix", hora: "20:15" },
    { tipo: "ferramenta", texto: "calcular_frete · Jardim das Flores" },
    { tipo: "ferramenta", texto: "finalizar_pedido · Pix" },
    { tipo: "ia", texto: "Taxa R$ 6,00 · Total R$ 70,90 no Pix. Pedido confirmado! Chega em 40 a 50 min.", hora: "20:15" },
];

/* ---------- Demo 2: funcionário Claude ---------- */

const ARTIGOS = [
    "Marketing para restaurante do zero",
    "9 ajustes no cardápio do iFood",
    "Foto de comida que vende",
    "Instagram para restaurante",
    "Como responder avaliações",
    "Engenharia de cardápio",
    "WhatsApp para restaurante",
    "Tráfego pago que traz pedido",
    "Fidelizar clientes",
    "Calendário de datas que vendem",
    "Combos que vendem",
    "Muita visita e pouco pedido",
];

const HORAS = ["18:41", "18:44", "18:44", "18:44", "18:44", "18:44", "18:44", "18:44", "18:44", "18:44", "18:44", "18:44"];

/* ---------- Animação dirigida por passos, só com a seção visível ---------- */

function usePassos(total: number, intervalo: number, pausaFinal: number, ativo: boolean, reduzido: boolean) {
    const [passo, setPasso] = useState(0);
    useEffect(() => {
        if (reduzido) { setPasso(total); return; }
        if (!ativo) return;
        const espera = passo >= total ? pausaFinal : intervalo;
        const id = setTimeout(() => setPasso((p) => (p >= total ? 0 : p + 1)), espera);
        return () => clearTimeout(id);
    }, [passo, total, intervalo, pausaFinal, ativo, reduzido]);
    return passo;
}

function Contador({ valor, sufixo, ativo }: { valor: number; sufixo: string; ativo: boolean }) {
    const [atual, setAtual] = useState(0);
    useEffect(() => {
        if (!ativo) return;
        let quadro = 0;
        const inicio = performance.now();
        const passo = (agora: number) => {
            const t = Math.min(1, (agora - inicio) / 1600);
            setAtual(Math.round(valor * (1 - Math.pow(1 - t, 3))));
            if (t < 1) quadro = requestAnimationFrame(passo);
        };
        quadro = requestAnimationFrame(passo);
        return () => cancelAnimationFrame(quadro);
    }, [valor, ativo]);
    return <>{formatar(atual)}{sufixo}</>;
}

const AgentesEmAcao = () => {
    const secaoRef = useRef<HTMLElement>(null);
    const [visivel, setVisivel] = useState(false);
    const [jaViu, setJaViu] = useState(false);
    const [reduzido, setReduzido] = useState(false);

    useEffect(() => {
        setReduzido(matchMedia("(prefers-reduced-motion: reduce)").matches);
        const el = secaoRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([e]) => {
            setVisivel(e.isIntersecting);
            if (e.isIntersecting) setJaViu(true);
        }, { threshold: 0.2 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const passoZap = usePassos(ZAP.length + 1, 1100, 4200, visivel, reduzido);
    // 0 fila · 1 fazendo · 2 revisou · 3..14 artigos · 15 pronto
    const passoClaude = usePassos(15, 650, 4200, visivel, reduzido);
    const artigosFeitos = Math.max(0, Math.min(12, passoClaude - 2));
    const colunaTarefa = passoClaude === 0 ? 0 : passoClaude >= 15 ? 2 : 1;

    return (
        <section id="na-pratica" className={`${styles.secao} secao-snap`} ref={secaoRef}>
            <div className={styles.conteudo}>
                <h2 className={styles.titulo}>
                    Agentes em <span className={styles.textoGradiente}>ação</span>
                </h2>
                <div className={styles.barra} />
                <p className={styles.subtitulo}>
                    Não é slide: é o que está rodando hoje, em empresas de verdade.
                </p>

                <div className={styles.numeros}>
                    {NUMEROS.map((n) => (
                        <div key={n.rotulo} className={styles.numero}>
                            <strong><Contador valor={n.valor} sufixo={n.sufixo} ativo={jaViu} /></strong>
                            <span className={styles.numeroRotulo}>{n.rotulo}</span>
                            <span className={styles.numeroDetalhe}>{n.detalhe}</span>
                        </div>
                    ))}
                </div>

                <div className={styles.demos}>
                    {/* ---------- Zap CRUD ---------- */}
                    <article className={styles.demo}>
                        <header className={styles.demoCabeca}>
                            <span className={styles.demoIcone} style={{ color: "#25D366" }}><SiWhatsapp /></span>
                            <div>
                                <h3>Zap CRUD atendendo</h3>
                                <p>A IA conversa, usa as ferramentas e o pedido cai no painel. Sem inventar preço.</p>
                            </div>
                        </header>

                        <div className={styles.palcoZap}>
                            <div className={styles.celular}>
                                <div className={styles.celularTopo}>
                                    <span className={styles.avatar}>🍕</span>
                                    <div>
                                        <strong>Pizzaria do Bairro</strong>
                                        <small>{passoZap > 0 && passoZap <= ZAP.length && ZAP[passoZap - 1]?.tipo !== "ia" ? "digitando…" : "online"}</small>
                                    </div>
                                </div>
                                <div className={styles.conversa}>
                                    {ZAP.slice(0, passoZap).map((p, i) =>
                                        p.tipo === "ferramenta" ? (
                                            <span key={i} className={styles.ferramenta}>⚙ {p.texto}</span>
                                        ) : (
                                            <div key={i} className={`${styles.balao} ${p.tipo === "cliente" ? styles.balaoCliente : styles.balaoIa}`}>
                                                {p.texto}
                                                <time>{p.hora}</time>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>

                            <div className={styles.painel}>
                                <span className={styles.painelTitulo}>Painel · pedidos</span>
                                <div className={styles.coluna}>
                                    <span className={styles.colunaNome}>Novos</span>
                                    <div className={`${styles.ticket} ${passoZap >= ZAP.length ? styles.ticketChegou : ""}`}>
                                        <strong>Pedido #128</strong>
                                        <span>½ Calabresa + ½ Frango</span>
                                        <span>Entrega · Pix</span>
                                        <b>R$ 70,90</b>
                                    </div>
                                    <div className={`${styles.ticket} ${styles.ticketVelho}`}>
                                        <strong>Pedido #127</strong>
                                        <span>Calabresa grande</span>
                                        <b>R$ 52,90</b>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <footer className={styles.demoRodape}>Exemplo de atendimento, igual ao do site do Zap CRUD.</footer>
                    </article>

                    {/* ---------- Funcionário Claude ---------- */}
                    <article className={styles.demo}>
                        <header className={styles.demoCabeca}>
                            <span className={styles.demoIcone} style={{ color: "#D97757" }}><SiClaude /></span>
                            <div>
                                <h3>Funcionário de IA na GV5</h3>
                                <p>Tem conta própria: pega a tarefa da fila, faz no navegador e avisa a equipe no chat.</p>
                            </div>
                        </header>

                        <div className={styles.palcoClaude}>
                            <div className={styles.quadro}>
                                {["Fila", "Fazendo", "Feito"].map((nome, i) => (
                                    <div key={nome} className={styles.quadroColuna}>
                                        <span className={styles.colunaNome}>{nome}</span>
                                        {colunaTarefa === i && (
                                            <div className={styles.tarefa}>
                                                <strong>12 artigos no blog da GV5</strong>
                                                <span>marketing para restaurante</span>
                                                {i === 1 && (
                                                    <div className={styles.progresso}>
                                                        <i style={{ width: `${(artigosFeitos / 12) * 100}%` }} />
                                                    </div>
                                                )}
                                                {i === 2 && <span className={styles.feito}>✓ 12/12 publicados</span>}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className={styles.registro}>
                                <div className={styles.registroTopo}>
                                    <span className={styles.ponto} /> Claude <small>online</small>
                                </div>
                                <ul className={styles.registroLista}>
                                    {passoClaude >= 1 && <li><time>18:31</time>Comecei: primeiro reviso o que já existe para não repetir tema.</li>}
                                    {passoClaude >= 2 && <li><time>18:32</time>O blog tem 3 posts. Separei 12 temas novos e estou montando textos e capas.</li>}
                                    {ARTIGOS.slice(0, artigosFeitos).slice(-3).map((t) => {
                                        const n = ARTIGOS.indexOf(t);
                                        return <li key={t} className={styles.publicado}><time>{HORAS[n]}</time>Post {n + 1}/12 publicado: “{t}”</li>;
                                    })}
                                    {passoClaude >= 15 && <li className={styles.final}><time>18:45</time>Pronto: 12 posts com capa e resumo para o Google.</li>}
                                </ul>
                            </div>
                        </div>
                        <footer className={styles.demoRodape}>Conversa real de 02/12/2026, resumida. Os artigos estão no ar no blog da GV5.</footer>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default memo(AgentesEmAcao);
