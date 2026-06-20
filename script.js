const translations = {
  pt: {
    brand: "IA conectada",
    navFormula: "Formula",
    navCases: "Casos",
    navCompare: "Comparativo",
    navCosts: "Custos",
    navSecurity: "Seguranca",
    heroEyebrow: "Guia visual e pratico",
    heroTitle: "A IA deixou de ser um chat: agora pode operar ferramentas, dados e fluxos completos.",
    heroLead:
      "Entenda como MCP conecta a IA ao mundo real, como Skills ensinam processos, e como combinar tudo para automatizar software, negocios e navegacao web com criterio.",
    startButton: "Comecar pelo essencial",
    costButton: "Ver calculadora",
    metricOne: "1 protocolo",
    metricOneText: "para conectar ferramentas",
    metricTwo: "Skills sob demanda",
    metricTwoText: "para aplicar metodos",
    formulaEyebrow: "A formula",
    formulaTitle: "Conector + cerebro operacional",
    formulaIntro:
      "Para automatizar bem, a IA precisa de duas coisas: acesso seguro ao que existe e instrucoes claras sobre como agir.",
    mcpTitle: "MCP: o conector universal",
    mcpText:
      "O Model Context Protocol padroniza a conexao entre assistentes de IA e fontes externas como arquivos, bancos de dados, GitHub, Slack, Figma, Notion ou navegadores.",
    mcpBullet1: "Evita criar uma integracao diferente para cada ferramenta.",
    mcpBullet2: "Permite servidores locais ou remotos com ferramentas, recursos e dados.",
    mcpBullet3: "Ajuda a IA a responder com contexto real, nao apenas memoria do chat.",
    skillsTitle: "Skills: o manual de operacoes",
    skillsText:
      "Skills sao pacotes reutilizaveis com instrucoes, contexto e recursos opcionais. Elas ensinam a IA a seguir uma metodologia especifica.",
    skillsBullet1: "Carregam sob demanda quando a tarefa e relevante.",
    skillsBullet2: "Podem incluir checklists, scripts, modelos e boas praticas.",
    skillsBullet3: "Transformam um agente geral em especialista de um fluxo.",
    powerTitle: "O superpoder esta na combinacao",
    powerText:
      "MCP entrega ferramentas e dados. Skills entregam criterio, ordem e padrao. Juntos, criam agentes capazes de executar trabalhos reais com menos improviso.",
    flowData: "Dados",
    flowAction: "Acao",
    casesEyebrow: "O que automatizar",
    casesTitle: "Casos de uso explicados por etapas",
    tabDev: "Software",
    tabBusiness: "Negocios",
    tabBrowser: "Web visual",
    devTitle: "Desenvolvimento e DevOps assistido",
    devStep1: "A IA le o repositorio, entende convencoes e detecta erros ou oportunidades.",
    devStep2: "MCP conecta terminal, arquivos, GitHub, testes e ferramentas de qualidade.",
    devStep3: "Skills aplicam regras do projeto: estilo, arquitetura, revisao e checklist de entrega.",
    devStep4: "O resultado pode ser uma correcao, refatoracao, relatorio ou prototipo verificavel.",
    businessTitle: "Processos de negocio e operacoes",
    businessStep1: "A IA recebe um objetivo: resumir reunioes, revisar contratos ou consolidar indicadores.",
    businessStep2: "MCP acessa documentos, calendario, Slack, Jira, Google Workspace ou banco de dados.",
    businessStep3: "A Skill define formato, aprovadores, regras de risco e destino de cada entrega.",
    businessStep4: "O fluxo termina com tarefas criadas, mensagens preparadas e evidencias organizadas.",
    browserTitle: "Navegacao e operacao web autonoma",
    browserStep1: "Quando nao existe API, um agente visual pode abrir o navegador e observar a tela.",
    browserStep2: "Ele identifica botoes, campos e estados, depois executa cliques e preenchimentos.",
    browserStep3: "A Skill reduz erro humano: diz onde clicar, o que validar e quando parar.",
    browserStep4: "Ideal para sistemas legados, auditorias visuais e testes de interface.",
    compareEyebrow: "Escolha certa",
    compareTitle: "Qual ferramenta usar?",
    compareIntro:
      "Pense em tres modos de trabalho: programar com voce no teclado, executar em segundo plano, ou operar interfaces pela tela.",
    codeTitle: "Claude Code",
    codeText: "Melhor para engenharia de software local, depuracao, testes e edicao guiada por terminal.",
    codeTag: "Humano no loop",
    hermesTitle: "Agente em segundo plano",
    hermesText:
      "Melhor para rotinas programadas: revisar repositorios, criar relatorios e enviar resumos enquanto voce esta ausente.",
    hermesTag: "Execucao desatendida",
    visualTitle: "Agente visual",
    visualText: "Melhor para sites ou aplicativos sem API, onde a IA precisa ver a interface, clicar e validar estados.",
    visualTag: "Controle por tela",
    decisionTitle: "Mini arvore de decisao",
    decisionQuestion: "O que voce precisa fazer agora?",
    choiceCode: "Editar codigo",
    choiceAuto: "Automatizar rotina",
    choiceVisual: "Clicar em uma web",
    decisionDefault: "Escolha uma opcao para ver a recomendacao.",
    decisionCode: "Use Claude Code quando o trabalho vive no repositorio: ler arquivos, alterar codigo, rodar testes e explicar diffs.",
    decisionAuto:
      "Use um agente em segundo plano quando a tarefa tem horario, repeticao e saidas previsiveis: relatorios, tickets, resumos e verificacoes.",
    decisionVisual:
      "Use um agente visual quando o sistema nao oferece API confiavel e a unica forma realista e observar a tela, clicar e validar o resultado.",
    costEyebrow: "Planejamento",
    costTitle: "Calculadora simples de custo de API",
    costIntro:
      "Estime o custo mensal usando precos de referencia do Claude Sonnet 4.6: US$ 3 por milhao de tokens de entrada e US$ 15 por milhao de saida. Cache hits custam 10% da entrada base.",
    inputTokens: "Tokens de entrada por execucao",
    outputTokens: "Tokens de saida por execucao",
    runsDay: "Execucoes por dia",
    cacheRate: "Percentual de entrada lida do cache",
    monthlyEstimate: "Estimativa mensal",
    costNote: "Estimativa educativa. Consulte a tabela oficial antes de orcar producao.",
    securityEyebrow: "Boas praticas",
    securityTitle: "Automacao poderosa exige controle",
    safeTitle1: "Permissoes minimas",
    safeText1: "Conecte apenas as pastas, APIs e acoes necessarias para cada fluxo.",
    safeTitle2: "Aprovacao humana",
    safeText2: "Mantenha confirmacao antes de enviar emails, publicar mensagens, apagar dados ou fazer compras.",
    safeTitle3: "Logs e rastreabilidade",
    safeText3: "Registre entradas, decisoes, ferramentas usadas e resultados para auditoria.",
    safeTitle4: "Cache e contexto bem desenhados",
    safeText4: "Coloque instrucoes e contexto estavel no inicio para reduzir custo e melhorar consistencia.",
    sourcesTitle: "Fontes usadas para atualizar o conteudo",
    sourcesIntro: "Links oficiais e tecnicos para continuar estudando:"
  },
  es: {
    brand: "IA conectada",
    navFormula: "Formula",
    navCases: "Casos",
    navCompare: "Comparativo",
    navCosts: "Costos",
    navSecurity: "Seguridad",
    heroEyebrow: "Guia visual y practica",
    heroTitle: "La IA dejo de ser un chat: ahora puede operar herramientas, datos y flujos completos.",
    heroLead:
      "Entiende como MCP conecta la IA con el mundo real, como las Skills ensenan procesos, y como combinar todo para automatizar software, negocios y navegacion web con criterio.",
    startButton: "Empezar por lo esencial",
    costButton: "Ver calculadora",
    metricOne: "1 protocolo",
    metricOneText: "para conectar herramientas",
    metricTwo: "Skills bajo demanda",
    metricTwoText: "para aplicar metodos",
    formulaEyebrow: "La formula",
    formulaTitle: "Conector + cerebro operacional",
    formulaIntro:
      "Para automatizar bien, la IA necesita dos cosas: acceso seguro a lo que existe e instrucciones claras sobre como actuar.",
    mcpTitle: "MCP: el conector universal",
    mcpText:
      "Model Context Protocol estandariza la conexion entre asistentes de IA y fuentes externas como archivos, bases de datos, GitHub, Slack, Figma, Notion o navegadores.",
    mcpBullet1: "Evita crear una integracion distinta para cada herramienta.",
    mcpBullet2: "Permite servidores locales o remotos con herramientas, recursos y datos.",
    mcpBullet3: "Ayuda a la IA a responder con contexto real, no solo memoria del chat.",
    skillsTitle: "Skills: el manual de operaciones",
    skillsText:
      "Las Skills son paquetes reutilizables con instrucciones, contexto y recursos opcionales. Ensenan a la IA a seguir una metodologia especifica.",
    skillsBullet1: "Se cargan bajo demanda cuando la tarea es relevante.",
    skillsBullet2: "Pueden incluir checklists, scripts, plantillas y buenas practicas.",
    skillsBullet3: "Transforman un agente general en especialista de un flujo.",
    powerTitle: "El superpoder esta en la combinacion",
    powerText:
      "MCP entrega herramientas y datos. Skills entregan criterio, orden y estandar. Juntos, crean agentes capaces de ejecutar trabajos reales con menos improvisacion.",
    flowData: "Datos",
    flowAction: "Accion",
    casesEyebrow: "Que automatizar",
    casesTitle: "Casos de uso explicados por etapas",
    tabDev: "Software",
    tabBusiness: "Negocios",
    tabBrowser: "Web visual",
    devTitle: "Desarrollo y DevOps asistido",
    devStep1: "La IA lee el repositorio, entiende convenciones y detecta errores u oportunidades.",
    devStep2: "MCP conecta terminal, archivos, GitHub, pruebas y herramientas de calidad.",
    devStep3: "Las Skills aplican reglas del proyecto: estilo, arquitectura, revision y checklist de entrega.",
    devStep4: "El resultado puede ser una correccion, refactorizacion, reporte o prototipo verificable.",
    businessTitle: "Procesos de negocio y operaciones",
    businessStep1: "La IA recibe un objetivo: resumir reuniones, revisar contratos o consolidar indicadores.",
    businessStep2: "MCP accede a documentos, calendario, Slack, Jira, Google Workspace o bases de datos.",
    businessStep3: "La Skill define formato, aprobadores, reglas de riesgo y destino de cada entrega.",
    businessStep4: "El flujo termina con tareas creadas, mensajes preparados y evidencias organizadas.",
    browserTitle: "Navegacion y operacion web autonoma",
    browserStep1: "Cuando no existe API, un agente visual puede abrir el navegador y observar la pantalla.",
    browserStep2: "Identifica botones, campos y estados, luego ejecuta clics y rellenos.",
    browserStep3: "La Skill reduce el error humano: dice donde hacer clic, que validar y cuando parar.",
    browserStep4: "Ideal para sistemas legados, auditorias visuales y pruebas de interfaz.",
    compareEyebrow: "Eleccion correcta",
    compareTitle: "Que herramienta usar?",
    compareIntro:
      "Piensa en tres modos de trabajo: programar contigo en el teclado, ejecutar en segundo plano, u operar interfaces desde la pantalla.",
    codeTitle: "Claude Code",
    codeText: "Mejor para ingenieria de software local, depuracion, pruebas y edicion guiada por terminal.",
    codeTag: "Humano en el loop",
    hermesTitle: "Agente en segundo plano",
    hermesText:
      "Mejor para rutinas programadas: revisar repositorios, crear reportes y enviar resumenes mientras estas ausente.",
    hermesTag: "Ejecucion desatendida",
    visualTitle: "Agente visual",
    visualText: "Mejor para sitios o aplicaciones sin API, donde la IA necesita ver la interfaz, hacer clic y validar estados.",
    visualTag: "Control por pantalla",
    decisionTitle: "Mini arbol de decision",
    decisionQuestion: "Que necesitas hacer ahora?",
    choiceCode: "Editar codigo",
    choiceAuto: "Automatizar rutina",
    choiceVisual: "Hacer clic en una web",
    decisionDefault: "Elige una opcion para ver la recomendacion.",
    decisionCode: "Usa Claude Code cuando el trabajo vive en el repositorio: leer archivos, cambiar codigo, correr pruebas y explicar diffs.",
    decisionAuto:
      "Usa un agente en segundo plano cuando la tarea tiene horario, repeticion y salidas previsibles: reportes, tickets, resumenes y verificaciones.",
    decisionVisual:
      "Usa un agente visual cuando el sistema no ofrece una API confiable y la forma realista es observar la pantalla, hacer clic y validar el resultado.",
    costEyebrow: "Planificacion",
    costTitle: "Calculadora simple de costo de API",
    costIntro:
      "Estima el costo mensual usando precios de referencia de Claude Sonnet 4.6: US$ 3 por millon de tokens de entrada y US$ 15 por millon de salida. Los cache hits cuestan 10% de la entrada base.",
    inputTokens: "Tokens de entrada por ejecucion",
    outputTokens: "Tokens de salida por ejecucion",
    runsDay: "Ejecuciones por dia",
    cacheRate: "Porcentaje de entrada leida desde cache",
    monthlyEstimate: "Estimacion mensual",
    costNote: "Estimacion educativa. Consulta la tabla oficial antes de presupuestar produccion.",
    securityEyebrow: "Buenas practicas",
    securityTitle: "La automatizacion poderosa exige control",
    safeTitle1: "Permisos minimos",
    safeText1: "Conecta solo las carpetas, APIs y acciones necesarias para cada flujo.",
    safeTitle2: "Aprobacion humana",
    safeText2: "Mantiene confirmacion antes de enviar emails, publicar mensajes, borrar datos o hacer compras.",
    safeTitle3: "Logs y trazabilidad",
    safeText3: "Registra entradas, decisiones, herramientas usadas y resultados para auditoria.",
    safeTitle4: "Cache y contexto bien disenados",
    safeText4: "Coloca instrucciones y contexto estable al inicio para reducir costo y mejorar consistencia.",
    sourcesTitle: "Fuentes usadas para actualizar el contenido",
    sourcesIntro: "Links oficiales y tecnicos para seguir estudiando:"
  }
};

let currentLang = "pt";

const formatNumber = (value) => Number(value).toLocaleString(currentLang === "pt" ? "pt-BR" : "es-PY");

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "es-PY";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[lang][key]) node.textContent = translations[lang][key];
  });
  document.querySelectorAll(".lang-btn").forEach((button) => {
    const isActive = button.dataset.lang === lang;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  const result = document.getElementById("decision-result");
  result.textContent = translations[lang].decisionDefault;
  updateCalculator();
}

document.querySelectorAll(".lang-btn").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.tab;
    document.querySelectorAll(".tab").forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.panel === target);
    });
  });
});

document.querySelectorAll(".choice").forEach((button) => {
  button.addEventListener("click", () => {
    const key = {
      code: "decisionCode",
      auto: "decisionAuto",
      visual: "decisionVisual"
    }[button.dataset.choice];
    document.getElementById("decision-result").textContent = translations[currentLang][key];
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((node) => revealObserver.observe(node));

document.querySelectorAll(".magnetic").forEach((element) => {
  element.addEventListener("mousemove", (event) => {
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
  });
  element.addEventListener("mouseleave", () => {
    element.style.transform = "";
  });
});

const calculatorIds = ["input-tokens", "output-tokens", "runs-day", "cache-rate"];
calculatorIds.forEach((id) => document.getElementById(id).addEventListener("input", updateCalculator));

function updateCalculator() {
  const inputTokens = Number(document.getElementById("input-tokens").value);
  const outputTokens = Number(document.getElementById("output-tokens").value);
  const runsDay = Number(document.getElementById("runs-day").value);
  const cacheRate = Number(document.getElementById("cache-rate").value) / 100;
  const uncachedInput = inputTokens * (1 - cacheRate);
  const cachedInput = inputTokens * cacheRate;
  const inputCost = (uncachedInput / 1_000_000) * 3 + (cachedInput / 1_000_000) * 0.3;
  const outputCost = (outputTokens / 1_000_000) * 15;
  const monthly = (inputCost + outputCost) * runsDay * 30;

  document.getElementById("input-value").textContent = formatNumber(inputTokens);
  document.getElementById("output-value").textContent = formatNumber(outputTokens);
  document.getElementById("runs-value").textContent = formatNumber(runsDay);
  document.getElementById("cache-value").textContent = `${Math.round(cacheRate * 100)}%`;
  document.getElementById("monthly-cost").textContent = `US$ ${monthly.toLocaleString("en-US", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  })}`;
}

const canvas = document.getElementById("network-bg");
const ctx = canvas.getContext("2d");
const particles = [];
let width = 0;
let height = 0;
let animationFrame;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  seedParticles();
}

function seedParticles() {
  particles.length = 0;
  const count = Math.min(74, Math.max(36, Math.floor(width / 18)));
  for (let i = 0; i < count; i += 1) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      r: Math.random() * 1.8 + 1.1
    });
  }
}

function drawNetwork() {
  ctx.clearRect(0, 0, width, height);
  particles.forEach((particle, index) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    if (particle.x < -20) particle.x = width + 20;
    if (particle.x > width + 20) particle.x = -20;
    if (particle.y < -20) particle.y = height + 20;
    if (particle.y > height + 20) particle.y = -20;

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    ctx.fillStyle = index % 3 === 0 ? "rgba(21,154,112,.35)" : "rgba(37,99,235,.28)";
    ctx.fill();

    for (let j = index + 1; j < particles.length; j += 1) {
      const other = particles[j];
      const dx = particle.x - other.x;
      const dy = particle.y - other.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 120) {
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(other.x, other.y);
        ctx.strokeStyle = `rgba(16,32,29,${0.08 * (1 - distance / 120)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  });
  animationFrame = requestAnimationFrame(drawNetwork);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawNetwork();
updateCalculator();

window.addEventListener("beforeunload", () => cancelAnimationFrame(animationFrame));
