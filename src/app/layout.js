import { Inter } from "next/font/google";
import "./global.css";
import Cabecalho from "@/componentes/Cabecalho";
import FundoEstelar from "@/componentes/FundoEstelar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "Portfólio",
    description: "Meu portfólio profissional",
};

export default function LayoutRaiz({ children }) {
    return (
        <html lang="pt-BR">
            <body
                className={`${inter.className} bg-[#000000] overflow-y-scroll overflow-x-hidden max-w-[1855px] mx-auto`}
            >
                <FundoEstelar />
                <Cabecalho />
                {children}
            </body>
        </html>
    );
}