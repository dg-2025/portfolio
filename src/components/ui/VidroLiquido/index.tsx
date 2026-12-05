"use client";
import { useEffect, useId, useRef, type ButtonHTMLAttributes, type PointerEvent } from "react";
import styles from "./style.module.css";

// Portfólio (E-01/S09): igual ao aprovado no Guia, mais `elemento="div"` para servir de moldura de um grupo
// de links (o menu), já que link dentro de <button> não é HTML válido. A lente e a água são as mesmas.
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** "button" (padrão) ou "div" (moldura de vidro para conteúdo interativo, como o menu) */
  elemento?: "button" | "div";
  /** Classe extra do miolo (o rótulo), para arrumar o conteúdo dentro do vidro */
  classeRotulo?: string;
  /** Quanto a borda da lente entorta o fundo, em px */
  forca?: number;
  /** Separação de cor na borda (0 = sem aberração) */
  aberracao?: number;
  /** Quanto a onda dura (mais perto de 1 = dura mais) */
  amortece?: number;
  /** Quanto a onda entorta o fundo */
  ganho?: number;
  /** Brilho do reflexo nas cristas */
  luz?: number;
}

const NS = "http://www.w3.org/2000/svg";

// Distância até a borda da pílula (negativa dentro)
function sdf(x: number, y: number, w: number, h: number) {
  const r = h / 2;
  const qx = Math.abs(x - w / 2) - (w / 2 - r);
  const qy = Math.abs(y - h / 2) - (h / 2 - r);
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

// backdrop-filter: url(#...) só funciona em navegador Chromium (Chrome, Edge, Opera, Electron).
function suportaRefracao() {
  return "chrome" in window && !/Firefox/.test(navigator.userAgent);
}

export default function VidroLiquido({
  forca = 90,
  aberracao = 6,
  amortece = 0.982,
  ganho = 0.55,
  luz = 2.2,
  elemento = "button",
  classeRotulo = "",
  className = "",
  children,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  onPointerDown,
  style,
  type = "button",
  ...resto
}: Props) {
  // useId traz caracteres que quebram url(#...): fica só letra, número, - e _
  const id = `vidro-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const botaoRef = useRef<HTMLButtonElement & HTMLDivElement>(null);
  const reflexoRef = useRef<HTMLCanvasElement>(null);
  // pingar(px, py, raio, força) fica aqui depois que o efeito monta
  const pingarRef = useRef<((px: number, py: number, raio: number, f: number) => void) | null>(null);
  const ultimoRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const botao = botaoRef.current;
    const reflexo = reflexoRef.current;
    if (!botao || !reflexo || !suportaRefracao()) return;
    const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, SW = 0, SH = 0;
    let lenteX = new Float32Array(0), lenteY = new Float32Array(0);
    let atual = new Float32Array(0), anterior = new Float32Array(0);
    let gx = new Float32Array(0), gy = new Float32Array(0);
    let mascara = new Uint8Array(0);
    let mapaCanvas: HTMLCanvasElement | null = null;
    let mapaCtx: CanvasRenderingContext2D | null = null;
    let mapaImg: ImageData | null = null;
    let refCtx: CanvasRenderingContext2D | null = null;
    let refImg: ImageData | null = null;
    let svg: SVGSVGElement | null = null;
    let feImg: SVGFEImageElement | null = null;
    let rodando = false;
    let quadroId = 0;

    function preparar() {
      W = botao!.offsetWidth;
      H = botao!.offsetHeight;
      if (!W || !H) return false;
      SW = Math.ceil(W / 2);
      SH = Math.ceil(H / 2);

      // Lente convexa: a borda puxa o fundo pra dentro
      lenteX = new Float32Array(W * H);
      lenteY = new Float32Array(W * H);
      const curva = H * 0.42;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const d = -sdf(x + 0.5, y + 0.5, W, H);
        if (d > 0 && d < curva) {
          const nx = sdf(x + 1.5, y + 0.5, W, H) - sdf(x - 0.5, y + 0.5, W, H);
          const ny = sdf(x + 0.5, y + 1.5, W, H) - sdf(x + 0.5, y - 0.5, W, H);
          const len = Math.hypot(nx, ny) || 1;
          const t = 1 - d / curva;
          const mag = 1 - Math.sqrt(1 - t * t); // perfil de superfície circular
          lenteX[y * W + x] = (nx / len) * mag;
          lenteY[y * W + x] = (ny / len) * mag;
        }
      }

      // Grade da água (meia resolução), só dentro da pílula: a borda reflete a onda
      atual = new Float32Array(SW * SH);
      anterior = new Float32Array(SW * SH);
      gx = new Float32Array(SW * SH);
      gy = new Float32Array(SW * SH);
      mascara = new Uint8Array(SW * SH);
      for (let y = 1; y < SH - 1; y++) for (let x = 1; x < SW - 1; x++)
        mascara[y * SW + x] = sdf(x * 2 + 1, y * 2 + 1, W, H) < -2 ? 1 : 0;

      mapaCanvas = document.createElement("canvas");
      mapaCanvas.width = W;
      mapaCanvas.height = H;
      mapaCtx = mapaCanvas.getContext("2d");
      mapaImg = mapaCtx?.createImageData(W, H) ?? null;

      reflexo!.width = SW;
      reflexo!.height = SH;
      refCtx = reflexo!.getContext("2d");
      refImg = refCtx?.createImageData(SW, SH) ?? null;
      return !!(mapaCtx && mapaImg && refCtx && refImg);
    }

    function montarFiltro() {
      if (botao!.offsetWidth === W && botao!.offsetHeight === H) return;
      if (!preparar()) return;
      svg?.remove();
      const reg = `x="0" y="0" width="${W}" height="${H}"`;
      svg = document.createElementNS(NS, "svg");
      svg.setAttribute("class", styles.filtroEscondido);
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = `
      <filter id="${id}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB" ${reg}>
        <feGaussianBlur in="SourceGraphic" stdDeviation="0.5" result="fonte"/>
        <feImage preserveAspectRatio="none" result="mapa" ${reg}/>
        <feDisplacementMap in="fonte" in2="mapa" scale="${-forca}" xChannelSelector="R" yChannelSelector="G" result="dR"/>
        <feColorMatrix in="dR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r"/>
        <feDisplacementMap in="fonte" in2="mapa" scale="${-forca + aberracao}" xChannelSelector="R" yChannelSelector="G" result="dG"/>
        <feColorMatrix in="dG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g"/>
        <feDisplacementMap in="fonte" in2="mapa" scale="${-forca + aberracao * 2}" xChannelSelector="R" yChannelSelector="G" result="dB"/>
        <feColorMatrix in="dB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b"/>
        <feBlend in="r" in2="g" mode="screen" result="rg"/>
        <feBlend in="rg" in2="b" mode="screen" result="rgb"/>
        <feColorMatrix in="rgb" type="saturate" values="1.25"/>
      </filter>`;
      document.body.appendChild(svg);
      feImg = svg.querySelector("feImage");
      botao!.dataset.refracao = "on";
      botao!.style.backdropFilter = `url(#${id})`;
      desenhar();
    }

    // Um passo da equação de onda: cada ponto puxa a média dos vizinhos
    function simular() {
      let e = 0;
      for (let y = 1; y < SH - 1; y++) {
        const l = y * SW;
        for (let x = 1; x < SW - 1; x++) {
          const i = l + x;
          if (!mascara[i]) { anterior[i] = 0; continue; }
          let v = (atual[i - 1] + atual[i + 1] + atual[i - SW] + atual[i + SW]) * 0.5 - anterior[i];
          v *= amortece;
          anterior[i] = v;
          e += v < 0 ? -v : v;
        }
      }
      const t = atual; atual = anterior; anterior = t;
      return e / (SW * SH);
    }

    function desenhar() {
      if (!refCtx || !refImg || !mapaCtx || !mapaImg || !mapaCanvas || !feImg) return;
      // Inclinação da superfície + reflexo da luz (vem de cima à esquerda)
      const rd = refImg.data;
      for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) {
        const i = y * SW + x;
        if (!mascara[i]) { gx[i] = gy[i] = 0; rd[i * 4 + 3] = 0; continue; }
        const sx = atual[i + 1] - atual[i - 1];
        const sy = atual[i + SW] - atual[i - SW];
        gx[i] = sx; gy[i] = sy;
        const brilho = Math.max(0, -(sx + sy) * luz);
        const a = Math.min(1, brilho * brilho * 1.6);
        rd[i * 4] = 230; rd[i * 4 + 1] = 245; rd[i * 4 + 2] = 255;
        rd[i * 4 + 3] = a * 255;
      }
      refCtx.putImageData(refImg, 0, 0);

      // Mapa final = lente + ondas (interpolado da grade pro tamanho real)
      const md = mapaImg.data;
      for (let y = 0; y < H; y++) {
        const fy = Math.min(y / 2, SH - 1.001), y0 = fy | 0, ty = fy - y0;
        for (let x = 0; x < W; x++) {
          const fx = Math.min(x / 2, SW - 1.001), x0 = fx | 0, tx = fx - x0;
          const a = y0 * SW + x0, b = a + 1, c = a + SW, d = c + 1;
          const wx = (gx[a] * (1 - tx) + gx[b] * tx) * (1 - ty) + (gx[c] * (1 - tx) + gx[d] * tx) * ty;
          const wy = (gy[a] * (1 - tx) + gy[b] * tx) * (1 - ty) + (gy[c] * (1 - tx) + gy[d] * tx) * ty;
          const p = y * W + x, k = p * 4;
          const dx = Math.max(-1, Math.min(1, lenteX[p] + wx * ganho));
          const dy = Math.max(-1, Math.min(1, lenteY[p] + wy * ganho));
          md[k] = 128 + dx * 127; md[k + 1] = 128 + dy * 127; md[k + 2] = 128; md[k + 3] = 255;
        }
      }
      mapaCtx.putImageData(mapaImg, 0, 0);
      feImg.setAttribute("href", mapaCanvas.toDataURL());
    }

    function quadro() {
      let energia = simular();
      energia = Math.max(energia, simular()); // 2 passos por quadro: onda mais rápida
      desenhar();
      if (energia > 0.0004) quadroId = requestAnimationFrame(quadro);
      else { atual.fill(0); anterior.fill(0); desenhar(); rodando = false; quadroId = 0; }
    }

    // Pingo na água: afunda a superfície num círculo suave
    function pingar(px: number, py: number, raio: number, f: number) {
      if (!atual.length) return;
      const b = botao!.getBoundingClientRect();
      const cx = ((px - b.left) / b.width) * SW;
      const cy = ((py - b.top) / b.height) * SH;
      const r2 = raio * raio;
      for (let y = Math.max(1, (cy - raio) | 0); y <= Math.min(SH - 2, (cy + raio + 1) | 0); y++)
        for (let x = Math.max(1, (cx - raio) | 0); x <= Math.min(SW - 2, (cx + raio + 1) | 0); x++) {
          const d2 = (x - cx) ** 2 + (y - cy) ** 2;
          if (d2 < r2 && mascara[y * SW + x])
            atual[y * SW + x] -= (f * (Math.cos((Math.PI * Math.sqrt(d2)) / raio) + 1)) / 2;
        }
      if (!rodando) { rodando = true; quadroId = requestAnimationFrame(quadro); }
    }

    montarFiltro();
    const ro = new ResizeObserver(montarFiltro);
    ro.observe(botao);
    pingarRef.current = reduzido ? null : pingar;

    return () => {
      ro.disconnect();
      if (quadroId) cancelAnimationFrame(quadroId);
      svg?.remove();
      pingarRef.current = null;
      botao.style.backdropFilter = "";
      delete botao.dataset.refracao;
    };
  }, [id, forca, aberracao, amortece, ganho, luz]);

  function aoEntrar(e: PointerEvent<HTMLElement>) {
    pingarRef.current?.(e.clientX, e.clientY, 5, 2.2);
    ultimoRef.current = { x: e.clientX, y: e.clientY };
    onPointerEnter?.(e as PointerEvent<HTMLButtonElement>);
  }

  function aoSair(e: PointerEvent<HTMLElement>) {
    pingarRef.current?.(e.clientX, e.clientY, 4, 1.2);
    ultimoRef.current = null;
    onPointerLeave?.(e as PointerEvent<HTMLButtonElement>);
  }

  function aoApertar(e: PointerEvent<HTMLElement>) {
    pingarRef.current?.(e.clientX, e.clientY, 7, 5);
    onPointerDown?.(e as PointerEvent<HTMLButtonElement>);
  }

  function aoMover(e: PointerEvent<HTMLElement>) {
    // Rastro: quanto mais rápido o mouse, mais forte a onda
    const u = ultimoRef.current;
    if (u) {
      const v = Math.min(Math.hypot(e.clientX - u.x, e.clientY - u.y), 30);
      if (v > 0.5) pingarRef.current?.(e.clientX, e.clientY, 3, 0.12 + v * 0.05);
    }
    ultimoRef.current = { x: e.clientX, y: e.clientY };
    // Brilho que segue o ponteiro
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - b.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - b.top}px`);
    onPointerMove?.(e as PointerEvent<HTMLButtonElement>);
  }

  const miolo = (
    <>
      <canvas ref={reflexoRef} className={styles.reflexo} aria-hidden="true" />
      <span className={`${styles.rotulo} ${classeRotulo}`}>{children}</span>
    </>
  );

  if (elemento === "div") {
    return (
      <div
        ref={botaoRef}
        data-vidro=""
        className={`${styles.vidro} ${styles.moldura} ${className}`}
        style={style}
        onPointerEnter={aoEntrar}
        onPointerLeave={aoSair}
        onPointerDown={aoApertar}
        onPointerMove={aoMover}
      >
        {miolo}
      </div>
    );
  }

  return (
    <button
      ref={botaoRef}
      type={type}
      data-vidro=""
      className={`${styles.vidro} ${className}`}
      style={style}
      onPointerEnter={aoEntrar}
      onPointerLeave={aoSair}
      onPointerDown={aoApertar}
      onPointerMove={aoMover}
      {...resto}
    >
      {miolo}
    </button>
  );
}
