import { Inter } from "next/font/google";
import "./global.css";
import Cabecalho from "@/components/layout/Cabecalho";
import TransitionEffects from "@/components/effects/TransitionEffects";
import BackgroundWrapper from "@/components/effects/BackgroundWrapper";

const inter = Inter({ subsets: ["latin"], variable: "--fonte-inter" });

export const metadata = {
    title: "Daniel Gomes | Software Engineer & Full Stack Developer",
    description: "Portfólio profissional de Daniel Gomes. Engenheiro de Software especializado no desenvolvimento de soluções digitais escaláveis, seguras e orientadas a resultados.",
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