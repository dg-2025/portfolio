// Vitrine de projetos (E-02): fonte única da seção Projetos da home e das páginas /projetos/[slug].
// Números saíram do git e dos registros dos projetos (04/12/2026). Nada de dado de cliente (D-04).

export type Categoria = "produto" | "sistema" | "site";

export interface Projeto {
    slug: string;
    nome: string;
    /** Uma linha: o que é. Vai no card, no título da página e no Open Graph. */
    resumo: string;
    categoria: Categoria;
    /** Rótulo curto acima do nome (ex.: "Produto meu · em produção"). */
    selo: string;
    imagem: string;
    linkNoAr?: string;
    linkCodigo?: string;
    stack: string[];
    numeros?: { valor: string; rotulo: string }[];
    problema: string;
    construi: string[];
    comoFunciona?: string[];
    /** Animação da seção "Agentes em ação" que mostra o projeto rodando. */
    demo?: "zap" | "claude";
    /** Os 4 primeiros aparecem grandes na vitrine. */
    principal?: boolean;
}

export const NOMES_CATEGORIA: Record<Categoria, string> = {
    produto: "Produtos e agentes de IA",
    sistema: "Sistemas completos",
    site: "Sites e landing pages",
};

export const PROJETOS: Projeto[] = [
    {
        slug: "zap-crud",
        nome: "Zap CRUD",
        resumo: "Agentes de IA que atendem no WhatsApp, montam o pedido e mandam pro painel. 24 h, sem inventar preço.",
        categoria: "produto",
        selo: "Produto meu · em produção",
        imagem: "/img-projetos/zap-crud.webp",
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
        slug: "torda",
        nome: "Torda",
        resumo: "Editor de código que comanda agentes de IA, com navegador logado e vários agentes em paralelo.",
        categoria: "produto",
        selo: "Ferramenta minha · uso diário",
        imagem: "/img-projetos/torda.webp",
        stack: ["Electron", "TypeScript", "Claude Code", "MCP"],
        problema:
            "Trabalhar com agente de IA no terminal comum é cego: ele não vê o site, não entra nas contas e só faz uma coisa por vez. Eu queria o agente usando o computador como eu uso.",
        construi: [
            "A organização do VS Code (pastas, abas, terminal) com o Claude Code dentro, no chat ao lado.",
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
        slug: "leads-receita-maps",
        nome: "Leads Receita + Maps",
        resumo: "Automação que cruza a base de CNPJ do Brasil inteiro com o Google Maps e entrega lista de leads pronta.",
        categoria: "produto",
        selo: "Automação · dados abertos",
        imagem: "/img-projetos/leads.webp",
        stack: ["Python", "Docker", "Google Maps", "ETL"],
        numeros: [{ valor: "28 GB", rotulo: "de CNPJ processados" }],
        problema:
            "Lista de lead comprada vem velha e sem telefone que atende. A Receita tem todo CNPJ do país, mas o telefone lá é antigo; o Google Maps tem o contato real, mas não diz o CNPJ nem o porte.",
        construi: [
            "ETL em Python que baixa e organiza a base aberta de CNPJ da Receita Federal (28 GB).",
            "Filtro por atividade, cidade e porte para chegar no público certo.",
            "Busca de cada empresa no Google Maps para pegar telefone atual, nota e link de pedido.",
            "Cruzamento e exportação em lista pronta para o comercial.",
        ],
        comoFunciona: [
            "Escolho o nicho e a região (ex.: pizzarias de uma cidade).",
            "A automação filtra a base da Receita.",
            "Procura cada empresa no Maps e junta os dados.",
            "Sai a planilha com nome, telefone atual, nota e sócios.",
        ],
        principal: true,
    },
    {
        slug: "04-sorteios",
        nome: "04 Sorteios",
        resumo: "Plataforma de rifas com Pix, prêmios instantâneos e painel administrativo.",
        categoria: "sistema",
        selo: "Sistema completo · em produção",
        imagem: "/img-projetos/04-sorteios.png",
        linkNoAr: "https://04sorteio.com.br",
        stack: ["Next.js", "TypeScript", "Supabase", "Mercado Pago", "Pix", "Zod"],
        problema: "Quem faz rifa no grupo do WhatsApp controla número em planilha, confere Pix na mão e perde venda por demora.",
        construi: [
            "Campanhas com números, bilhetes gratuitos, prêmios instantâneos e competição de compras.",
            "Pagamento por Pix com Mercado Pago, confirmado sozinho.",
            "Painel administrativo com login em duas etapas, ganhadores e distribuição de bilhetes promocionais.",
        ],
    },
    {
        slug: "burger-lab",
        nome: "Burger Lab",
        resumo: "Hamburgueria completa: cardápio, pedido, PDV, painel e pedidos automáticos no WhatsApp.",
        categoria: "sistema",
        selo: "Sistema completo",
        imagem: "/img-projetos/burger-lab.png",
        linkNoAr: "https://bg-lab.vercel.app",
        stack: ["Next.js", "Supabase", "PWA", "WhatsApp API", "Realtime"],
        problema: "Hamburgueria pagando taxa alta de app de entrega e anotando pedido de WhatsApp no papel.",
        construi: [
            "Cardápio digital (PWA) com montagem do lanche, carrinho e frete.",
            "Painel com dashboard, pedidos em tempo real, PDV e fila de impressão automática.",
            "Pedidos automáticos pelo WhatsApp.",
        ],
    },
    {
        slug: "dg-drop",
        nome: "DG-Drop Streetwear",
        resumo: "Loja virtual de moda urbana com estoque por tamanho e painel completo.",
        categoria: "sistema",
        selo: "E-commerce",
        imagem: "/img-projetos/dg-drop.png",
        linkNoAr: "https://dg-drop.vercel.app",
        stack: ["Next.js", "Supabase", "PWA"],
        problema: "Marca pequena de roupa vendendo só por direct, sem controle de estoque por tamanho.",
        construi: [
            "Catálogo com variações de tamanho e estoque, favoritos e carrinho.",
            "Checkout com login.",
            "Painel para produtos, pedidos, clientes, destaques e vídeo da página inicial.",
        ],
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
    {
        slug: "corrente-do-agasalho",
        nome: "Corrente do Agasalho",
        resumo: "Sistema de desktop para doações, estoque e famílias atendidas.",
        categoria: "sistema",
        selo: "Desktop · .NET",
        imagem: "/img-projetos/corrente-do-agasalho.png",
        linkCodigo: "https://github.com/dg-2025/Corrente-Agasalho",
        stack: ["VB.NET", "WPF", "PostgreSQL", "AWS RDS"],
        problema: "Campanha de doação controlando estoque e famílias em caderno.",
        construi: [
            "Cadastro de doações, estoque e famílias em situação de vulnerabilidade.",
            "Consulta de CEP (ViaCEP) e clima (Weather API) para priorizar entregas.",
            "Pontuação para os doadores e banco na AWS.",
        ],
    },
    {
        slug: "gerador-cv-ats",
        nome: "Gerador CV ATS",
        resumo: "Currículo que passa nos filtros automáticos, com IA ajudando a escrever e PDF na hora.",
        categoria: "site",
        selo: "Ferramenta com IA",
        imagem: "/img-projetos/gerador-cv-ats.png",
        linkNoAr: "https://ats-penetration.vercel.app",
        linkCodigo: "https://github.com/dg-2025/gerador-cv-ats",
        stack: ["Next.js", "TypeScript", "Groq", "PWA"],
        problema: "Currículo bonito que o robô de RH não consegue ler e descarta.",
        construi: [
            "Modelos pensados para o ATS ler.",
            "IA (Groq) ajudando a escrever cada parte.",
            "Funciona offline (PWA) e exporta PDF.",
        ],
    },
    {
        slug: "matos-ar-condicionado",
        nome: "Matos Ar Condicionado",
        resumo: "Site de empresa de climatização que leva o visitante direto ao orçamento no WhatsApp.",
        categoria: "site",
        selo: "Landing page",
        imagem: "/img-projetos/matos-ar-condicionado.png",
        linkNoAr: "https://matos-ar-condicionado.vercel.app",
        stack: ["Next.js", "Anime.js"],
        problema: "Empresa boa no serviço, mas sem site para passar confiança e receber orçamento.",
        construi: ["Serviços, trabalhos feitos e certificações (NR 10, NR 35).", "Formulário e WhatsApp para orçamento."],
    },
    {
        slug: "mecanico-baldez",
        nome: "Mecânico Baldez",
        resumo: "Site de oficina mecânica com serviços, galeria e orçamento pelo WhatsApp.",
        categoria: "site",
        selo: "Landing page",
        imagem: "/img-projetos/mecanico-baldez.png",
        linkNoAr: "https://mecanico-baldez.vercel.app",
        stack: ["Next.js", "Anime.js"],
        problema: "Oficina que dependia só de indicação.",
        construi: ["Apresentação do mecânico, serviços e galeria.", "Marcas atendidas e orçamento direto no WhatsApp."],
    },
    {
        slug: "hesperides",
        nome: "Hespérides Industrial",
        resumo: "Site institucional de indústria de curvamento de metais, desde 1970.",
        categoria: "site",
        selo: "Institucional",
        imagem: "/img-projetos/hesperides.png",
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
        imagem: "/img-projetos/portfolio-nicoly.png",
        linkNoAr: "https://portfolio-nicoly.vercel.app",
        stack: ["Next.js", "Framer Motion"],
        problema: "Estudante de dados sem um lugar para mostrar os projetos.",
        construi: ["Projetos de dados com animações e leitura fácil."],
    },
    {
        slug: "portfolio",
        nome: "Este portfólio",
        resumo: "O site que você está vendo: buraco negro em 3D, vidro líquido e as demos dos agentes.",
        categoria: "site",
        selo: "Portfólio",
        imagem: "/img-projetos/portfolio-dg.png",
        linkNoAr: "https://daniel-gomes.vercel.app",
        linkCodigo: "https://github.com/dg-2025/portfolio",
        stack: ["Next.js", "Three.js", "Anime.js"],
        problema: "Mostrar num lugar só o que eu construo, com link que dá para mandar para cada projeto.",
        construi: [
            "Fundo estelar em 3D puxado para um buraco negro e espiral com a minha stack.",
            "Botões e menu em vidro líquido.",
            "Uma página para cada projeto, pronta para compartilhar.",
        ],
    },
    {
        slug: "sistemas-acoplados",
        nome: "Sistemas Acoplados",
        resumo: "Apresentação interativa em 3D sobre multiprocessamento.",
        categoria: "site",
        selo: "3D interativo",
        imagem: "/img-projetos/sistemas-acoplados.png",
        linkNoAr: "https://sistemas-acoplados.vercel.app",
        linkCodigo: "https://github.com/dg-2025/sistemas-acoplados",
        stack: ["Next.js", "Three.js", "React Three Fiber"],
        problema: "Slide parado não explica arquitetura de processador.",
        construi: ["Modelos 3D que dá para girar (Snapdragon, Crusoe, rack de servidor).", "Navegação por slides."],
    },
];

export const buscarProjeto = (slug: string) => PROJETOS.find((p) => p.slug === slug);
