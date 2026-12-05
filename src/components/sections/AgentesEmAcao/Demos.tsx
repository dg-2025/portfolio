"use client";

// As duas animações de "Agentes em ação", separadas para aparecer também na página de cada projeto (E-02/S11).
// Cada uma só anda quando está na tela.
import React, { useEffect, useRef, useState } from "react";
import { SiWhatsapp, SiClaude, SiGooglemaps } from "react-icons/si";
import styles from "./style.module.css";

/* ---------- Dados ---------- */

type PassoZap =
    | { tipo: "cliente" | "ia"; texto: string; hora: string }
    | { tipo: "ferramenta"; texto: string };

const ZAP: PassoZap[] = [
    { tipo: "cliente", texto: "boa noite! quero uma grande meio calabresa meio frango com catupiry", hora: "20:14" },
    { tipo: "ferramenta", texto: "IA leu: 1 grande · ½ calabresa ½ frango c/ catupiry" },
    { tipo: "ferramenta", texto: "código conferiu no cardápio · R$ 64,90" },
    { tipo: "ia", texto: "Grande ½ Calabresa + ½ Frango c/ Catupiry: R$ 64,90. Quer borda ou bebida?", hora: "20:14" },
    { tipo: "cliente", texto: "só isso. entrega no Jardim das Flores, pago no pix", hora: "20:15" },
    { tipo: "ferramenta", texto: "IA leu: entrega · Jardim das Flores · Pix" },
    { tipo: "ferramenta", texto: "código: taxa do bairro R$ 6,00 · total R$ 70,90" },
    { tipo: "ia", texto: "Taxa R$ 6,00 · Total R$ 70,90 no Pix. Pedido confirmado! Chega em 40 a 50 min.", hora: "20:15" },
];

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

/* ---------- Ganchos ---------- */

function useNaTela<T extends HTMLElement>() {
    const ref = useRef<T>(null);
    const [naTela, setNaTela] = useState(false);
    const [reduzido, setReduzido] = useState(false);
    useEffect(() => {
        setReduzido(matchMedia("(prefers-reduced-motion: reduce)").matches);
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(([e]) => setNaTela(e.isIntersecting), { threshold: 0.2 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return { ref, naTela, reduzido };
}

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

/* ---------- Zap CRUD ---------- */

export function DemoZap() {
    const { ref, naTela, reduzido } = useNaTela<HTMLElement>();
    const passoZap = usePassos(ZAP.length + 1, 1100, 4200, naTela, reduzido);

    return (
        <article ref={ref} className={styles.demo}>
            <header className={styles.demoCabeca}>
                <span className={styles.demoIcone} style={{ color: "#25D366" }}><SiWhatsapp /></span>
                <div>
                    <h3>Zap CRUD atendendo</h3>
                    <p>A IA entende o cliente. Preço, taxa e total quem calcula é o código, nunca a IA.</p>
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
            <footer className={styles.demoRodape}>Demonstração com loja fictícia. O caminho é o do motor do Zap CRUD.</footer>
        </article>
    );
}

/* ---------- Funcionário Claude ---------- */

export function DemoClaude() {
    const { ref, naTela, reduzido } = useNaTela<HTMLElement>();
    // 0 fila · 1 fazendo · 2 revisou · 3..14 artigos · 15 pronto
    const passoClaude = usePassos(15, 650, 4200, naTela, reduzido);
    const artigosFeitos = Math.max(0, Math.min(12, passoClaude - 2));
    const colunaTarefa = passoClaude === 0 ? 0 : passoClaude >= 15 ? 2 : 1;

    return (
        <article ref={ref} className={styles.demo}>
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
    );
}

/* ---------- Prospecção (LDR) do GV5 Insight ---------- */

const ETAPAS_LDR = [
    { nome: "Google Maps", achou: "4,6 ★ · 312 avaliações · aberto" },
    { nome: "Site", achou: "sem cardápio on-line" },
    { nome: "Instagram", achou: "2,1 mil seguidores · último post há 40 dias" },
    { nome: "iFood · 99Food · Keeta", achou: "só no iFood, nota 4,4, sem combo" },
    { nome: "Cruzando", achou: "Maps forte, Instagram parado" },
    { nome: "Escrevendo e revisando", achou: "card pronto" },
];

export function DemoLdr() {
    const { ref, naTela, reduzido } = useNaTela<HTMLElement>();
    const passo = usePassos(ETAPAS_LDR.length + 1, 1300, 5200, naTela, reduzido);
    const pronto = passo > ETAPAS_LDR.length;

    return (
        <article ref={ref} className={styles.demo}>
            <header className={styles.demoCabeca}>
                <span className={styles.demoIcone} style={{ color: "#D97757" }}><SiClaude /></span>
                <div>
                    <h3>Claude prospectando</h3>
                    <p>Para cada restaurante da lista, investiga e entrega um card. A vendedora só aborda.</p>
                </div>
            </header>

            <div className={styles.palcoLdr}>
                <div className={styles.etapas}>
                    <div className={styles.registroTopo}>
                        <span className={styles.ponto} /> Cantina Exemplo <small>3 de 60</small>
                    </div>
                    <ol>
                        {ETAPAS_LDR.map((e, i) => (
                            <li key={e.nome} className={i < passo ? styles.etapaFeita : i === passo ? styles.etapaAtual : ""}>
                                <strong>{i === 0 && <SiGooglemaps aria-hidden="true" />} {e.nome}</strong>
                                {i < passo && <span>{e.achou}</span>}
                            </li>
                        ))}
                    </ol>
                </div>

                <div className={`${styles.cardLead} ${pronto ? styles.cardLeadPronto : ""}`}>
                    <span className={styles.colunaNome}>Social Selling · leads de entrada</span>
                    <strong>Cantina Exemplo</strong>
                    <b className={styles.prioridade}>Prioridade alta</b>
                    <p><em>Forte:</em> 4,6 no Maps com 312 avaliações.</p>
                    <p><em>Fraco:</em> Instagram parado há 40 dias; fora do 99Food e do Keeta.</p>
                    <p><em>Gancho:</em> &ldquo;Vocês têm 4,6 no Google, mas quem procura no Instagram vê o último post de outubro.&rdquo;</p>
                </div>
            </div>
            <footer className={styles.demoRodape}>Demonstração com restaurante fictício. As etapas e o card são os do sistema.</footer>
        </article>
    );
}
