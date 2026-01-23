"use client";

import React, { useEffect, useState } from "react";
import "./style.css";

const EstrelasCadentes = () => {
  const [estrelas, setEstrelas] = useState([]);

  useEffect(() => {
    const gerarEstrelas = () => {
      // Cria 20 estrelas
      const novasEstrelas = Array.from({ length: 20 }).map((_, i) => {
        return {
          id: i,
          // Rotação aleatória (de onde ela vem)
          angulo: Math.random() * 360,
          style: {
            // Delay aleatório (agora menor, para aparecerem logo)
            animationDelay: `${Math.random() * 3}s`,
            // Duração da viagem até o buraco negro
            animationDuration: `${2 + Math.random() * 3}s`,
            // Z-index: algumas na frente, outras atrás
            zIndex: Math.random() > 0.5 ? 10 : 1,
          },
        };
      });
      setEstrelas(novasEstrelas);
    };

    gerarEstrelas();
  }, []);

  return (
    <div className="container-estrelas-cadentes">
      {/* Ponto central que alinha com o vídeo */}
      <div className="centro-gravitacional">
        
        {/* SE PRECISAR VER O CENTRO, DESCOMENTE A LINHA ABAIXO: */}
        {/* <div className="debug-ponto"></div> */}

        {estrelas.map((estrela) => (
          <div
            key={estrela.id}
            className="trilho-estrela"
            style={{
              transform: `rotate(${estrela.angulo}deg)`,
              zIndex: estrela.style.zIndex,
            }}
          >
            <div className="estrela-corpo" style={estrela.style}>
              <div className="rastro"></div>
              <div className="nucleo"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EstrelasCadentes;