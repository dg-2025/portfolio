import type { MetadataRoute } from "next";
import { PROJETOS } from "@/conteudo/projetos";

const SITE = "https://daniel-gomes.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: SITE, changeFrequency: "monthly", priority: 1 },
        { url: `${SITE}/na-pratica`, changeFrequency: "monthly", priority: 0.8 },
        ...PROJETOS.map((p) => ({
            url: `${SITE}/projetos/${p.slug}`,
            changeFrequency: "monthly" as const,
            priority: p.principal ? 0.8 : 0.5,
        })),
    ];
}
