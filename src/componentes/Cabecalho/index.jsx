import React from "react";
import Image from "next/image";
import "./style.css";

const Cabecalho = () => {
    const REDES_SOCIAIS = [
        {
            nome: "Linkedin",
            src: "/linkedin.svg",
            link: "https://www.linkedin.com/in/daniel-gomes-fullstack/",
        },
        {
            nome: "Github",
            src: "/github.svg",
            link: "https://github.com/dg-2025",
        },
    ];

    return (
        <nav className="container-cabecalho">
            <div className="conteudo-cabecalho">
                <a href="#inicio" className="container-logo">
                    <Image
                        src="/icons/logo.png"
                        alt="Logotipo"
                        width={50}
                        height={50}
                        className="logo-imagem"
                    />
                    <span className="logo-texto">
                        Daniel Gomes
                    </span>
                </a>

                <div className="container-sociais">
                    {REDES_SOCIAIS.map((redeSocial) => (
                        <a
                            href={redeSocial.link}
                            key={redeSocial.nome}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Image
                                src={`/icons${redeSocial.src}`}
                                alt={redeSocial.nome}
                                width={24}
                                height={24}
                                className="icone-social"
                            />
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Cabecalho;