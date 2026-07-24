const translations = {
  pt: {
    navAbout: "Sobre", navProjects: "Projetos", navExperience: "Experiência", navContact: "Contato",
    heroEyebrow: "BI & DATA ANALYST · BELÉM, BRASIL",
    heroTitle: "Transformo dados operacionais em decisões claras.",
    heroLead: "Desenvolvo dashboards, modelos de dados e pipelines que conectam a realidade técnica do ERP às métricas que a gestão precisa acompanhar.",
    seeProjects: "Ver projetos", downloadCV: "Baixar CV", factProjects: "estudos de caso",
    factFocus: "foco técnico", factValue: "ponte para decisão", status: "Aberto a oportunidades em Dados e BI",
    aboutEyebrow: "PERFIL", aboutTitle: "Dados com contexto de negócio.",
    aboutP1: "Sou Analista de BI & Dados na TOTVS Norte. Mapeio estruturas do ERP Protheus, desenvolvo dashboards em GoodData e traduzo regras operacionais em indicadores confiáveis.",
    aboutP2: "Antes disso, participei do Observatório do Turismo do Pará, integrando dados de quatro setores e fontes como IPEA, IBGE e Infraero para apoiar políticas públicas estaduais.",
    aboutP3: "Minha formação em Engenharia Naval pela UFPA fortaleceu uma abordagem orientada a sistemas, modelagem e resolução estruturada de problemas.",
    toolkit: "Ferramentas", projectsEyebrow: "PROJETOS SELECIONADOS", projectsTitle: "Da pergunta ao impacto.",
    projectsIntro: "Cinco estudos de caso cobrindo BI, dados públicos, comportamento de usuários, sustentabilidade e operações financeiras.",
    experienceEyebrow: "TRAJETÓRIA", experienceTitle: "Experiência profissional.", present: "Presente",
    role1: "Analista de BI", role1Desc: "Dashboards em GoodData, consultas SQL, pipelines no CloudConnect, validação de indicadores e discovery de requisitos em ambientes ERP.",
    role2: "Analista de Dados", role2Desc: "Integração de fontes públicas, automação de coleta e dashboards em Power BI para o Observatório do Turismo do Pará.",
    education: "Bacharelado em Engenharia Naval", educationDesc: "Formação quantitativa com base em modelagem, otimização e pensamento sistêmico.",
    contactEyebrow: "CONTATO", contactTitle: "Vamos transformar dados em uma decisão melhor?",
    contactText: "Estou disponível para conversar sobre oportunidades em Dados, BI e Analytics.",
    footer: "Construído com HTML, CSS e JavaScript.", open: "Ver estudo de caso", project: "PROJETO",
    challenge: "Desafio", approach: "Abordagem", result: "Resultado", tools: "Ferramentas", insights: "Principais pontos", gallery: "Galeria"
  },
  en: {
    navAbout: "About", navProjects: "Projects", navExperience: "Experience", navContact: "Contact",
    heroEyebrow: "BI & DATA ANALYST · BELÉM, BRAZIL",
    heroTitle: "I turn operational data into clear decisions.",
    heroLead: "I build dashboards, data models, and pipelines that connect the technical reality of ERP systems to the metrics management teams need.",
    seeProjects: "View projects", downloadCV: "Download CV", factProjects: "case studies",
    factFocus: "technical focus", factValue: "bridge to decisions", status: "Open to Data and BI opportunities",
    aboutEyebrow: "PROFILE", aboutTitle: "Data with business context.",
    aboutP1: "I am a BI & Data Analyst at TOTVS Norte. I map Protheus ERP structures, build GoodData dashboards, and translate operational rules into reliable indicators.",
    aboutP2: "Previously, I worked on the Pará Tourism Observatory, integrating data from four sectors and sources such as IPEA, IBGE, and Infraero to support state public policy.",
    aboutP3: "My Naval Engineering degree from UFPA shaped a systems-oriented approach grounded in modeling, optimization, and structured problem solving.",
    toolkit: "Toolkit", projectsEyebrow: "SELECTED PROJECTS", projectsTitle: "From question to impact.",
    projectsIntro: "Five case studies spanning BI, public data, user behavior, sustainability, and financial operations.",
    experienceEyebrow: "CAREER", experienceTitle: "Professional experience.", present: "Present",
    role1: "BI Analyst", role1Desc: "GoodData dashboards, SQL queries, CloudConnect pipelines, KPI validation, and requirements discovery in ERP environments.",
    role2: "Data Analyst", role2Desc: "Public-source integration, collection automation, and Power BI dashboards for the Pará Tourism Observatory.",
    education: "BSc in Naval Engineering", educationDesc: "Quantitative training in modeling, optimization, and systems thinking.",
    contactEyebrow: "CONTACT", contactTitle: "Shall we turn data into a better decision?",
    contactText: "I am available to discuss opportunities in Data, BI, and Analytics.",
    footer: "Built with HTML, CSS, and JavaScript.", open: "View case study", project: "PROJECT",
    challenge: "Challenge", approach: "Approach", result: "Outcome", tools: "Tools", insights: "Key points", gallery: "Gallery"
  }
};

const projects = [
  {
    id: "tourism", cover: "assets/projects/analise-de-dados-turisticos-cover.jpeg",
    images: ["assets/projects/analise-de-dados-turisticos-01.png","assets/projects/analise-de-dados-turisticos-02.png","assets/projects/analise-de-dados-turisticos-03.png"],
    tags: ["Power BI", "Excel", "ETL", "CRISP-DM", "Web scraping"],
    pt: {
      title: "Análise de dados turísticos", card: "Integração de fontes públicas e dashboards para o Observatório do Turismo do Pará.",
      summary: "Projeto desenvolvido no LANO/UFPA em parceria com a SETUR-PA para consolidar informações do turismo paraense e apoiar decisões de políticas públicas.",
      challenge: "Dados de alimentação, transporte, hotelaria e atrações estavam distribuídos entre fontes como IPEA, IBGE e Infraero, com diferentes estruturas e formas de coleta.",
      approach: "Apliquei CRISP-DM, combinei coleta manual e web scraping, tratei e consolidei as bases no Excel e construí visualizações interativas no Power BI.",
      result: "Uma base unificada e dashboards alinhados às necessidades da SETUR-PA, permitindo analisar perfis, tendências e lacunas de cobertura dos municípios.",
      insights: ["Integração de três fontes externas confiáveis.", "Automação parcial da coleta, reduzindo inconsistências e retrabalho.", "Mapeamento dos 144 municípios paraenses e identificação de lacunas de dados.", "Modelagem preditiva não foi necessária: o foco foi preparação, validação e visualização."]
    },
    en: {
      title: "Tourism data analysis", card: "Public-source integration and dashboards for the Pará Tourism Observatory.",
      summary: "A LANO/UFPA project delivered with SETUR-PA to consolidate tourism information and support evidence-based public policy.",
      challenge: "Data on food services, transportation, hospitality, and attractions was fragmented across IPEA, IBGE, Infraero, and other sources, each with different structures and collection methods.",
      approach: "I applied CRISP-DM, combined manual collection with web scraping, cleaned and consolidated data in Excel, and built interactive Power BI views.",
      result: "A unified dataset and dashboards aligned with SETUR-PA's needs, supporting the analysis of profiles, trends, and coverage gaps across municipalities.",
      insights: ["Integration of three trusted external sources.", "Partially automated collection, reducing inconsistencies and rework.", "Coverage mapping for all 144 municipalities in Pará.", "No predictive model was required; the focus was preparation, validation, and visualization."]
    }
  },
  {
    id: "teomewhy", cover: "assets/projects/analise-do-sistema-de-pontos-do-teo-me-why-cover.jpeg",
    images: ["assets/projects/analise-do-sistema-de-pontos-do-teo-me-why-01.png","assets/projects/analise-do-sistema-de-pontos-do-teo-me-why-02.png","assets/projects/analise-do-sistema-de-pontos-do-teo-me-why-03.png"],
    tags: ["Python", "Pandas", "SQL", "Power BI", "DAX"],
    pt: {
      title: "Sistema de pontos Teo Me Why", card: "Análise comportamental de usuários e proposta de segmentação por engajamento.",
      summary: "Projeto do Data Glow Up #35 com dados do sistema de pontos do canal TeoMeWhy na Twitch.",
      challenge: "Entender como 1.463 usuários acumulavam e utilizavam pontos e transformar três tabelas de transações em uma leitura útil de engajamento.",
      approach: "Explorei os CSVs com Pandas, Seaborn e Matplotlib; validei registros com SQL; tratei os dados no Power Query; e criei medidas e segmentos em DAX.",
      result: "Dashboard que acompanha saldo, histórico de transações e classes de engajamento inspiradas no universo visual do canal.",
      insights: ["Saldo médio de 374 pontos, mediana de 104 e máximo de 10.767, indicando forte assimetria à direita.", "A maior parte das transações concedia 1 ponto.", "Datas vazias foram identificadas em SQL e excluídas apenas das visualizações temporais.", "Usuários foram segmentados como Aprendiz, Alquimista, Invocador, Feiticeiro e Arquimago."]
    },
    en: {
      title: "Teo Me Why points system", card: "User behavior analysis and an engagement-based segmentation proposal.",
      summary: "A Data Glow Up #35 project using data from the TeoMeWhy Twitch channel's loyalty points system.",
      challenge: "Understand how 1,463 users earned and spent points and turn three transaction tables into an actionable view of engagement.",
      approach: "I explored CSV files with Pandas, Seaborn, and Matplotlib; validated records in SQL; transformed data in Power Query; and built DAX measures and segments.",
      result: "A dashboard covering balances, transaction history, and engagement classes inspired by the channel's visual identity.",
      insights: ["Average balance of 374 points, median of 104, and maximum of 10,767, revealing a strong right skew.", "Most transactions awarded one point.", "Missing dates were detected with SQL and removed only from time-based views.", "Users were segmented into five engagement tiers with a magic-themed naming system."]
    }
  },
  {
    id: "ceap", cover: "assets/projects/analise-da-cota-para-o-exercicio-da-atividade-parlamentar-cover.png",
    images: ["assets/projects/analise-da-cota-para-o-exercicio-da-atividade-parlamentar-01.png","assets/projects/analise-da-cota-para-o-exercicio-da-atividade-parlamentar-02.png"],
    tags: ["Power BI", "Power Query", "Excel", "CRISP-DM", "Dados públicos"],
    pt: {
      title: "Cota parlamentar (CEAP)", card: "Consolidação de dados públicos de 2020 a 2024 e análise de padrões de despesas.",
      summary: "Projeto Data Glow Up #43 sobre os registros da Cota para o Exercício da Atividade Parlamentar da Câmara dos Deputados.",
      challenge: "Consolidar vários arquivos anuais com milhares de linhas e analisar despesas sem tirar conclusões precipitadas a partir de valores isolados.",
      approach: "Conectei uma pasta de arquivos no Power BI, combinei os anos de 2020 a 2024, corrigi tipos, removi inconsistências e estruturei medidas, filtros e rankings.",
      result: "Dashboard interativo com evolução temporal, maiores despesas, deputados, partidos e comparação entre anos.",
      insights: ["Dezembro se destacou como o mês de maior despesa.", "Divulgação da Atividade Parlamentar somou mais de R$ 361 milhões, cerca de 33% do total entre 2020 e 2024.", "Em 2024, Meire Serafim, Pompeo de Mattos e Zé Haroldo Cathedral lideraram o uso da cota.", "PL, PT e União foram os partidos com maiores gastos em 2024."]
    },
    en: {
      title: "Parliamentary allowance (CEAP)", card: "Consolidation of 2020–2024 public data and analysis of spending patterns.",
      summary: "A Data Glow Up #43 project exploring Brazil's federal parliamentary allowance records.",
      challenge: "Consolidate multiple annual files containing thousands of rows and analyze spending without overreacting to isolated values.",
      approach: "I connected a folder of files to Power BI, combined 2020–2024 data, fixed types, filtered inconsistent records, and designed measures, filters, and rankings.",
      result: "An interactive dashboard covering time trends, top expenses, representatives, parties, and year-over-year comparison.",
      insights: ["December stood out as the highest-spending month.", "Parliamentary activity promotion exceeded BRL 361 million, about 33% of total spending from 2020 to 2024.", "Meire Serafim, Pompeo de Mattos, and Zé Haroldo Cathedral led allowance use in 2024.", "PL, PT, and União were the highest-spending parties in 2024."]
    }
  },
  {
    id: "ewaste", cover: "assets/projects/descarte-de-lixo-eletronico-na-amazonia-cover.png",
    images: ["assets/projects/descarte-de-lixo-eletronico-na-amazonia-01.png","assets/projects/descarte-de-lixo-eletronico-na-amazonia-03.png","assets/projects/descarte-de-lixo-eletronico-na-amazonia-05.png","assets/projects/descarte-de-lixo-eletronico-na-amazonia-06.png"],
    tags: ["Python", "Pandas", "Seaborn", "Matplotlib", "EDA"],
    pt: {
      title: "Lixo eletrônico na Amazônia", card: "EDA de um problema socioambiental e proposta de coleta itinerante orientada por dados.",
      summary: "Análise exploratória de um conjunto fictício inspirado em desafios reais do descarte eletrônico na Amazônia.",
      challenge: "Transformar 150 registros com valores ausentes, categorias inconsistentes e ruídos em um diagnóstico responsável e acionável.",
      approach: "Usei Python no Google Colab, imputação categórica e média condicional por tipo de eletrônico, padronização textual, análise temporal, geográfica e cruzada.",
      result: "Diagnóstico que conectou sazonalidade, infraestrutura e educação ambiental a uma proposta de Rede Amazônica de Pontos de Coleta Itinerantes.",
      insights: ["Cinco colunas críticas tinham 10% de valores ausentes.", "Baterias, celulares e computadores foram os itens mais frequentes.", "Belém e Santarém apresentaram os maiores volumes.", "Educação ambiental ajudava, mas não substituía infraestrutura de coleta.", "A proposta prioriza picos sazonais, municípios críticos e coleta especializada."]
    },
    en: {
      title: "Electronic waste in the Amazon", card: "EDA of a socio-environmental problem and a data-driven mobile collection proposal.",
      summary: "Exploratory analysis of a synthetic dataset inspired by real electronic-waste challenges in the Amazon.",
      challenge: "Turn 150 records containing missing values, inconsistent categories, and noise into a responsible, actionable diagnosis.",
      approach: "I used Python in Google Colab, categorical and conditional-mean imputation, text standardization, and temporal, geographic, and cross-variable analysis.",
      result: "A diagnosis connecting seasonality, infrastructure, and environmental education to a proposal for an Amazon Mobile Collection Point Network.",
      insights: ["Five critical columns had 10% missing values.", "Batteries, mobile phones, and computers were the most frequent items.", "Belém and Santarém recorded the largest volumes.", "Environmental education helped but could not replace collection infrastructure.", "The proposal prioritizes seasonal peaks, critical municipalities, and specialized collection."]
    }
  },
  {
    id: "funeral", cover: "assets/projects/dashboard-financeiro-de-funerais-cover.png",
    images: ["assets/projects/dashboard-financeiro-de-funerais-01.png"],
    tags: ["SQL", "GoodData", "CloudConnect", "ERP", "BI"],
    pt: {
      title: "Dashboard financeiro de funerais", card: "Visão ponta a ponta do funil financeiro em um projeto real com ERP e cliente externo.",
      summary: "Projeto de BI entregue em produção para consolidar o ciclo entre orçamento, faturamento, cancelamento, receitas, despesas e performance comercial.",
      challenge: "O gestor não tinha uma visão consolidada do ciclo financeiro, e diferentes fluxos do ERP atendiam clientes particulares e associados com ou sem carência.",
      approach: "Alterei queries SQL, pipelines no CloudConnect e visualizações no GoodData, combinando apontamentos, movimentações financeiras e notas fiscais com validação de especialistas de ERP e BI.",
      result: "Dashboard entregue e em uso, concluído em aproximadamente dois meses e validado pelo cliente como o primeiro projeto externo conduzido por mim de forma autônoma.",
      insights: ["Mais de três tabelas do ERP foram alteradas com controle de risco de produção.", "Identifiquei funerais faturados sem vínculo com pedido de venda; a falha operacional foi corrigida na fonte.", "Um novo campo de vendedor final permitiu acompanhar os quatro atendentes.", "As entregas cobriram orçamento, aberto, faturamento, perdas, produtos, receitas, despesas e saldo."]
    },
    en: {
      title: "Funeral services financial dashboard", card: "End-to-end financial funnel visibility in a production ERP project for an external client.",
      summary: "A production BI project consolidating quotations, billing, cancellations, revenue, expenses, and sales performance.",
      challenge: "Management lacked a consolidated financial-cycle view, while the ERP used different flows for private customers and plan members with or without waiting periods.",
      approach: "I updated SQL queries, CloudConnect pipelines, and GoodData views, combining service records, financial transactions, and invoices with ERP and senior BI validation.",
      result: "A client-approved dashboard delivered to production in approximately two months—my first external client project led autonomously at the company.",
      insights: ["More than three ERP tables were updated under production-risk controls.", "I detected billed funerals without a linked sales order; the operational issue was corrected at the source.", "A new final-seller field enabled performance tracking for four attendants.", "Delivery covered quotations, open items, billing, losses, products, revenue, expenses, and balance."]
    }
  }
];

let language = localStorage.getItem("portfolio-language") || "pt";
const grid = document.querySelector("#projectGrid");
const dialog = document.querySelector("#projectDialog");
const dialogContent = document.querySelector("#dialogContent");

function renderProjects() {
  grid.innerHTML = projects.map((project, index) => {
    const copy = project[language];
    return `<article class="project-card" tabindex="0" role="button" data-project="${project.id}" aria-label="${copy.title}">
      <div class="project-image"><img src="${project.cover}" alt="" loading="lazy"></div>
      <div class="project-card-content">
        <span class="project-index">${String(index + 1).padStart(2, "0")} · ${translations[language].project}</span>
        <h3>${copy.title}</h3><p>${copy.card}</p>
        <div class="tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
        <span class="open-project">${translations[language].open} →</span>
      </div></article>`;
  }).join("");
}

function openProject(id) {
  const project = projects.find(item => item.id === id);
  const copy = project[language];
  const t = translations[language];
  dialogContent.innerHTML = `
    <div class="dialog-hero"><img src="${project.cover}" alt=""><div class="dialog-title">
      <p class="eyebrow">${t.project}</p><h2 id="dialogTitle">${copy.title}</h2>
      <div class="tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
    </div></div>
    <div class="dialog-body">
      <p class="dialog-summary">${copy.summary}</p>
      <div class="case-grid">
        <div class="case-block"><h3>${t.challenge}</h3><p>${copy.challenge}</p></div>
        <div class="case-block"><h3>${t.approach}</h3><p>${copy.approach}</p></div>
        <div class="case-block"><h3>${t.result}</h3><p>${copy.result}</p></div>
        <div class="case-block"><h3>${t.tools}</h3><p>${project.tags.join(" · ")}</p></div>
      </div>
      <div class="insights"><h3>${t.insights}</h3><ul>${copy.insights.map(x => `<li>${x}</li>`).join("")}</ul></div>
      <div class="gallery" aria-label="${t.gallery}">${project.images.map((image, i) => `<a href="${image}" target="_blank" rel="noopener"><img src="${image}" loading="lazy" alt="${copy.title} — ${t.gallery} ${i + 1}"></a>`).join("")}</div>
    </div>`;
  dialog.showModal();
  document.body.style.overflow = "hidden";
}

function applyLanguage() {
  document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = translations[language][el.dataset.i18n];
    if (value) el.textContent = value;
  });
  const spans = document.querySelectorAll("#languageSwitch span");
  spans[0].classList.toggle("active", language === "pt");
  spans[1].classList.toggle("active", language === "en");
  document.querySelector("#languageSwitch").setAttribute("aria-label", language === "pt" ? "Switch to English" : "Mudar para português");
  document.title = language === "pt" ? "Paulo Victor | Analista de BI & Dados" : "Paulo Victor | BI & Data Analyst";
  renderProjects();
}

document.querySelector("#languageSwitch").addEventListener("click", () => {
  language = language === "pt" ? "en" : "pt";
  localStorage.setItem("portfolio-language", language);
  applyLanguage();
});
grid.addEventListener("click", event => {
  const card = event.target.closest(".project-card");
  if (card) openProject(card.dataset.project);
});
grid.addEventListener("keydown", event => {
  const card = event.target.closest(".project-card");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault(); openProject(card.dataset.project);
  }
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener("close", () => { document.body.style.overflow = ""; });
document.querySelector("#year").textContent = new Date().getFullYear();
applyLanguage();
