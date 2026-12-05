// Print do projeto dentro de uma janela de navegador (barra com 3 pontos e o endereço).
import Image from "next/image";
import type { Projeto } from "@/conteudo/projetos";
import styles from "./style.module.css";

const endereco = (p: Projeto) =>
    p.linkNoAr ? new URL(p.linkNoAr).hostname.replace(/^www\./, "") : `daniel-gomes.vercel.app/projetos/${p.slug}`;

export default function MolduraNavegador({ projeto, tamanhos, prioridade = false }: { projeto: Projeto; tamanhos: string; prioridade?: boolean }) {
    return (
        <div className={styles.moldura}>
            <div className={styles.barra} aria-hidden="true">
                <i /><i /><i />
                <span>{endereco(projeto)}</span>
            </div>
            <div className={styles.tela}>
                <Image src={projeto.imagem} alt={`Tela do ${projeto.nome}`} fill sizes={tamanhos} priority={prioridade} />
            </div>
        </div>
    );
}
