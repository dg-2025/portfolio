// src/app/page.tsx

import Hero from "@/components/sections/Hero";
import Sobre from "@/components/sections/Sobre";
import Tecnologias from "@/components/sections/Tecnologias"; 
import Projetos from "@/components/sections/Projetos";
import Contato from "@/components/sections/Contato";

export default function PaginaInicial() {
    return (
        <main style={{ height: '100%', width: '100%' }}>
            {/* MUDANÇA CRÍTICA: Removido espaçamentos. 
                Para o Scroll Snap funcionar, não pode haver espaço vazio entre os blocos.
                O padding interno de cada componente cuidará do visual.
            */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <Hero />
                <Sobre />
                <Tecnologias />
                <Projetos />
                <Contato />
            </div>
        </main>
    );
}