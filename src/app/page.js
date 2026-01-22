import Hero from "@/componentes/Hero";
// Removemos as importações de Sobre e Habilidades

export default function PaginaInicial() {
    return (
        <main className="h-full w-full">
            <div className="flex flex-col gap-20">
                <Hero />
            </div>
        </main>
    );
}