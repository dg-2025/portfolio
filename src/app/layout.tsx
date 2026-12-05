import { Inter } from "next/font/google";
import "./global.css";
import Cabecalho from "@/components/layout/Cabecalho";
import TransitionEffects from "@/components/effects/TransitionEffects";
import BackgroundWrapper from "@/components/effects/BackgroundWrapper";

const inter = Inter({ subsets: ["latin"], variable: "--fonte-inter" });

export const metadata = {
    title: "Daniel Gomes | Engenheiro de Software · Agentes de IA e Automação",
    description: "Daniel Gomes, engenheiro de software. Construo o sistema completo de uma empresa e coloco agentes de IA trabalhando dentro dele: atendimento no WhatsApp, tarefas, conteúdo e operação. Criador do Zap CRUD.",
    metadataBase: new URL("https://daniel-gomes.vercel.app"),
    openGraph: {
        title: "Daniel Gomes | Engenheiro de Software · Agentes de IA e Automação",
        description: "Sistemas completos e agentes de IA que executam o trabalho. Criador do Zap CRUD.",
        url: "https://daniel-gomes.vercel.app",
        locale: "pt_BR",
        type: "website",
    },
    icons: {
        icon: '/icons/portfolio.png',      
    },
};

// Next.js 14+ usa viewport como objeto separado ou via metadata
export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    themeColor: "#000000",
};

export default function LayoutRaiz({ children }: { children: React.ReactNode }) {
    return (
        <html lang="pt-BR" className="barra-rolagem-oculta">
            <body className={`${inter.className} ${inter.variable}`}>
                {/* Background fixo que não renderiza novamente */}
                <BackgroundWrapper />
                <TransitionEffects />
                <Cabecalho />
                <main>{children}</main>
            </body>
        </html>
    );
}