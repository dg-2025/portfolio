// Vitrine de projetos (E-02, refeita na E-03): fonte única da seção Projetos da home e das páginas /projetos/[slug].
// Só projeto real e no ar (conferido em 05/12/2026 no GitHub, na Vercel da GV5 e nas pastas do computador).
// Toda imagem é print de verdade do projeto (nada gerado por IA). Nada de dado de cliente (D-04).

export type Categoria = "produto" | "sistema" | "site";

export interface Projeto {
    slug: string;
    nome: string;
    /** Uma linha: o que é. Vai no card, no título da página e no Open Graph. */
    resumo: string;
    categoria: Categoria;
    /** Rótulo curto acima do nome (ex.: "Produto meu · em produção"). */
    selo: string;
    /** Print real do projeto, 1600x900. */
    imagem: string;
    /** Logo oficial do projeto, tirada do próprio repositório. */
    logo?: string;
    linkNoAr?: string;
    linkCodigo?: string;
    stack: string[];
    numeros?: { valor: string; rotulo: string }[];
    problema: string;
    construi: string[];
    comoFunciona?: string[];
    /** Animações que mostram o projeto rodando (dados fictícios, identificadas como demonstração). */
    demos?: "claude"[];
    /** Vídeos em formato de celular (E-05): gravados no ar, ou telas recriadas com dados fictícios quando o sistema tem dado de cliente. */
    videos?: { src: string; capa: string; titulo: string; legenda: string }[];
    /** Os principais aparecem grandes na vitrine. */
    principal?: boolean;
}

export const PROJETOS: Projeto[] = [
    /* ---------- Produtos e agentes de IA ---------- */
    {
        slug: "zap-crud",
        nome: "Zap CRUD",
        resumo: "Atendente de IA no WhatsApp que fecha o pedido sozinho. A IA entende o cliente; o preço, o frete e o total saem do código, nunca da IA.",
        categoria: "produto",
        selo: "Produto meu · em produção",
        imagem: "/img-projetos/zap-crud.webp",
        logo: "/logos/zap-crud.png",
        linkNoAr: "https://www.zapcrud.com.br",
        stack: ["Go", "Claude", "OpenAI", "Next.js 16", "Supabase", "whatsmeow", "Fly.io"],
        numeros: [
            { valor: "52", rotulo: "pedidos numa noite, numa pizzaria" },
            { valor: "1,2 s", rotulo: "de resposta (mediana)" },
            { valor: "1.569", rotulo: "testes em Go" },
        ],
        problema:
            "Pizzaria perde pedido no WhatsApp no pico da noite: ninguém responde a tempo, e quando responde erra o preço, esquece a borda ou a taxa. E robô com IA solto inventa preço e produto que não existe.",
        construi: [
            "Motor em Go que atende várias empresas ao mesmo tempo (100 conversas no total, 12 por empresa), juntando as mensagens que o cliente manda em rajada antes de responder.",
            "A IA só preenche uma ficha: itens, tamanho, meio a meio, adicionais, entrega, endereço, pagamento. Quem confere no cardápio e calcula frete, promoção, cupom, troco e total é o código.",
            "Resumo com assinatura: se o pedido ou o cardápio mudar, o resumo aparece de novo antes do \"sim\". O pedido é gravado numa transação com chave que impede duplicar.",
            "Painel em Next.js com Kanban de pedidos em tempo real, modo TV, impressão de comanda, atendente que assume a conversa e devolve ao robô, e editor visual do robô com simulador.",
            "Multiempresa de verdade: isolamento na API e no banco (RLS), permissões por usuário e agência revendendo com a própria marca.",
            "112 conversas reais viraram roteiros de teste que vão do \"oi\" ao pedido fechado e rodam a cada versão.",
        ],
        comoFunciona: [
            "O cliente manda \"boa noite, quero uma grande meio calabresa meio frango\" no WhatsApp da loja.",
            "O motor espera ele terminar de digitar, junta as mensagens e manda para a IA com o cardápio da loja.",
            "A IA devolve a ficha. O código confere cada item no cadastro e, se faltar tamanho ou sabor, pergunta com as opções reais.",
            "O código calcula a taxa do bairro, a promoção e o total, e mostra o resumo oficial.",
            "Com o \"sim\", o pedido entra no Kanban do painel na hora. Ao mudar o status, o cliente recebe o aviso no WhatsApp.",
        ],
        videos: [
            {
                src: "/videos/zap-pedido.mp4",
                capa: "/videos/zap-pedido.jpg",
                titulo: "Do oi ao pedido",
                legenda: "Três mensagens viram um pedido: a IA só preenche a ficha; o código confere o cardápio, soma a taxa do bairro e fecha o total.",
            },
            {
                src: "/videos/zap-painel.mp4",
                capa: "/videos/zap-painel.jpg",
                titulo: "Caiu no painel",
                legenda: "O pedido entra no Kanban ao vivo e, a cada mudança de status, a cliente recebe o aviso no WhatsApp.",
            },
        ],
        principal: true,
    },
    {
        slug: "gv5-insight",
        nome: "GV5 Insight",
        resumo: "O sistema inteiro de uma agência, com o Claude como funcionário: tem conta, pega tarefa da fila, prospecta restaurantes, escreve e publica no blog.",
        categoria: "produto",
        selo: "Sistema da GV5 Assessoria · em uso",
        imagem: "/img-projetos/gv5-insight-blog.webp",
        logo: "/logos/gv5.svg",
        linkNoAr: "https://gv5-insight.vercel.app/blog",
        stack: ["Next.js 16", "React 19", "Supabase", "Claude Code", "MCP", "Electron", "Playwright"],
        numeros: [
            { valor: "28", rotulo: "ferramentas MCP próprias" },
            { valor: "54", rotulo: "telas" },
            { valor: "443", rotulo: "commits" },
        ],
        problema:
            "A agência rodava em planilha, grupo de WhatsApp e cinco ferramentas. Prospectar restaurante tomava a manhã da vendedora (abrir Maps, Instagram, iFood, um por um), e o trabalho repetitivo (artigo, relatório, Google Maps dos clientes) comia o dia da equipe.",
        construi: [
            "O painel da agência: CRM e funil, vendas, financeiro, tarefas em Kanban entre áreas, social media, tráfego, relatórios e o painel de cada cliente com blog próprio.",
            "O Claude como membro da equipe: conta própria, fila de tarefas por prioridade (urgente, hora marcada, prazo), caderno com o que a equipe já aprendeu e conversa nova a cada tarefa.",
            "Prospecção (LDR): para cada restaurante de uma lista, o Claude confere no Google Maps, analisa site, Instagram, iFood, 99Food e Keeta, cruza as informações e entrega um card com pontos fortes, pontos fracos e ganchos de abordagem. A vendedora só aborda.",
            "Blog: lê os posts anteriores para não repetir assunto, escreve, desenha a capa (SVG 1200×630 virando PNG) e publica na hora.",
            "Conector MCP próprio com OAuth e 28 ferramentas: blog, tarefas, contratos, relatórios, carteiras de clientes, social selling.",
            "App de desktop (Electron) com navegador embutido por cliente, que o Claude controla por Playwright, e supervisão: navegador ao vivo, assumir e devolver com recado, parada com senha.",
        ],
        comoFunciona: [
            "Alguém da equipe cria a tarefa e coloca o Claude como responsável (ou pede no chat: \"roda a LDR às 23h\").",
            "O app pega a próxima da fila e abre uma conversa nova do Claude com a tarefa e o caderno da equipe.",
            "Ele trabalha pelas telas do painel e pelo navegador, como uma pessoa, e a cada 15 s o andamento aparece no painel.",
            "Se cair, ele retoma de onde parou; se bater o limite de uso, espera e volta sozinho; se precisar de gente (SMS, captcha), trava a tarefa e pede no chat.",
            "No fim, conclui a tarefa, avisa no chat e anota no caderno o caminho que descobriu.",
        ],
        videos: [
            {
                src: "/videos/gv5-ldr.mp4",
                capa: "/videos/gv5-ldr.jpg",
                titulo: "Claude prospectando",
                legenda: "Pesquisa cada restaurante no Maps, site, Instagram e deliveries, descarta quem fechou e entrega o lead com prioridade e ganchos.",
            },
            {
                src: "/videos/gv5-blog.mp4",
                capa: "/videos/gv5-blog.jpg",
                titulo: "Claude no blog",
                legenda: "Um pedido no chat vira tarefa: lê os posts anteriores, escreve, desenha a capa, publica e responde com o endereço.",
            },
        ],
        demos: ["claude"],
        principal: true,
    },
    {
        slug: "direcionado",
        nome: "Direcionado",
        resumo: "29 anos de Enem quebrados questão por questão, e cada questão ligada ao padrão que resolve ela, com a conta em estilo caderno.",
        categoria: "produto",
        selo: "Produto meu · em construção",
        imagem: "/img-projetos/direcionado.webp",
        logo: "/logos/direcionado.svg",
        linkNoAr: "https://direcionado.vercel.app",
        stack: ["Next.js 16", "React 19", "Python", "PyMuPDF", "KaTeX", "TypeScript"],
        numeros: [
            { valor: "29", rotulo: "anos de Enem (1998–2026)" },
            { valor: "7.621", rotulo: "questões extraídas" },
            { valor: "68", rotulo: "padrões de resolução no ar" },
        ],
        problema:
            "As questões de provas antigas ficam espalhadas por ano e nunca agrupadas pelo jeito de resolver. O aluno refaz prova inteira sem perceber que a mesma ideia (média, razão, leitura de gráfico) cai todo ano.",
        construi: [
            "Extrator próprio em Python que lê os PDFs oficiais do Inep letra por letra, sem OCR: coluna dupla, negrito, expoente, frações e raízes desenhadas viram LaTeX, tabelas viram Markdown e figuras viram recorte.",
            "Auditoria automática que compara o texto extraído com o PDF palavra por palavra (no Enem 2024 regular, nenhuma palavra faltou).",
            "86 cadernos de prova, de 1998 a 2026, com 5.954 figuras e gráficos recortados.",
            "Resoluções de Matemática em estilo caderno, cada uma ligada a um assunto e a um padrão com a fórmula geral, e conferidas contra o gabarito oficial por script.",
            "Navegação por prova (ano → dia → questão) e por assunto (matéria → assunto → padrão → questões de todos os anos).",
        ],
        comoFunciona: [
            "O aluno abre a prova (ex.: Enem 2024, 2º dia) e escolhe a questão.",
            "Marca a alternativa e confere na hora.",
            "Em \"Ver resposta\" abre o caderno: o padrão, os passos, as fórmulas e a letra certa circulada.",
            "Em \"Mais questões de Estatística\" vê as questões de outros anos que se resolvem do mesmo jeito.",
        ],
        videos: [
            {
                src: "/videos/direcionado-provas.mp4",
                capa: "/videos/direcionado-provas.jpg",
                titulo: "Da prova à conta",
                legenda: "Enem 2024, 2º dia, questão 137: responde, acerta e abre o caderno com a resolução.",
            },
            {
                src: "/videos/direcionado-padrao.mp4",
                capa: "/videos/direcionado-padrao.jpg",
                titulo: "Um padrão, vários anos",
                legenda: "Matemática → Estatística: o padrão \"média aritmética\" com a fórmula e as questões de 2022 a 2024.",
            },
        ],
        principal: true,
    },
    {
        slug: "torda",
        nome: "Torda",
        resumo: "Editor de código que comanda agentes de IA, com navegador logado e vários agentes em paralelo. Este portfólio foi feito nele.",
        categoria: "produto",
        selo: "Ferramenta minha · uso diário",
        imagem: "/img-projetos/torda-app.webp",
        logo: "/logos/torda.svg",
        stack: ["Electron", "TypeScript", "Claude Code", "MCP", "Monaco"],
        problema:
            "Trabalhar com agente de IA no terminal comum é cego: ele não vê o site, não entra nas contas e só faz uma coisa por vez. Eu queria o agente usando o computador como eu uso.",
        construi: [
            "A organização do VS Code (pastas, abas, Ctrl+P, busca, terminal) com o Claude Code no chat ao lado.",
            "Um navegador embutido, já logado nas minhas contas, que o agente controla por MCP: lê a página, clica, digita, tira print.",
            "Caderno de sites: o agente anota como fez algo num site e a anotação volta quando ele abre o site de novo.",
            "Tela de agentes: vários trabalhando em paralelo, cada um com a sua aba e o seu card.",
        ],
        comoFunciona: [
            "Eu peço a tarefa no chat.",
            "O agente lê o projeto, abre o navegador se precisar e executa.",
            "Tarefas grandes viram vários agentes em paralelo, cada um num card.",
            "Eu acompanho tudo na tela e intervenho quando quero.",
        ],
        principal: true,
    },
    {
        slug: "animaqui",
        nome: "Animaqui",
        resumo: "Laboratório de componentes web: navega, testa e copia seções e lojas inteiras em HTML, CSS e JS puros.",
        categoria: "produto",
        selo: "Produto meu",
        imagem: "/img-projetos/animaqui.webp",
        logo: "/logos/animaqui.svg",
        linkNoAr: "https://animaqui.vercel.app",
        linkCodigo: "https://github.com/dg-2025/animaqui",
        stack: ["Next.js", "TypeScript", "HTML", "CSS", "JavaScript"],
        problema: "Montar um site bonito exige código, estilo e animação que a maioria não domina. Copiar de exemplo solto quebra tudo.",
        construi: [
            "Catálogo de seções por categoria (cabeçalho, hero, serviços, planos…), cada uma com variações e animações para testar.",
            "Laboratório de tipografia com Google Fonts e animações de texto.",
            "Montador que empilha blocos e copia o site inteiro.",
            "Lojas prontas com várias páginas, carrinho e pagamento, copiadas num HTML só.",
        ],
    },
    {
        slug: "estudio-dg",
        nome: "Estúdio DG",
        resumo: "App de desktop onde o Claude Code cria, organiza e agenda o conteúdo das minhas redes.",
        categoria: "produto",
        selo: "Ferramenta minha · uso diário",
        imagem: "/img-projetos/estudio-dg.webp",
        logo: "/logos/estudio-dg.png",
        linkCodigo: "https://github.com/dg-2025/estudio-dg",
        stack: ["Electron", "TypeScript", "Claude Code"],
        problema: "Criar conteúdo pelo terminal do VS Code é cego: para ver uma capa ou um carrossel é preciso navegar em pasta, e não dá para mandar imagem para o Claude.",
        construi: [
            "Contas separadas (pessoal, Zap CRUD, GV5…) com o que já está pronto e o que já foi postado.",
            "Galeria, templates e banco de imagens sem abrir pasta.",
            "Agenda de postagens e um chat com o Claude Code, que é quem cria o conteúdo.",
        ],
    },

    /* ---------- Sistemas ---------- */
    {
        slug: "04-sorteios",
        nome: "04 Sorteios",
        resumo: "Plataforma de sorteios com Pix automático, prêmios instantâneos e painel administrativo.",
        categoria: "sistema",
        selo: "Sistema completo · em produção",
        imagem: "/img-projetos/04-sorteios.webp",
        logo: "/logos/04sorteios.png",
        linkNoAr: "https://04sorteio.com.br",
        stack: ["Next.js", "TypeScript", "Supabase", "Mercado Pago", "Pix", "Zod"],
        numeros: [{ valor: "141", rotulo: "commits" }],
        problema: "Quem faz sorteio pelo WhatsApp controla número em planilha, confere Pix na mão e perde venda por demora.",
        construi: [
            "Campanhas com números, bilhetes gratuitos, prêmios instantâneos e competição de compras.",
            "Pagamento por Pix com Mercado Pago, confirmado sozinho.",
            "Painel administrativo com login em duas etapas, ganhadores e distribuição de bilhetes promocionais.",
            "Feito para o celular, que é onde o público compra.",
        ],
    },
    {
        slug: "gerador-cv-ats",
        nome: "Gerador CV ATS",
        resumo: "Currículo que passa nos filtros automáticos de RH, com IA ajudando a escrever e PDF na hora.",
        categoria: "sistema",
        selo: "Ferramenta com IA",
        imagem: "/img-projetos/gerador-cv-ats.webp",
        linkNoAr: "https://ats-penetration.vercel.app",
        linkCodigo: "https://github.com/dg-2025/gerador-cv-ats",
        stack: ["Next.js", "TypeScript", "Groq", "PWA"],
        problema: "Currículo bonito que o robô de RH não consegue ler e descarta.",
        construi: ["Modelos pensados para o ATS ler.", "IA (Groq) ajustando o currículo à vaga.", "Funciona offline (PWA) e exporta PDF."],
    },
    {
        slug: "senai-notes",
        nome: "Senai Notes",
        resumo: "App de anotações com front e back separados, imagens no S3 e banco na AWS.",
        categoria: "sistema",
        selo: "Full stack · Java",
        imagem: "/img-projetos/senai-notes.png",
        linkNoAr: "https://senai-notes-xi.vercel.app",
        linkCodigo: "https://github.com/dg-2025/Senai-Notes",
        stack: ["React", "Java", "Spring Boot", "PostgreSQL", "AWS"],
        problema: "Projeto do SENAI: um sistema real, com front e back independentes, publicado na nuvem.",
        construi: [
            "API em Spring Boot com login JWT e documentação Swagger.",
            "Upload de imagens para o Amazon S3 e banco no AWS RDS.",
            "Front em React na Vercel, back no Render, tema claro e escuro.",
        ],
    },

    /* ---------- Sites (os da GV5 são de clientes da agência) ---------- */
    {
        slug: "gv5-assessoria",
        nome: "GV5 Assessoria",
        resumo: "Site da agência: diagnóstico comercial para restaurante, formulário que grava o lead no banco e blog com SEO.",
        categoria: "site",
        selo: "Site · GV5",
        imagem: "/img-projetos/gv5-site.webp",
        logo: "/logos/gv5.svg",
        linkNoAr: "https://www.gv5assessoria.com.br",
        stack: ["Next.js", "TypeScript"],
        problema: "A agência precisava de um site que vendesse o diagnóstico para restaurante e mandasse o lead pronto para o comercial.",
        construi: [
            "Página focada em restaurante e delivery.",
            "Formulário de diagnóstico que grava o lead no Supabase por uma função segura.",
            "Blog com página própria por artigo, schema e sitemap, lendo os posts publicados no GV5 Insight.",
            "Privacidade e termos (LGPD).",
        ],
    },
    {
        slug: "clube-vida-de-cao",
        nome: "Clube Vida de Cão",
        resumo: "Site de creche e hotel para cães em São Caetano do Sul, com avaliação agendada pelo WhatsApp.",
        categoria: "site",
        selo: "Site · cliente da GV5",
        imagem: "/img-projetos/clube-vida-de-cao.webp",
        linkNoAr: "https://clubevidadecao.vercel.app",
        stack: ["Next.js", "TypeScript"],
        problema: "Tutor só deixa o cão onde confia. O site precisava mostrar as duas unidades, a rotina e levar à avaliação.",
        construi: ["Unidades, planos, galeria e dúvidas.", "Agendamento da avaliação de 3 dias pelo WhatsApp.", "Aviso de cookies e privacidade (LGPD)."],
    },
    {
        slug: "stillus-car",
        nome: "Stillus Car",
        resumo: "Site de centro automotivo com diagnóstico em vídeo e avaliação pelo WhatsApp.",
        categoria: "site",
        selo: "Site · cliente da GV5",
        imagem: "/img-projetos/stillus-car.webp",
        linkNoAr: "https://sstillus-car.vercel.app",
        stack: ["Next.js", "TypeScript"],
        problema: "Cliente de oficina tem medo de ser enganado. O site precisava passar transparência antes do primeiro contato.",
        construi: ["Serviços, diferenciais e a oficina por dentro.", "Diagnóstico em vídeo pelo WhatsApp em destaque.", "Localização e contato direto."],
    },
    {
        slug: "marmoraria-elson",
        nome: "Marmoraria Elson",
        resumo: "Site de marmoraria com obras entregues, materiais e orçamento pelo WhatsApp.",
        categoria: "site",
        selo: "Site · cliente da GV5",
        imagem: "/img-projetos/marmoraria-elson.webp",
        linkNoAr: "https://marmoraria-elson.vercel.app",
        stack: ["Next.js", "TypeScript"],
        problema: "Pedra é compra cara: o cliente quer ver obra pronta e prazo antes de pedir orçamento.",
        construi: ["Galeria de obras entregues em carrossel.", "Como trabalham, materiais e área para arquitetos.", "Orçamento direto no WhatsApp."],
    },
    {
        slug: "vila-focinho",
        nome: "Vila Focinho",
        resumo: "Site de creche e hotel para cães em Santo André, com domínio próprio e blog.",
        categoria: "site",
        selo: "Site · cliente da GV5",
        imagem: "/img-projetos/vila-focinho.webp",
        linkNoAr: "https://www.xn--vilafocinhoces-1hb.com.br",
        stack: ["Next.js", "TypeScript"],
        problema: "Creche nova precisava mostrar estrutura e segurança para o tutor confiar.",
        construi: ["Serviços, diferenciais, adaptação e localização.", "Blog para aparecer no Google.", "Avaliação agendada pelo WhatsApp."],
    },
    {
        slug: "la-voiture",
        nome: "La Voiture Motors",
        resumo: "Site de loja de seminovos com estoque, depoimentos e contato pelo WhatsApp.",
        categoria: "site",
        selo: "Site · cliente da GV5",
        imagem: "/img-projetos/la-voiture.webp",
        linkNoAr: "https://la-voiture.vercel.app",
        stack: ["Next.js", "TypeScript"],
        problema: "Loja de seminovo vive de confiança e de mostrar o carro certo rápido.",
        construi: ["Destaques da semana e do mês.", "Depoimentos, Instagram e localização.", "Botão de WhatsApp em todo o site."],
    },
    {
        slug: "hesperides",
        nome: "Hespérides Industrial",
        resumo: "Site institucional de indústria de curvamento de metais, desde 1970.",
        categoria: "site",
        selo: "Site institucional",
        imagem: "/img-projetos/hesperides.webp",
        linkNoAr: "https://hesperides-three.vercel.app",
        stack: ["Next.js", "Anime.js", "YouTube"],
        problema: "Indústria com 50 anos de história e nenhuma presença que mostrasse isso.",
        construi: ["História, serviços e portfólio industrial.", "Vídeos, mapa, formulário e WhatsApp."],
    },
    {
        slug: "portfolio-nicoly",
        nome: "Portfólio Nicoly Cardoso",
        resumo: "Portfólio de analista de dados com projetos em Python, SQL e Power BI.",
        categoria: "site",
        selo: "Portfólio",
        imagem: "/img-projetos/portfolio-nicoly.webp",
        linkNoAr: "https://portfolio-nicoly.vercel.app",
        stack: ["Next.js", "Framer Motion"],
        problema: "Estudante de dados sem um lugar para mostrar os projetos.",
        construi: ["Projetos de dados com animações e leitura fácil."],
    },
];

export const buscarProjeto = (slug: string) => PROJETOS.find((p) => p.slug === slug);
