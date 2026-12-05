// /na-pratica (E-02/S11): a seção "Agentes em ação" sozinha, para mandar por link.
import type { Metadata } from "next";
import Link from "next/link";
import AgentesEmAcao from "@/components/sections/AgentesEmAcao";

export const metadata: Metadata = {
    title: "Agentes de IA na prática | Daniel Gomes",
    description: "Veja os agentes de IA do Daniel trabalhando: o Zap CRUD atendendo no WhatsApp e o funcionário de IA da GV5 publicando 12 artigos em 14 minutos.",
    alternates: { canonical: "/na-pratica" },
    openGraph: {
        title: "Agentes de IA na prática | Daniel Gomes",
        description: "O Zap CRUD atendendo no WhatsApp e o funcionário de IA da GV5 trabalhando sozinho.",
        url: "/na-pratica",
        locale: "pt_BR",
        type: "website",
        images: [{ url: "/img-projetos/zap-crud.webp" }],
    },
};

export default function PaginaNaPratica() {
    return (
        <div style={{ paddingTop: "var(--altura-cabecalho)" }}>
            <AgentesEmAcao />
            <p style={{ position: "relative", zIndex: 20, textAlign: "center", paddingBottom: "var(--espaco-9)" }}>
                <Link href="/#projetos" style={{ color: "var(--cor-texto-2)" }}>Ver todos os projetos →</Link>
            </p>
        </div>
    );
}
