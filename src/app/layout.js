import { Inter } from "next/font/google";
import "./global.css";
import Cabecalho from "@/componentes/Cabecalho";
import TransitionEffects from "@/efeitos/TransitionEffects";
import BackgroundWrapper from "@/componentes/BackgroundWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "Daniel Gomes | Full Stack Developer",
    description: "Portfólio profissional de Daniel Gomes",
    // --- CONFIGURAÇÃO BLINDADA DO ÍCONE ---
    icons: {
        icon: '/icons/portfolio.png',      // Caminho: public/icons/portfolio.png
        shortcut: '/icons/portfolio.png',  // Força em alguns navegadores
        apple: '/icons/portfolio.png',     // Força em dispositivos Apple
    },
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    themeColor: "#000000",
};

export default function LayoutRaiz({ children }) {
    return (
        <html lang="pt-BR" className="scroll-smooth">
            <body 
                className={`${inter.className} bg-[#000000] text-white min-h-screen`}
                suppressHydrationWarning={true}
            >
                <BackgroundWrapper />
                <TransitionEffects />
                <Cabecalho />
                {children}
            </body>
        </html>
    );
}