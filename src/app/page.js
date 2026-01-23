import Hero from "@/componentes/Hero";
import Sobre from "@/componentes/Sobre";
import Tecnologias from "@/componentes/Tecnologias"; 
import Projetos from "@/componentes/Projetos";
import Contato from "@/componentes/Contato";

export default function PaginaInicial() {
    return (
        <main className="h-full w-full">
            {/* MUDANÇA CRÍTICA: Removido 'gap-8 md:gap-12' 
                Para o Scroll Snap funcionar, não pode haver espaço vazio entre os blocos.
                O padding interno de cada componente cuidará do visual.
            */}
            <div className="flex flex-col">
                <Hero />
                <Sobre />
                <Tecnologias />
                <Projetos />
                <Contato />
            </div>
        </main>
    );
}