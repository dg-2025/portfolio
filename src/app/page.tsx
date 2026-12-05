// src/app/page.tsx

import Hero from "@/components/sections/Hero";
import Sobre from "@/components/sections/Sobre";
import Experiencia from "@/components/sections/Experiencia";
import AgentesEmAcao from "@/components/sections/AgentesEmAcao";
import Tecnologias from "@/components/sections/Tecnologias"; 
import Projetos from "@/components/sections/Projetos";
import Certificados from "@/components/sections/Certificados";
import Contato from "@/components/sections/Contato";

export default function PaginaInicial() {
    return (
        <main style={{ height: '100%', width: '100%' }}>
            {/* Padding global de 10px aplicado via classe */}
            <div className="padding-global" style={{ display: 'flex', flexDirection: 'column' }}>
                <Hero />
                <Sobre />
                <Experiencia />
                <AgentesEmAcao />
                <Tecnologias />
                <Projetos />
                <Certificados />
                <Contato />
            </div>
        </main>
    );
}