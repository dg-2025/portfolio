"use client";

import React, { useEffect, useState } from "react";
import styles from "./style.module.css";

// TIPAGEM
interface Estrela {
  id: number;
  angulo: number;
  style: React.CSSProperties;
}

const EstrelasCadentes = ({ quantidade = 20 }: { quantidade?: number }) => {
  const [estrelas, setEstrelas] = useState<Estrela[]>([]);

  useEffect(() => {
    const gerarEstrelas = () => {
      const novasEstrelas = Array.from({ length: quantidade }).map((_, i) => {
        return {
          id: i,
          angulo: Math.random() * 360,
          style: {
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
            zIndex: Math.random() > 0.5 ? 10 : 1,
          },
        };
      });
      setEstrelas(novasEstrelas);
    };

    gerarEstrelas();
  }, [quantidade]);

  return (
    <div className={styles.containerEstrelasCadentes}>
      <div className={styles.centroGravitacional}>
        {estrelas.map((estrela) => (
          <div
            key={estrela.id}
            className={styles.trilhoEstrela}
            style={{
              transform: `rotate(${estrela.angulo}deg)`,
              zIndex: estrela.style.zIndex,
            }}
          >
            <div className={styles.estrelaCorpo} style={estrela.style}>
              <div className={styles.rastro}></div>
              <div className={styles.nucleo}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EstrelasCadentes;