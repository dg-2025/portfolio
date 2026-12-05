"use client";

// Compartilha o link da página (menu do celular) ou copia para a área de transferência.
import { useState } from "react";

export default function BotaoCompartilhar({ titulo, className }: { titulo: string; className?: string }) {
    const [copiado, setCopiado] = useState(false);

    const compartilhar = async () => {
        const url = window.location.href;
        if (navigator.share) {
            try { await navigator.share({ title: titulo, url }); } catch { /* fechou o menu */ }
            return;
        }
        await navigator.clipboard.writeText(url);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
    };

    return (
        <button type="button" onClick={compartilhar} className={className}>
            {copiado ? "Link copiado ✓" : "Copiar link"}
        </button>
    );
}
