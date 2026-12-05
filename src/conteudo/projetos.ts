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
    /** Animação da seção "Agentes em ação" que mostra o projeto rodando. */
    demo?: "zap" | "claude";
    /** Os principais aparecem grandes na vitrine. */
    principal?: boolean;
}

export const PROJETOS: Projeto[] = [
    /* ---------- Produtos e agentes de IA ---------- */
    {
        slug: "zap-crud",
        nome: "Zap CRUD",
        resumo: "Agentes de IA que atendem no WhatsApp, montam o pedido e mandam pro painel. 24 h, sem inventar preço.",
        categoria: "produto",
        selo: "Produto meu · em produção",
        imagem: "/img-projetos/zap-crud.webp",
        logo: "/logos/zap-crud.png",
        linkNoAr: "https://www.zapcrud.com.br",
        stack: ["Go", "Claude", "OpenAI", "Next.js", "Supabase", "WhatsApp API", "Fly.io"],
        numeros: [
            { valor: "1.045", rotulo: "commits" },
            { valor: "135 mil", rotulo: "linhas de Go" },
            { valor: "6", rotulo: "empresas usando" },
        ],
        problema:
            "Pizzaria e indústria pequena perdem venda no WhatsApp: a mensagem chega à noite, no fim de semana ou no pico, e ninguém responde a tempo. Quando responde, erra preço, esquece item e o pedido se perde no meio da conversa.",
        construi: [
            "Motor de atendimento em Go que serve várias empresas ao mesmo tempo, cada uma com o seu cardápio, catálogo, regras e horários.",
            "Uma equipe de agentes de IA (Claude ou OpenAI) com cerca de 38 ferramentas: consultar cardápio, montar carrinho, calcular frete, agendar, fazer orçamento e passar para um humano.",
            "Travas para a IA nunca inventar preço nem produto: tudo que ela fala vem das ferramentas.",
            "Painel em Next.js com os pedidos chegando em tempo real, Modo TV para a cozinha, revenda com marca própria, API pública e webhooks.",
            "Bateria de testes que conversa com a IA de verdade antes de cada versão subir.",
        ],
        comoFunciona: [
            "O cliente manda mensagem no WhatsApp da empresa.",
            "O agente entende o pedido e consulta o cardápio pela ferramenta, sem chutar.",
            "Monta o carrinho, calcula o frete pelo bairro e confirma o total.",
            "O pedido cai no painel na hora, com som, e a cozinha vê no Modo TV.",
            "Se o cliente pedir uma pessoa, ou a IA não souber, a conversa passa para a equipe.",
        ],
        demo: "zap",
        principal: true,
    },
    {
        slug: "gv5-insight",
        nome: "GV5 Insight",
        resumo: "O sistema inteiro de uma agência, com um funcionário de IA que pega tarefa da fila e entrega sozinho.",
        categoria: "produto",
        selo: "Sistema da GV5 Assessoria · em uso",
        imagem: "/img-projetos/gv5-insight-blog.webp",
        logo: "/logos/gv5.svg",
        linkNoAr: "https://gv5-insight.vercel.app/blog",
        stack: ["Next.js 16", "React 19", "Supabase", "Claude", "MCP", "Electron", "Meta API"],
        numeros: [
            { valor: "443", rotulo: "commits" },
            { valor: "12", rotulo: "artigos em 14 min" },
            { valor: "1", rotulo: "funcionário de IA" },
        ],
        problema:
            "A agência rodava em planilha, grupo de WhatsApp e cinco ferramentas diferentes. Ninguém via o funil inteiro, as tarefas se perdiam entre as áreas e o trabalho repetitivo (post, relatório, artigo) tomava o dia da equipe.",
        construi: [
            "CRM com funil de vendas, metas com Modo TV e financeiro.",
            "Tarefas em Kanban com fluxo entre áreas: quando uma termina, a próxima área recebe.",
            "Social media com publicação automática no Instagram e Facebook pela API da Meta.",
            "Coleta de Meta Ads e Google Ads e painel do cliente com blog próprio.",
            "Um funcionário de IA (Claude) com conta no sistema, fila de tarefas, caderno do que aprendeu e conector MCP. Ele trabalha no navegador e avisa a equipe no chat.",
            "App de desktop (Electron) para a equipe usar o sistema e o agente no dia a dia.",
        ],
        comoFunciona: [
            "Alguém da equipe cria a tarefa e atribui ao funcionário de IA.",
            "Ele pega da fila, lê o caderno de aprendizados e confere o que já existe para não repetir.",
            "Faz o trabalho no navegador: escreve, monta capa, publica.",
            "Move a tarefa para Feito e avisa no chat o que entregou.",
            "O que ele aprendeu na tarefa vai para o caderno e vale para a próxima.",
        ],
        demo: "claude",
        principal: true,
    },
    {
        slug: "direcionado",
        nome: "Direcionado",
        resumo: "Plataforma de estudo para o Enem: cada questão de prova antiga ligada ao padrão que resolve ela.",
        categoria: "produto",
        selo: "Produto meu · em construção",
        imagem: "/img-projetos/direcionado.webp",
        logo: "/logos/direcionado.svg",
        linkNoAr: "https://direcionado.vercel.app",
        stack: ["Next.js 16", "React 19", "Supabase", "TypeScript"],
        problema:
            "As questões de provas antigas ficam espalhadas por ano e nunca agrupadas pelo jeito de resolver. O aluno refaz prova inteira sem perceber que a mesma ideia cai todo ano.",
        construi: [
            "Provas do Enem quebradas questão por questão, de 2019 a 2024 na Matemática.",
            "Cada questão ligada ao assunto e ao padrão de resolução (ex.: geometria plana → área com Pitágoras).",
            "\"Ver resposta\" com a resolução em estilo caderno.",
            "Landing page para escolas contratarem para alunos e professores.",
        ],
        comoFunciona: [
            "O aluno escolhe a prova ou o assunto.",
            "Resolve a questão e abre a resolução passo a passo.",
            "Vê as outras questões que usam o mesmo padrão.",
            "Aprende o padrão uma vez e reconhece nas provas seguintes.",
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
        linkCodigo: "https://github.com/dg-2025/Hesperides",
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
