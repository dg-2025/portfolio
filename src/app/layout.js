import { Inter } from "next/font/google";
import "./global.css";
import Cabecalho from "@/componentes/Cabecalho";
import FundoEstelar from "@/componentes/FundoEstelar";
import EstrelasCadentes from "@/componentes/EstrelasCadentes";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "Daniel Gomes | Full Stack Developer",
    description: "Portfólio profissional de Daniel Gomes",
};

export default function LayoutRaiz({ children }) {
    return (
        <html lang="pt-BR" className="scroll-smooth">
            {/* ADICIONADO: suppressHydrationWarning (para corrigir aquele erro da extensão) */}
            <body 
                 className={`${inter.className} bg-[#000000] text-white min-h-screen`}
    suppressHydrationWarning={true}
            >
                <FundoEstelar />
                <EstrelasCadentes />
                
                <Cabecalho />
                {children}
            </body>
        </html>
    );
}