# Documentação do Software — Portfólio Daniel Gomes

| Campo | Valor |
|---|---|
| **Versão do documento** | 2.4 |
| **Data** | 05/12/2026 |
| **Autor(es)** | Claude Code, a pedido do Daniel |
| **Status** | Em revisão |
| **Aprovado por** | A confirmar (Daniel) |

## Histórico de Revisões

| Versão | Data | Autor | Descrição da alteração |
|---|---|---|---|
| 1.0 | 04/12/2026 | Claude Code | Criação do documento a partir do código (`main`, `d450aeb`). Plano E-01 (reposicionamento) na 2.8. |
| 1.1 | 04/12/2026 | Claude Code | E-01/S08: espiral de acreção com a stack atual no lugar da imagem Fibonacci (RF-56); estrelas cadentes em espiral e fundo Three.js puxado para o buraco negro (RF-06, RF-07); coluna de ícones do celular removida (D-07); "reduzir movimento" respeitado. Testado: tsc, build, CT-003, CT-104, CT-105 no navegador (1440 px e 390 px). SQL: nenhum. |
| 1.2 | 04/12/2026 | Claude Code | E-01/S09: vidro líquido do Guia (`ui/efeitos/vidro-liquido.md`) nos 2 botões do Hero e no menu do computador (RF-08, RF-57), com a variante `elemento="div"` para o menu (links não podem ficar dentro de `<button>`); tokens do Guia no `global.css` com as cores do portfólio. Testado: tsc, build, CT-004, CT-106 a 1440 px. SQL: nenhum. |
| 1.3 | 04/12/2026 | Claude Code | E-01/S01: Hero com o posicionamento novo (selo "Engenheiro de Software", título "Agentes de IA & Automação", frase D-02) e `metadata` com título, descrição, `metadataBase` e Open Graph (corrige parte do A-01 e o A-03 no Hero). Testado: tsc, CT-100 a 1440 px e 390 px. SQL: nenhum. |
| 1.4 | 04/12/2026 | Claude Code | E-01/S02: Sobre com a bio nova (GV5, Zap CRUD, funcionário de IA, FATEC), selos "Zap CRUD / GV5 / Agentes" e os cards "Agentes de IA que trabalham", "Sistemas de ponta a ponta" e "Sites que trazem cliente" (resolve o A-03). Testado: tsc, CT-103 a 1440 px e 390 px. SQL: nenhum. |
| 1.5 | 04/12/2026 | Claude Code | E-01/S03: seção nova Experiência (`#experiencia`) entre Sobre e Tecnologias, com GV5 Assessoria (ago/2026, PJ), Zap CRUD (set/2026, fundador) e FATEC; link "Experiência" no menu (RF-58). Números tirados do git (443 commits do GV5 Insight; 1.045 do Zap CRUD somando API e painel) e do chat do funcionário Claude (12 artigos entre 18h31 e 18h45 de 02/12/2026). Testado: tsc, CT-110 a 1440 px e 390 px. SQL: nenhum. |
| 1.6 | 05/12/2026 | Claude Code | E-01/S04: Projetos com 4 cards novos no topo da primeira categoria, agora "Produtos, sistemas e agentes de IA": Zap CRUD (print do site público), GV5 Insight (print do blog público, escrito pelo agente), Torda e Leads Receita + Maps (capas geradas no Gemini); link do card do portfólio corrigido para `daniel-gomes.vercel.app` (resolve o A-05); botões "Ver no ar" e "Código". Todos os projetos antigos ficaram (P-03). Nenhum print do painel interno (D-04: dados da GV5 e de clientes não saem). Testado: tsc, CT-200 a CT-202 a 1440 px e 390 px. SQL: nenhum. |
| 1.7 | 05/12/2026 | Claude Code | E-01/S05 e S06: seção nova "Agentes em ação" (`#na-pratica`, link "Na prática" no menu; "Início" saiu do menu porque o logo já leva ao topo). Números que contam ao aparecer (RF-59) e duas animações em React/CSS, sem biblioteca nova (P-02): atendimento do Zap CRUD com as ferramentas da IA e o pedido caindo no painel (RF-60), e o funcionário Claude movendo a tarefa no quadro e publicando os 12 artigos, com a conversa real de 02/12/2026 resumida (RF-61). Números vêm do git e dos registros (P-01: o CLI do Supabase não tem acesso ao banco do Zap CRUD, então não há contagem de pedidos). Testado: tsc, CT-210 a CT-212 a 1440 px e 390 px. SQL: nenhum. |
| 1.8 | 05/12/2026 | Claude Code | E-01/S07: Tecnologias em 4 prateleiras (IA & Agentes; Front-End & Desktop; Back-End & Dados; Cloud & DevOps), com Claude, OpenAI, Gemini, MCP, WhatsApp/Meta API, Python, Electron, Go, Supabase, Fly.io e Google Cloud; saíram Burp Suite, Postman, Excel e JavaScript (RF-55). Seção nova Certificados (`#certificados`, entre Projetos e Contato) com 8 certificados: SENAI (Back-end, Front-end, Google Cloud, AWS, Power BI), AWS Academy (com link do Credly) e Cisco (RF-62, D-05). Corrigidas linhas trocadas nas tabelas de testes e na matriz. E-01 concluída. Testado: tsc, build, CT-120, CT-121 a 1440 px e 390 px. SQL: nenhum. |
| 1.9 | 05/12/2026 | Claude Code | Revisão final da E-01: entre 768 e 1024 px o menu de 6 links quebrava "Na prática" em duas linhas e encostava no logo. O hambúrguer passa a valer até 1024 px; entre 1024 e 1280 px o menu fica mais compacto e os links não quebram (RF-04). Testado: tsc, build, CT-002 a 800 px e 1024 px. SQL: nenhum. |
| 2.0 | 05/12/2026 | Claude Code | E-02/S10 a S12: projetos viram vitrine (4 grandes com print em janela de navegador, números e "Ver como funciona"; grade "Mais projetos" com filtro), cada um com página própria em `/projetos/[slug]` (problema, o que foi construído, como funciona, animação no Zap CRUD e no GV5 Insight, stack, WhatsApp com mensagem citando o projeto, "Copiar link", Open Graph próprio). `/na-pratica` com "Agentes em ação" sozinha. Projetos num arquivo só (`src/conteudo/projetos.ts`); animações em `AgentesEmAcao/Demos.tsx`; links do menu agora `/#secao` para funcionar fora da home. `sitemap.xml` e `robots.txt` (resolve o A-01). Certificados refeitos em lista tipo currículo (D-10). Saiu o card que expandia e a borda elétrica (D-11). Testado: tsc, build (22 páginas estáticas), CT-121, CT-200 a CT-204 a 1440 px e 390 px. SQL: nenhum. |
| 2.1 | 05/12/2026 | Claude Code | E-03/S13: levantamento de tudo que está no ar (GitHub dg-2025 e gv5-assessoria, Vercel da GV5, pastas do computador; a Vercel pessoal não estava logada). Saíram as imagens geradas por IA e os projetos fora do ar (D-12, D-13). Entraram Direcionado, Animaqui, Estúdio DG e 6 sites feitos na GV5 (D-14), todos com print real; Torda e Estúdio DG com print da janela do app. Logos oficiais em `public/logos/` (D-15). Filtro "Produtos"; celular com um card por linha e botões sem quebrar. Testado: tsc, build (23 páginas), CT-200, CT-201 a 1440 px e 390 px. SQL: nenhum. |
| 2.2 | 05/12/2026 | Claude Code | E-04/S14: celular refeito no padrão compacto do Guia e do Animaqui (D-16 a D-19). Modo leve para celular e aparelho fraco (`useAparelhoLeve`): sem fundo 3D (céu em CSS no lugar), 6 estrelas cadentes em vez de 20, sem as animações de entrada/rolagem e sem as linhas da Stack; sem desfoque de fundo nos cards. 2 por linha em Mais projetos, Certificados, Contato e Sobre (3 ícones); textos longos escondidos no celular; botões do Hero lado a lado; seções sem altura de tela cheia (`.secao-snap`) e sem encaixe na rolagem. Uma cor de destaque só (`--gradiente-destaque` e `--cor-destaque-claro`); saíram rosa, ciano e o lilás antigo. Página no celular de 17.133 px para 8.634 px. Testado: tsc, build (23 páginas), CT-006, CT-007, CT-200 a 360 px e 1440 px. SQL: nenhum. |
| 2.3 | 05/12/2026 | Claude Code | E-05/S15: páginas do Zap CRUD, GV5 Insight e Direcionado reescritas a partir do código de cada projeto (estudo por 3 agentes, só leitura), corrigindo o que estava errado: no Zap CRUD a IA só preenche a ficha e o código calcula preço, taxa e total (não é "equipe de agentes com 38 ferramentas"); a prospecção do GV5 parte de CSV e o Claude investiga Maps, site, Instagram e deliveries; o Direcionado não usa banco. Dois vídeos reais do Direcionado no ar gravados com navegador automatizado (`public/videos`, ~500 KB cada), na moldura de celular `VideoCelular` que só baixa e toca na tela (RF-105). Demo nova "Claude prospectando" (LDR) na home e na página do GV5 (RF-106). Fundo 3D de volta no celular com 900 estrelas e resolução 1x (D-20; muda a D-17). Hero do celular em tela cheia, buraco negro grande em cima e botões de 48 px (antes 88 px). Testado: tsc, build (23 páginas), CT-205, CT-206, CT-007 a 360 px, 390×844 e 412×915. SQL: nenhum. |
| 2.4 | 05/12/2026 | Claude Code | E-05/S16: 4 vídeos do GV5 Insight (Claude prospectando; Claude escrevendo e publicando no blog) e do Zap CRUD (do oi ao pedido no Simulador; pedido caindo no Kanban com aviso no WhatsApp). São telas recriadas em HTML a partir do código e das telas reais, com dados fictícios e o selo "demonstração · dados fictícios", gravadas por 2 agentes sem tocar em produção (D-23). Os vídeos entram na home ("Agentes em ação", 2 por linha no celular e 4 no computador) e nas páginas dos dois projetos; saíram as animações do Zap CRUD e da prospecção (RF-60 e RF-106 viram vídeo); a do funcionário Claude (conversa real) fica na página do GV5. Experiência: o texto do Zap CRUD corrigido (a IA preenche a ficha, o código calcula). Testado: tsc, build (23 páginas), CT-205, CT-207 a 390 px. SQL: nenhum. |

---

## Sumário

1. [Visão Geral](#1-visão-geral)
2. [Escopo do Projeto](#2-escopo-do-projeto)
3. [Requisitos Funcionais](#3-requisitos-funcionais)
4. [Requisitos Não Funcionais](#4-requisitos-não-funcionais)
5. [Regras de Negócio](#5-regras-de-negócio)
6. [Projeto e Arquitetura do Software](#6-projeto-e-arquitetura-do-software)
7. [Plano e Casos de Teste](#7-plano-e-casos-de-teste)
8. [Matriz de Rastreabilidade](#8-matriz-de-rastreabilidade)
9. [Glossário](#9-glossário)
10. [Anexos e Referências](#10-anexos-e-referências)

---

## 1. Visão Geral

### 1.1 Propósito do documento

Único documento do projeto: diz o que o portfólio faz hoje (a partir do código) e, na 2.8, o que vai ser feito. Qualquer pessoa ou IA que for mexer no site começa por aqui.

**Fonte da verdade:** o código da `main`, commit `d450aeb` (15/07/2026), lido em 04/12/2026. Onde o texto do site e este documento divergirem, vale o código.

**Como ler:**

| Domínio | O que cobre | RF, RN | CT |
|---|---|---|---|
| 1. Estrutura e navegação | Layout raiz, cabeçalho, rolagem por seção, fundos e transições | 01–49 | 001–099 |
| 2. Apresentação | Hero, Sobre e Tecnologias | 50–99 | 100–199 |
| 3. Projetos | Vitrine de projetos em duas categorias | 100–149 | 200–299 |
| 4. Contato | Canais de contato | 150–199 | 300–399 |
| RNF | Desempenho, compatibilidade, acessibilidade | RNF-01… | 400–449 |

### 1.2 Descrição resumida do sistema

Site de página única (one-page) em **Next.js 16 + React 19**, sem banco e sem login, que apresenta o Daniel Gomes como profissional de software: quem ele é, a stack, os projetos e como falar com ele. O visual é escuro, com fundo estelar em 3D (Three.js), vídeo de buraco negro no topo e animações com Anime.js.

| Parte | Quem usa | O que faz |
|---|---|---|
| Hero (`#inicio`) | Visitante | Nome, título, frase de apresentação, espiral com a stack, botões "Ver projetos" e LinkedIn |
| Sobre (`#sobre`) | Visitante | Foto, bio (versão celular e computador), 3 selos e 3 cards de especialidade |
| Experiência (`#experiencia`) | Visitante | GV5 Assessoria, Zap CRUD e FATEC em linha do tempo |
| Agentes em ação (`#na-pratica`) | Visitante | Números reais e as animações do Zap CRUD e do funcionário Claude |
| Tecnologias (`#tecnologias`) | Visitante | 4 prateleiras de ícones da stack |
| Projetos (`#projetos`) | Visitante | Vitrine: 4 projetos grandes e a grade "Mais projetos" com filtro; cada um leva à sua página |
| Página do projeto (`/projetos/[slug]`) | Quem recebe o link | Problema, o que foi feito, como funciona, animação, stack e WhatsApp |
| Na prática (`/na-pratica`) | Quem recebe o link | Só os números e as animações dos agentes |
| Certificados (`#certificados`) | Visitante | Lista de 8 certificados (SENAI, AWS Academy, Cisco) |
| Contato (`#contato`) | Visitante | LinkedIn, GitHub, WhatsApp e e-mail |

#### Dor que resolve

- Mostrar num lugar só o trabalho do Daniel, com link para o sistema rodando e para o código (`src/components/sections/Projetos/index.tsx:10-125`).

#### Uso em produção

Sem banco nem analytics no código: não há contagem de uso. Endereço publicado: `daniel-gomes.vercel.app` (informado pelo Daniel e conferido em 04/12/2026). O card do próprio portfólio aponta para outro endereço (A-05).

#### Público e papéis

| Público | Papel no sistema | Como usa |
|---|---|---|
| Visitante (recrutador, cliente, colega) | Sem login | Rola as seções, abre demos e repositórios, chama no contato |
| Daniel | Dono | Edita o conteúdo direto no código (as listas ficam em constantes dentro de cada seção) |

### 1.3 Stakeholders

| Nome / Papel | Responsabilidade | Contato |
|---|---|---|
| Daniel Gomes | Dono, conteúdo e aprovação do plano | Os do próprio site (seção Contato) |

---

## 2. Escopo do Projeto

### 2.1 Objetivos do projeto

- Apresentar o Daniel profissionalmente e levar o visitante aos projetos e ao contato (botões do Hero e do Contato).

### 2.2 In Scope (Dentro do escopo)

- As 8 seções da 1.2, o cabeçalho com menu e os efeitos visuais de fundo.

### 2.3 Out of Scope (Fora do escopo)

- Banco de dados, login, formulário e blog: não existem no código. Público-alvo específico (emprego ou cliente) ficou para depois (Daniel, 04/12/2026).

### 2.4 Premissas

- As imagens dos projetos ficam em `public/img-projetos/` e os ícones em `public/icons/`.

### 2.5 Restrições

- Conteúdo fixo no código: trocar texto ou projeto exige editar o componente e publicar de novo.

### 2.6 Riscos identificados

| ID | Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|---|
| R-01 | Prints de sistemas reais (GV5, Zap CRUD) mostrarem dado de cliente | Média | Alto | D-04 da E-01: dado sensível borrado ou trocado antes de publicar |

### 2.7 Entregáveis

- O site em `src/`, os arquivos de `public/` e este documento.

### 2.8 Evoluções planejadas

**Concluída:** E-01, aprovada pelo Daniel em 04/12/2026 com autonomia total ("analisa tudo e dá o seu melhor") e terminada em 05/12/2026. Falta publicar (push e deploy na Vercel), que fica com o Daniel.

#### E-01 — Reposicionamento: engenheiro de software com foco em agentes de IA (aprovada em 04/12/2026)

Atualizar o portfólio para contar quem o Daniel é hoje: engenheiro de software que constrói o sistema inteiro de uma empresa e coloca agentes de IA trabalhando dentro dele. Provas principais: o sistema da GV5 Assessoria (com o funcionário Claude) e o Zap CRUD (SaaS de atendimento com IA no WhatsApp, em produção). Entra também material visual: prints reais, números e pequenas animações explicando o que ele faz.

| ID | Decisão / Pendência | Bloqueia |
|---|---|---|
| D-01 | Título: "Engenheiro de Software \| Agentes de IA e Automação". Sai "Solution Engineer" (no mercado é cargo de pré-venda) e "Analista de Sistemas". | — |
| D-02 | Frase de apresentação: "Entendo o problema da empresa e construo a solução completa: o sistema, as integrações e os agentes de IA que executam o trabalho." | — |
| D-03 | O portfólio não fala com um público específico por enquanto (nem só recrutador, nem só cliente). | — |
| D-04 | Print de sistema real só com nome, telefone, e-mail e valor de cliente borrados ou trocados. | — |
| D-06 | A identidade visual fica: buraco negro no topo encaixado no cabeçalho, estrelas sendo puxadas para ele, fundo estelar. As mudanças são de conteúdo; melhoria visual só refinando esse conceito, nunca trocando. | — |
| D-07 | Celular: a coluna de ícones flutuantes do Hero sai (sobrepõe o menu e corta o texto; print do Daniel, 04/12/2026). | — |
| D-08 | Botões e menu usam o vidro líquido salvo no Guia, no lugar do vidro fosco atual. O Guia limita a 1 ou 2 por tela. | — |
| D-05 | Certificados que entram: Desenvolvedor Front-end, Desenvolvedor Back-end, AWS Cloud Practitioner Foundational, Google Cloud Foundations, Power BI e, achados na pasta na S07, AWS Academy Cloud Foundations (Credly), Cisco Introduction to Cybersecurity e IT Essentials. O de Eletricista Instalador Predial fica fora. | — |
| P-01 | Contagem de pedidos do Zap CRUD: o CLI do Supabase logado não enxerga o projeto do Zap CRUD (05/12/2026). Os números da S05 saíram do git e da documentação. Para mostrar pedidos, o Daniel precisa dar acesso ao projeto no CLI. | — |
| P-02 | Resolvida em 05/12/2026: animação dentro do site em React/CSS (sem Remotion nem vídeo): mais leve, nítida em qualquer tela e fácil de atualizar. | — |
| P-03 | Resolvida em 05/12/2026: todos os projetos antigos ficam, abaixo dos novos. | — |
| P-04 | Contornada em 05/12/2026 com vídeo fictício (D-23); o real continua possível: Vídeo real do Zap CRUD: dá para gravar o Simulador do painel no ar (não grava pedido), mas precisa de uma conta que só enxergue uma empresa de demonstração (há `vitrine/zapcrud-pizza.json` para importar). Importar mexe em produção: só com o OK do Daniel, fora de 18h–00h30. | Daniel |
| P-05 | Contornada em 05/12/2026 com vídeo fictício (D-23); o real continua possível: Vídeo real do funcionário Claude no GV5: não existe banco de desenvolvimento nem modo demo, e o painel local usa o banco oficial (gravar criaria lead, post e tarefa reais). Precisa do banco de dev com dados fictícios (`docs/roteiro-banco-dev.md` do GV5 Insight) e do conector apontando para ele. | Daniel |

Todas as sprints (S01 a S09) concluídas em 05/12/2026; o registro de cada uma está no Histórico de Revisões.

#### E-02 — Vitrine de projetos com link próprio (pedida e concluída em 05/12/2026)

O Daniel achou a seção de projetos feia e os certificados "com cara de IA", e pediu: "é a minha vitrine do que eu faço", com links separados para mandar uma parte só ("dá uma olhada no meu projeto, vê como funciona").

| ID | Decisão | Bloqueia |
|---|---|---|
| D-09 | Cada projeto ganha página própria (`/projetos/[slug]`), não modal: dá para mandar o link e aparece no Google. | — |
| D-10 | Visual sóbrio na vitrine e nos certificados: sem borda elétrica, brilho, ícone colorido nem estrela de destaque. Print grande, texto curto, números. | — |
| D-11 | O card antigo que expandia ao clicar sai (a página do projeto faz esse papel). Todos os projetos continuam (P-03). | — |

| Sprint | Entrega | Testes | Status |
|---|---|---|---|
| S10 | Vitrine na home + `src/conteudo/projetos.ts` + `MolduraNavegador` | CT-200 | concluída |
| S11 | `/projetos/[slug]`, `/na-pratica`, animações reaproveitadas, menu com `/#secao`, sitemap e robots | CT-201 a CT-204, CT-005 | concluída |
| S12 | Certificados em lista tipo currículo | CT-121 | concluída |

#### E-03 — Só projeto real, com print real (pedida e concluída em 05/12/2026)

O Daniel pediu: tirar as imagens geradas por IA, usar print do projeto de verdade e a logo de cada um, fazer o levantamento de tudo que está no ar (GitHub, Vercel dele e da GV5, pastas do computador) e melhorar o celular ("dois cards por linha").

| ID | Decisão | Bloqueia |
|---|---|---|
| D-12 | Nenhuma imagem gerada por IA nos projetos. Site → print do site no ar (Edge sem janela, 1600×900, clicando no aviso de idade ou de cookies antes). App de desktop → print da janela real (Torda e Estúdio DG). Site feito para celular (04 Sorteios) → print do celular. | — |
| D-13 | Sai da vitrine o que saiu do ar ou não é mais do Daniel: DG-Drop, Matos, Mecânico Baldez e Sistemas Acoplados (404), Burger Lab (`bg-lab` virou site de outra pessoa), Corrente do Agasalho (app de desktop parado), Leads Receita + Maps (sem tela) e o card do próprio portfólio. AgendaFlow fica fora (assinado por outra pessoa). Muda a P-03. | — |
| D-14 | Entram Direcionado (agora entre os 4 grandes, no lugar de Leads), Animaqui, Estúdio DG e os sites feitos na GV5: GV5 Assessoria, Clube Vida de Cão, Stillus Car, Marmoraria Elson, Vila Focinho e La Voiture. | — |
| D-15 | Logo oficial de cada projeto, copiada do próprio repositório para `public/logos/`. | — |

| Sprint | Entrega | Testes | Status |
|---|---|---|---|
| S13 | Levantamento, prints reais, logos, `projetos.ts` refeito, filtro "Produtos", celular com um card por linha | CT-200, CT-201, CT-005 | concluída |

#### E-04 — Celular leve, pouco texto, uma cor só (pedida e concluída em 05/12/2026)

O Daniel disse que o celular não ficou bom: pesado em aparelho fraco, muito texto, cores que mudavam de uma seção para outra, e que eram 2 cards por linha (padrão do Guia, que o Animaqui segue: CSS do celular primeiro).

| ID | Decisão | Bloqueia |
|---|---|---|
| D-16 | No celular, 2 por linha (Guia `ui/fundamentos/usabilidade.md`), com 6 px de margem lateral. Substitui o "um card por linha" da E-03. | — |
| D-17 | Modo leve: largura < 768 px, até 4 núcleos, até 4 GB, economia de dados ou "reduzir movimento". Nesse modo não carrega o fundo 3D (three.js) nem as animações de rolagem e da Stack. | — |
| D-18 | No celular só fica o essencial: nome, print e número. Descrições, selos, stack e textos de apoio só no computador. | — |
| D-19 | Uma cor de destaque: roxo `#7042f8` com o lilás `#b49bff` (gradiente `--gradiente-destaque`). | — |

| Sprint | Entrega | Testes | Status |
|---|---|---|---|
| S14 | `useAparelhoLeve`, céu em CSS, 2 por linha, textos cortados no celular, cor única, seções sem tela cheia | CT-006, CT-007, CT-200 | concluída |

#### E-05 — Mostrar os sistemas trabalhando de verdade (pedida em 05/12/2026)

O Daniel pediu vídeo do Claude trabalhando sozinho como funcionário (prospectar, escrever o blog), do Zap CRUD e do Direcionado abrindo as provas e mostrando a conta; que eu lesse os projetos a fundo (os textos estavam genéricos); o fundo de estrelas voando de volta no celular; e o Hero do Android sem o vazio e com botões menores.

| ID | Decisão | Bloqueia |
|---|---|---|
| D-20 | O fundo 3D volta no celular, mais leve (900 estrelas, resolução 1x). Só some com "reduzir movimento" ou economia de dados. Substitui a parte da D-17 que tirava o three.js do celular. | — |
| D-21 | Vídeo só do que é público e sem dado de cliente. Direcionado: gravado no ar. Zap CRUD e GV5 Insight: animação com nomes fictícios, marcada como demonstração, até haver ambiente de demonstração (P-04, P-05). | — |
| D-23 | Para o Zap CRUD e o GV5 Insight, vídeo com as telas recriadas em HTML e dados fictícios (pedido do Daniel: "faz vídeo fictício"), em vez de gravar a produção: gravar o real mostraria nomes da equipe e de clientes e publicaria post de teste no blog público. Sempre com o selo "demonstração · dados fictícios". Muda a D-21. | — |
| D-22 | Texto de projeto só com fato tirado do código, do git ou de relatório; número de cliente sem o nome da loja e sem valor em reais. | — |

| Sprint | Entrega | Testes | Status |
|---|---|---|---|
| S15 | Textos dos 3 projetos refeitos, vídeos do Direcionado, demo da prospecção, fundo 3D no celular, Hero do Android | CT-205, CT-206, CT-007 | concluída |
| S16 | Vídeos fictícios do GV5 Insight e do Zap CRUD na home e nas páginas; texto do Zap CRUD na Experiência | CT-205, CT-207 | concluída |

#### Ideias soltas (ainda sem conversa)

| Ideia | Informado por | Data |
|---|---|---|
| Atualizar currículo e LinkedIn no mesmo posicionamento depois do portfólio | Daniel | 04/12/2026 |

---

## 3. Requisitos Funcionais

### Convenção de ID
`RF-XX`, faixa por domínio (tabela da 1.1). Prioridade: **Alta** = sem ela o site não cumpre o objetivo da 2.1 (apresentar e levar ao contato); **Média** = melhora a experiência.

### 3.1 Visão funcional por domínio

**1. Estrutura e navegação.** O layout raiz monta, uma vez só, o fundo estelar, as transições entre seções e o cabeçalho fixo; a página empilha as 8 seções. A rolagem encaixa no começo de cada seção (`scroll-snap`). O cabeçalho some ao rolar para baixo, volta ao rolar para cima e vira menu hambúrguer no celular.

**2. Apresentação.** O Hero entra com animação em sequência (selo, título, subtítulo, botões), tem vídeo de fundo que só toca visível e imagens que seguem o mouse no computador. O Sobre e as Tecnologias animam quando entram na tela.

**3. Projetos.** Vitrine: os projetos moram num arquivo só (`src/conteudo/projetos.ts`). Na home, os 4 principais aparecem grandes (print numa janela de navegador, números, stack) e o resto numa grade com filtro Todos/Sistemas/Sites. Cada projeto tem página própria em `/projetos/[slug]` (problema, o que foi construído, como funciona, animação quando existe, stack, chamada para o WhatsApp), feita para o Daniel mandar o link. A seção "Agentes em ação" também tem página própria, `/na-pratica`.

**4. Contato.** Quatro cartões com link direto, animados ao entrar na tela.

### 3.2 Lista de Requisitos Funcionais

| ID | Descrição | Prioridade | Origem | Status |
|---|---|---|---|---|
| RF-01 | Layout raiz com fundo estelar 3D, transições e cabeçalho fixos | Média | `src/app/layout.tsx:26-36` | Implementado |
| RF-02 | Página única com as 8 seções em ordem (Hero, Sobre, Experiência, Agentes em ação, Tecnologias, Projetos, Certificados, Contato) | Alta | `src/app/page.tsx` | Implementado |
| RF-03 | Cabeçalho com links de seção e redes, escondendo ao rolar para baixo | Alta | `src/components/layout/Cabecalho/index.tsx:9-29` | Implementado |
| RF-04 | Menu hambúrguer abaixo de 1024 px (celular e tablet; os 6 links não cabem antes disso), fecha ao escolher a seção | Alta | `src/components/layout/Cabecalho/index.tsx:133-160` | Implementado |
| RF-05 | Rolagem com encaixe no início de cada seção | Média | `src/app/global.css:26`, `:60-61` | Implementado |
| RF-08 | Menu do computador numa moldura de vidro líquido (lente e ondas ao passar o mouse) | Média | `src/components/layout/Cabecalho/index.tsx`, `src/components/ui/VidroLiquido` | Implementado |
| RF-06 | Estrelas cadentes entram girando em espiral e encolhem no buraco negro | Média | `src/components/effects/EstrelasCadentes/style.module.css` (`@keyframes sukuna`) | Implementado |
| RF-07 | Estrelas do fundo 3D escorrem para o alto da tela (buraco negro) e renascem na borda | Média | `src/components/effects/FundoEstelar/index.tsx` (`useFrame`) | Implementado |
| RF-50 | Hero com selo "Engenheiro de Software", nome, título "Agentes de IA & Automação", frase de apresentação (D-02) e os botões da RF-57 | Alta | `src/components/sections/Hero/index.tsx` | Implementado |
| RF-09 | Metadados da página: título, descrição e Open Graph com o posicionamento novo | Alta | `src/app/layout.tsx` (`metadata`) | Implementado |
| RF-51 | Animação de entrada do Hero | Média | `src/components/sections/Hero/index.tsx:15-30` | Implementado |
| RF-52 | Vídeo de fundo do Hero toca só quando a seção está visível | Média | `src/components/sections/Hero/index.tsx:84-104` | Implementado |
| RF-53 | A espiral do Hero segue o mouse (só acima de 768 px) | Média | `src/components/sections/Hero/index.tsx:36-48` | Implementado |
| RF-57 | Botões do Hero ("Ver projetos" rola até `#projetos`; "LinkedIn" abre em nova aba) em vidro líquido | Alta | `src/components/sections/Hero/index.tsx`, `src/components/ui/VidroLiquido` | Implementado |
| RF-56 | Espiral de acreção (só computador, >= 1024 px): espiral áurea girando, 12 ícones da stack atual caindo por ela até um núcleo e renascendo na borda; pausa fora da tela | Média | `src/components/effects/EspiralAcrecao/index.tsx` | Implementado |
| RF-54 | Sobre com foto, bio em duas versões (celular e computador), 3 selos (Zap CRUD, GV5, Agentes) e 3 cards (agentes de IA, sistemas, sites) | Alta | `src/components/sections/Sobre/index.tsx` | Implementado |
| RF-58 | Experiência: linha do tempo com cargo, empresa, período, feitos e números; ponto aceso nos trabalhos atuais | Alta | `src/components/sections/Experiencia/index.tsx` | Implementado |
| RF-55 | Tecnologias em 4 prateleiras de ícones: IA & Agentes (Claude, OpenAI, Gemini, MCP, WhatsApp API, Meta API, Python), Front-End & Desktop, Back-End & Dados (com Go e Supabase) e Cloud & DevOps | Alta | `src/components/sections/Tecnologias/index.tsx` (`PRATELEIRAS`) | Implementado |
| RF-62 | Certificados: lista tipo currículo (ano, nome, emissor e carga horária), do mais novo ao mais antigo, sem ícone nem brilho; o da AWS Academy tem "Verificar" para o Credly (D-05) | Média | `src/components/sections/Certificados/index.tsx` (`CERTIFICADOS`) | Implementado |
| RF-59 | Números reais com contagem animada ao aparecer: 1.536 commits em 3 meses, 135 mil linhas de Go, 6 empresas atendidas por IA, 12 artigos em 14 min | Alta | `src/components/sections/AgentesEmAcao/index.tsx` (`NUMEROS`) | Implementado |
| RF-60 | Animação do Zap CRUD: conversa de WhatsApp com as ferramentas da IA aparecendo e o pedido entrando no painel, em loop | Alta | `src/components/sections/AgentesEmAcao/index.tsx` (`ZAP`) | Implementado |
| RF-61 | Animação do funcionário Claude: tarefa da fila para "Fazendo" e "Feito", barra de progresso e registro com os 12 artigos publicados | Alta | `src/components/sections/AgentesEmAcao/index.tsx` (`ARTIGOS`) | Implementado |
| RF-100 | Vitrine: Zap CRUD, GV5 Insight, Direcionado e Torda grandes, alternando lado, com print real em moldura de navegador, logo, números, stack e os botões "Ver como funciona" e "Ver no ar" | Alta | `src/components/sections/Projetos/index.tsx`, `src/conteudo/projetos.ts` (`principal: true`) | Implementado |
| RF-101 | "Mais projetos": grade com filtro Todos / Produtos / Sistemas / Sites (1 coluna até 900 px, 2 até 1200 px, depois 3); o card inteiro leva à página do projeto | Alta | `src/components/sections/Projetos/index.tsx` (`FILTROS`) | Implementado |
| RF-102 | Página própria de cada projeto em `/projetos/[slug]`: selo, nome, resumo, print, números, problema, o que foi construído, como funciona, animação (Zap CRUD e GV5 Insight), stack, chamada para o WhatsApp com mensagem citando o projeto e 3 outros projetos. Título, descrição e Open Graph próprios | Alta | `src/app/projetos/[slug]/page.tsx` | Implementado |
| RF-103 | Botões "Ver no ar" e "Código" só quando o link existe; "Copiar link" usa o menu de compartilhar do celular ou copia o endereço | Alta | `src/app/projetos/[slug]/page.tsx`, `BotaoCompartilhar.tsx` | Implementado |
| RF-104 | `/na-pratica`: a seção "Agentes em ação" sozinha, com título e Open Graph próprios, para mandar por link | Média | `src/app/na-pratica/page.tsx` | Implementado |
| RF-105 | Vídeos gravados do projeto no ar, em moldura de celular, que só baixam e tocam quando aparecem na tela | Média | `src/components/ui/VideoCelular`, campo `videos` em `projetos.ts` | Implementado |
| RF-106 | Vídeos da prospecção e do blog do GV5 e do pedido do Zap CRUD na home ("Agentes em ação") e nas páginas dos projetos | Média | `AgentesEmAcao/index.tsx`, `public/videos` | Implementado (E-05/S16; antes era a animação `DemoLdr`) |
| RF-10 | `sitemap.xml` (home, `/na-pratica` e cada projeto) e `robots.txt` | Média | `src/app/sitemap.ts`, `src/app/robots.ts` | Implementado |
| RF-150 | Cartões de LinkedIn, GitHub, WhatsApp e e-mail | Alta | `src/components/sections/Contato/index.tsx:12-40`, `:88-95` | Implementado |

### 3.3 Detalhamento dos Requisitos

#### RF-03 — Cabeçalho que esconde ao rolar
- **Ator:** visitante.
- **Fluxo principal:** 1. Rola para baixo → cabeçalho some. 2. Rola para cima → volta. 3. Clica num link → vai à âncora da seção.
- **Critérios de aceite:** [ ] os 6 links levam a `/#sobre`, `/#experiencia`, `/#na-pratica`, `/#tecnologias`, `/#projetos`, `/#contato`, inclusive a partir das páginas de projeto.
- **Fonte:** `src/components/layout/Cabecalho/index.tsx:22-29`, `:31`

#### RF-52 — Vídeo do Hero só visível
- **Fluxo principal:** 1. Seção com 10% visível → `play()`. 2. Saiu da tela → `pause()`.
- **Critérios de aceite:** [ ] fora do Hero, o vídeo fica pausado.
- **Requisitos relacionados:** RNF-01, RN-02
- **Fonte:** `src/components/sections/Hero/index.tsx:84-104`

#### RF-102 — Página do projeto
- **Ator:** quem recebeu o link do Daniel, ou quem clicou na vitrine.
- **Fluxo principal:** 1. Abre `/projetos/zap-crud`. 2. Lê o problema, o que foi feito e como funciona. 3. Vê a animação rodando. 4. Fala no WhatsApp ou vai para outro projeto.
- **Fluxo alternativo:** slug que não existe → 404 (`dynamicParams = false`).
- **Critérios de aceite:** [ ] cada página tem título e imagem próprios ao compartilhar; [ ] as páginas são geradas no build.
- **Fonte:** `src/app/projetos/[slug]/page.tsx`

#### RF-103 — Links do projeto
- **Fluxo alternativo:** `linkNoAr` ou `linkCodigo` ausente → o botão não aparece.
- **Fonte:** `src/app/projetos/[slug]/page.tsx`, `src/components/sections/Projetos/index.tsx`

### 3.4 Endpoints e Server Actions

Nenhum. O site é só front-end estático.

### 3.5 Telas

| Rota | Tela |
|---|---|
| `/` | Página única com as seções Início, Sobre, Experiência, Agentes em ação, Tecnologias, Projetos, Certificados e Contato |
| `/projetos/[slug]` | Página de um projeto (17, geradas no build a partir de `src/conteudo/projetos.ts`) |
| `/na-pratica` | Só a seção "Agentes em ação" |
| `/sitemap.xml`, `/robots.txt` | Para o Google |

---

## 4. Requisitos Não Funcionais

### 4.1 Lista de Requisitos Não Funcionais (ISO 25010)

| ID | Característica | Descrição | Critério de Aceite / Métrica | Prioridade |
|---|---|---|---|---|
| RNF-01 | Eficiência | Vídeo do Hero pausado fora da tela | `threshold: 0.1`, `src/components/sections/Hero/index.tsx:99` | Média |
| RNF-02 | Eficiência | Movimento do mouse limitado a 1 cálculo a cada 40 ms, listener `passive` | `src/components/sections/Hero/index.tsx:66-68`, `:82` | Média |
| RNF-03 | Eficiência | Animações de seção rodam uma vez (observer desligado depois) | `src/components/sections/Sobre/index.tsx:50` | Média |
| RNF-04 | Compatibilidade | Bio e ícones com versão própria para celular | `src/components/sections/Sobre/index.tsx:92-115`; `Hero/index.tsx:186-195` | Alta |
| RNF-06 | Usabilidade | Com "reduzir movimento" no sistema: sem estrelas cadentes, fundo 3D parado e espiral parada | `EstrelasCadentes/style.module.css`, `FundoEstelar/index.tsx`, `EspiralAcrecao/index.tsx` | Média |
| RNF-07 | Eficiência | Espiral só anima com a seção visível (IntersectionObserver) | `EspiralAcrecao/index.tsx` | Média |
| RNF-08 | Eficiência | Animações da seção "Agentes em ação" só andam com a seção visível; com "reduzir movimento" mostram direto o estado final | `AgentesEmAcao/index.tsx` (`usePassos`) | Média |
| RNF-09 | Eficiência | Modo leve no celular e em aparelho fraco: sem three.js, sem animejs de rolagem, 6 estrelas cadentes, sem `backdrop-filter` nos cards | `src/hooks/useAparelhoLeve.ts`, `BackgroundWrapper/index.tsx`, `global.css` | Alta |
| RNF-10 | Usabilidade | Celular: 2 por linha, margem de 6 px, texto ≥ 14 px, alvos ≥ 44 px | `@media (max-width: 767px)` no fim de cada `style.module.css` | Alta |
| RNF-05 | Segurança | Links externos com `rel="noopener noreferrer"` | `src/components/sections/Projetos/index.tsx:179`, `:184` | Média |

### 4.2 Conformidade com a LGPD

O site não coleta dado pessoal (sem formulário, cookie ou analytics no código). Nenhum princípio tem implementação própria.

---

## 5. Regras de Negócio

### 5.1 Lista de Regras de Negócio

| ID | Descrição | Requisitos Relacionados |
|---|---|---|
| RN-01 | O efeito de mouse do Hero não roda em telas com menos de 768 px (`Hero/index.tsx:65`) | RF-53 |
| RN-02 | O vídeo do Hero toca com 10% da seção visível (`Hero/index.tsx:99`) | RF-52 |
| RN-03 | Projeto sem `linkNoAr`/`linkCodigo` não mostra o botão correspondente | RF-103 |
| RN-04 | Projeto com `principal: true` vai para o topo da vitrine; os outros vão para a grade com filtro | RF-100, RF-101 |

---

## 6. Projeto e Arquitetura do Software

### 6.1 Visão arquitetural

Next.js App Router: a home (`/`), uma página por projeto (`/projetos/[slug]`, estática) e `/na-pratica`. Componentes separados em `layout`, `sections`, `ui` e `effects`, cada um com `index.tsx` + `style.module.css`. Os projetos ficam em `src/conteudo/projetos.ts` (usado pela vitrine, pelas páginas e pelo sitemap); o resto do conteúdo fica em constantes no topo de cada seção (`CARDS`, `PRATELEIRAS`, `CERTIFICADOS`, `contatos`). As animações do Zap CRUD e do funcionário Claude ficam em `AgentesEmAcao/Demos.tsx` e aparecem na home e nas páginas dos dois projetos.

### 6.2 Diagrama de arquitetura

```mermaid
flowchart TD
    L[layout.tsx] --> BG[BackgroundWrapper / FundoEstelar 3D]
    L --> TR[TransitionEffects]
    L --> CB[Cabecalho]
    L --> P[page.tsx]
    P --> H[Hero + HeroEffects]
    P --> S[Sobre]
    P --> T[Tecnologias + TechEffects]
    P --> PR[Projetos]
    P --> C[Contato]
```

### 6.3 Stack Tecnológica

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16.2.5, React 19.2.4, TypeScript 5 |
| 3D | three 0.184, @react-three/fiber 9.6, @react-three/drei 10.7, maath 0.10 |
| Animação | animejs 3.2.2 |
| Ícones | react-icons 5.6 |
| Estilo | CSS Modules + `src/app/global.css` com os tokens do Guia (`ui/tokens`); Tailwind 4 instalado no PostCSS (`postcss.config.mjs:3`) |
| Fonte | Inter (`next/font/google`) |
| Hospedagem | Vercel (A confirmar no painel; endereço `portfolio-dg.vercel.app`) |

### 6.4 Modelo de Dados

Sem banco. Os dados são as constantes listadas na 6.1.

### 6.5 Estrutura de Pastas do Projeto

```text
/public
  /icons          ícones e logo
  /imagens        foto de perfil e artes do Hero
  /img-projetos   imagem de cada projeto
  /videos         blackhole.webm (Hero)
/src
  /app            layout.tsx, page.tsx, global.css, sitemap.ts, robots.ts
    /projetos/[slug]  página de cada projeto + BotaoCompartilhar
    /na-pratica   "Agentes em ação" sozinha
  /conteudo       projetos.ts (fonte única dos projetos)
  /hooks          useAparelhoLeve (modo leve do celular)
  /components
    /layout       Cabecalho
    /sections     Hero, Sobre, Experiencia, AgentesEmAcao (+ Demos), Tecnologias, Projetos, Certificados, Contato
    /ui           VidroLiquido (do Guia), MolduraNavegador
    /effects      BackgroundWrapper, FundoEstelar, EstrelasCadentes, EspiralAcrecao, HeroEffects, TechEffects, TransitionEffects
```

### 6.6 Infraestrutura e como rodar

- `npm install` → `npm run dev` (local), `npm run build` (produção). Sem variáveis de ambiente.

---

## 7. Plano e Casos de Teste

### 7.1 Estratégia e Ambientes

- **Estratégia:** casos derivados do código; não há teste automatizado. Critério de pronto: `npx tsc --noEmit` e `npm run build` sem erro, e conferência visual no navegador (computador e celular).
- **Ambientes:** local (`npm run dev`) e produção na Vercel.

### 7.2 Casos de Teste

| ID | Ref. | Cenário | Passos | Resultado Esperado |
|---|---|---|---|---|
| CT-001 | RF-03 | Navegar pelo cabeçalho | Clicar em cada link | Vai para a seção certa |
| CT-002 | RF-04 | Menu no celular e tablet | Largura < 1024 px, abrir menu, escolher seção | Menu fecha e a página vai à seção |
| CT-003 | RF-06, RF-07 | Estrelas puxadas | Abrir `/` e observar 10 s | Riscos curvam em direção ao buraco negro; pontos do fundo escorrem para o alto |
| CT-004 | RF-08 | Menu de vidro | Passar o mouse sobre o menu no computador | Lente e ondas seguem o ponteiro; links continuam clicáveis |
| CT-104 | RF-56 | Espiral | Abrir em tela >= 1024 px | Ícones descem pela espiral até o núcleo e renascem na borda |
| CT-106 | RF-57 | Botões de vidro | Clicar em "Ver projetos" e em "LinkedIn" | Rola até `#projetos`; LinkedIn abre em nova aba |
| CT-105 | RNF-06 | Movimento reduzido | Ligar "reduzir movimento" no sistema e abrir `/` | Sem estrelas cadentes; espiral e fundo parados |
| CT-100 | RF-50 | Hero carrega | Abrir `/` | Selo, nome, título e botões aparecem animados |
| CT-101 | RF-52 | Vídeo pausa | Rolar até Projetos | Vídeo do Hero pausado |
| CT-102 | RF-53 | Mouse no Hero | Mexer o mouse no computador | Imagens se deslocam; no celular não |
| CT-103 | RF-54 | Bio responsiva | Abrir no celular e no computador | Cada um mostra a sua versão |
| CT-110 | RF-58 | Experiência | Rolar até a seção | GV5, Zap CRUD e FATEC na linha do tempo; ponto aceso nos atuais |
| CT-120 | RF-55 | Tecnologias | Rolar até a seção | 4 prateleiras: IA & Agentes, Front-End & Desktop, Back-End & Dados, Cloud & DevOps |
| CT-121 | RF-62 | Certificados | Rolar até a seção; clicar em "Verificar" | 8 linhas do mais novo ao mais antigo; "Verificar" abre o Credly |
| CT-200 | RF-100, RF-101 | Vitrine | Rolar até Projetos; trocar o filtro | 4 projetos grandes com logo; a grade mostra só produtos, sistemas ou sites conforme o filtro; no celular, 2 cards por linha só com print e nome; nenhuma imagem gerada por IA |
| CT-006 | RNF-09 | Celular leve | Abrir `/` a 360 px | Céu em CSS (sem canvas 3D); rolagem sem travar |
| CT-007 | RNF-10, D-19 | Celular compacto | Rolar a home a 360 px | Certificados e Contato 2 por linha; sem buraco preto entre seções; destaque sempre roxo/lilás |
| CT-201 | RF-102 | Página do projeto | Abrir `/projetos/zap-crud` direto pelo link | Página completa com a animação rodando; título "Zap CRUD \| Daniel Gomes" |
| CT-202 | RF-103 | Projeto sem link | Abrir `/projetos/torda` | Sem "Ver no ar" nem "Código"; "Copiar link" funciona |
| CT-203 | RF-102 | Slug errado | Abrir `/projetos/nao-existe` | 404 |
| CT-204 | RF-104 | Na prática | Abrir `/na-pratica` | Números e as três animações; menu leva de volta às seções da home |
| CT-205 | RF-105 | Vídeos do Direcionado | Abrir `/projetos/direcionado` e rolar até "Gravado no ar" | Os 2 vídeos aparecem lado a lado e tocam sozinhos, sem som; fora da tela param |
| CT-206 | RF-106 | Prospecção | Rolar até "Claude prospectando" | O vídeo toca: restaurantes passam pelas etapas, um é descartado e o card do lead abre com prioridade e ganchos |
| CT-207 | RF-106 | Vídeos na home | Rolar até "Agentes em ação" a 390 px | 4 vídeos, 2 por linha, tocando sozinhos sem som, com o selo de demonstração |
| CT-005 | RF-10 | Sitemap | Abrir `/sitemap.xml` | Home, `/na-pratica` e as 17 páginas de projeto |
| CT-210 | RF-59 | Números | Rolar até "Agentes em ação" | Os 4 números sobem do zero até o valor |
| CT-211 | RF-60 | Zap CRUD | Esperar a conversa terminar | O pedido #128 entra na coluna "Novos" e o ciclo recomeça |
| CT-212 | RF-61 | Funcionário Claude | Observar o quadro | A tarefa vai de Fila para Fazendo, a barra enche até 12/12 e a tarefa vai para Feito |
| CT-300 | RF-150 | Contato | Clicar em cada cartão | Abre LinkedIn, GitHub, WhatsApp e e-mail |

---

## 8. Matriz de Rastreabilidade

| Requisito | Descrição | Caso(s) de Teste | Localização no Código | Status |
|---|---|---|---|---|
| RF-01 | Layout raiz | CT-100 | `src/app/layout.tsx` | Implementado |
| RF-02 | Página única | CT-200 | `src/app/page.tsx` | Implementado |
| RF-03 | Cabeçalho | CT-001 | `src/components/layout/Cabecalho/index.tsx` | Implementado |
| RF-04 | Menu celular | CT-002 | `src/components/layout/Cabecalho/index.tsx` | Implementado |
| RF-05 | Encaixe de rolagem | CT-001 | `src/app/global.css` | Implementado |
| RF-08 | Menu de vidro | CT-004 | `src/components/layout/Cabecalho`, `src/components/ui/VidroLiquido` | Implementado |
| RF-57 | Botões de vidro | CT-106 | `src/components/sections/Hero`, `src/components/ui/VidroLiquido` | Implementado |
| RF-06 | Estrelas em espiral | CT-003 | `src/components/effects/EstrelasCadentes` | Implementado |
| RF-07 | Fundo puxado | CT-003 | `src/components/effects/FundoEstelar/index.tsx` | Implementado |
| RF-56 | Espiral de acreção | CT-104 | `src/components/effects/EspiralAcrecao` | Implementado |
| RF-50 | Hero | CT-100 | `src/components/sections/Hero/index.tsx` | Implementado |
| RF-51 | Animação do Hero | CT-100 | `src/components/sections/Hero/index.tsx` | Implementado |
| RF-52 | Vídeo visível | CT-101 | `src/components/sections/Hero/index.tsx` | Implementado |
| RF-53 | Mouse no Hero | CT-102 | `src/components/sections/Hero/index.tsx` | Implementado |
| RF-54 | Sobre | CT-103 | `src/components/sections/Sobre/index.tsx` | Implementado |
| RF-58 | Experiência | CT-110 | `src/components/sections/Experiencia` | Implementado |
| RF-55 | Tecnologias | CT-120 | `src/components/sections/Tecnologias/index.tsx` | Implementado |
| RF-62 | Certificados | CT-121 | `src/components/sections/Certificados` | Implementado |
| RF-59 | Números | CT-210 | `src/components/sections/AgentesEmAcao` | Implementado |
| RF-60 | Demo Zap CRUD | CT-211 | `src/components/sections/AgentesEmAcao` | Implementado |
| RF-61 | Demo funcionário Claude | CT-212 | `src/components/sections/AgentesEmAcao` | Implementado |
| RF-100 | Vitrine principais | CT-200 | `src/components/sections/Projetos/index.tsx` | Implementado |
| RF-101 | Grade com filtro | CT-200 | `src/components/sections/Projetos/index.tsx` | Implementado |
| RF-102 | Página do projeto | CT-201, CT-203 | `src/app/projetos/[slug]` | Implementado |
| RF-103 | Links do projeto | CT-202 | `src/app/projetos/[slug]` | Implementado |
| RF-104 | Na prática | CT-204 | `src/app/na-pratica/page.tsx` | Implementado |
| RF-105 | Vídeos | CT-205 | `src/components/ui/VideoCelular` | Implementado |
| RF-106 | Vídeos dos sistemas | CT-206, CT-207 | `AgentesEmAcao/index.tsx`, `public/videos` | Implementado |
| RF-10 | Sitemap e robots | CT-005 | `src/app/sitemap.ts`, `src/app/robots.ts` | Implementado |
| RF-150 | Contato | CT-300 | `src/components/sections/Contato/index.tsx` | Implementado |

---

## 9. Glossário

| Termo | Definição |
|---|---|
| Seção snap | Seção com a classe `.secao-snap`, onde a rolagem encaixa |
| Prateleira | Grupo de ícones da seção Tecnologias |
| Destaque (★) | Projeto com `destaque: true` |
| Zap CRUD | SaaS de atendimento com IA no WhatsApp criado pelo Daniel (E-01) |
| GV5 Insight | Sistema interno da GV5 Assessoria feito pelo Daniel (E-01) |

---

## 10. Anexos e Referências

### 10.1 Referências

- Repositório: `https://github.com/dg-2025/portfolio`
- Guia do Daniel: `Cerebro/Guia/conhecimento/arquitetura/landing-page.md`

### 10.2 Histórico do projeto

12 commits, de 22/01/2026 (`e52162b`, "deploy inicial") a 15/07/2026 (`d450aeb`, "ajustes no css"). Últimas mudanças de conteúdo: "atualizando projetos" (`c8dbc4c`, 15/07/2026).

### 10.3 Pendências

- O projeto não tem `CLAUDE.md` (o Guia pede o modelo de landing page na raiz).

### 10.4 Achados

| ID | Achado |
|---|---|
| A-02 | Tailwind 4 está instalado e ligado no PostCSS (`postcss.config.mjs:3`), mas os estilos são CSS Modules. |
| A-04 | `README.md` é o padrão do `create-next-app`. |
| A-06 | Fora deste projeto: o `remote` do git em `SaaS/04Sorteio` tem um token do GitHub escrito na URL. Trocar o token e tirar da URL (`git remote set-url`). |
| A-07 | `bg-lab.vercel.app` (antigo link do Burger Lab) hoje é um site de outra pessoa. |

### 10.5 Como este documento foi levantado

Leitura do código da `main` (`d450aeb`), do `package.json` e do histórico do git em 04/12/2026. Sem banco.
