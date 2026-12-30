const WHATSAPP = "5584991421656";

const MENSAGENS = {
  oi: "Olá! Vim pelo site da Synex Sistemas e gostaria de conversar com um especialista sobre um app de gestão para o meu negócio.",
  diagnostico: "Olá! Vim pelo site da Synex Sistemas e gostaria de solicitar o diagnóstico gratuito do meu negócio.",
  contato: "Olá! Vim pelo site da Synex Sistemas e quero saber como ter um app de gestão sob medida para o meu negócio.",
  duvida: "Olá! Vim pelo site da Synex Sistemas e tenho uma dúvida:",
  presencial: "Olá! Sou da região de Natal/Parnamirim e gostaria de agendar uma reunião presencial para conhecer as soluções da Synex para a minha empresa.",
  parcelar: "Olá! Vi no site da Synex Sistemas que dá para parcelar em até 12x e quero saber mais sobre o meu projeto.",
  "app-dm": "Olá! Vi o app de agenda e caixa para estética automotiva no site da Synex Sistemas e quero um app assim no meu negócio.",
  "app-mvleds": "Olá! Vi o app de estoque e vendas para loja no site da Synex Sistemas e quero um app assim no meu negócio.",
  "app-loja": "Olá! Vi o app para loja e estoque no site da Synex Sistemas e quero um app assim no meu negócio.",
  "app-lava": "Olá! Vi o app para lava-rápido e estética no site da Synex Sistemas e quero um app assim no meu negócio.",
  "app-cobranca": "Olá! Vi o app de cobrança e financeiro no site da Synex Sistemas e quero um app assim no meu negócio.",
  vitrine: "Olá! Vi a demonstração de atendimento automático no site da Synex Sistemas e quero uma automação assim no meu negócio.",
};

const linkWhatsApp = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

const abrirFora = (a) => {
  a.target = "_blank";
  a.rel = "noopener";
};

document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = linkWhatsApp(MENSAGENS[a.dataset.wa] || MENSAGENS.oi);
  abrirFora(a);
});

const topo = document.getElementById("topo");
const onScroll = () => topo.classList.toggle("rolou", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
const alternarMenu = (abrir) => {
  menu.classList.toggle("aberto", abrir);
  burger.setAttribute("aria-expanded", String(abrir));
  burger.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
};
burger.addEventListener("click", () => alternarMenu(!menu.classList.contains("aberto")));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => alternarMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("aberto")) {
    alternarMenu(false);
    burger.focus();
  }
});

document.getElementById("ano").textContent = new Date().getFullYear();

const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cena = document.querySelector(".cena");

if (cena && !reduzMovimento) {
  const el = {
    frase1: cena.querySelector('[data-frase="1"]'),
    frase2: cena.querySelector('[data-frase="2"]'),
    final: cena.querySelector('[data-frase="3"]'),
    mac: document.getElementById("mac"),
    fechado: cena.querySelector(".mac__foto--fechado"),
    aberto: cena.querySelector(".mac__foto--aberto"),
    tela: cena.querySelector(".mac__tela"),
    site: cena.querySelector(".mac__site"),
    siteImg: cena.querySelector(".mac__site img"),
    legenda: cena.querySelector(".cena__legenda"),
    textos: cena.querySelector(".cena__textos"),
    rolar: cena.querySelector(".cena__rolar"),
  };

  const limitar = (v) => Math.min(Math.max(v, 0), 1);
  const suave = (v) => v * v * (3 - 2 * v);
  const trecho = (p, a, b) => suave(limitar((p - a) / (b - a)));

  let inicio = 0;
  let percurso = 1;
  let alvo = 0;
  let atual = 0;
  let ultimoQuadro = 0;
  let rodando = false;
  let escalaFim = 0.64;
  let descer = 0;
  const visiveis = new Map();

  function medir() {
    inicio = cena.getBoundingClientRect().top + window.scrollY;
    percurso = Math.max(cena.offsetHeight - window.innerHeight, 1);
    const altMac = el.mac.offsetHeight;
    const base = el.mac.offsetTop + altMac;
    const limiteTexto = el.textos.offsetTop + el.final.offsetHeight + 28;
    const limiteBase = el.legenda.offsetTop - 12;
    const tampa = 0.84;
    escalaFim = 0.64;
    descer = Math.max(0, Math.min(limiteTexto - (base - altMac * escalaFim * tampa), limiteBase - base));
    const espaco = base + descer - limiteTexto;
    if (espaco < altMac * escalaFim * tampa) escalaFim = Math.max(espaco / (altMac * tampa), 0.3);
  }

  const lerAlvo = () => limitar((window.scrollY - inicio) / percurso);

  function mostrar(alvoEl, valor, deslocamento) {
    alvoEl.style.opacity = valor.toFixed(3);
    alvoEl.style.transform = `translate3d(0, ${deslocamento.toFixed(1)}px, 0)`;
    const vis = valor > 0.01;
    if (visiveis.get(alvoEl) !== vis) {
      visiveis.set(alvoEl, vis);
      alvoEl.style.visibility = vis ? "visible" : "hidden";
    }
  }

  function desenhar(p) {
    const sai1 = trecho(p, 0.12, 0.22);
    const abre = trecho(p, 0.12, 0.3);
    const entra2 = trecho(p, 0.26, 0.36);
    const sai2 = trecho(p, 0.54, 0.62);
    const entra3 = trecho(p, 0.6, 0.72);
    const recua = trecho(p, 0.58, 0.74);

    mostrar(el.frase1, 1 - sai1, -40 * sai1);
    mostrar(el.frase2, entra2 * (1 - sai2), 30 * (1 - entra2) - 40 * sai2);
    mostrar(el.final, entra3, 30 * (1 - entra3));

    const escala = (0.94 + 0.06 * abre) * (1 - (1 - escalaFim) * recua);
    el.mac.style.transform = `translate3d(-50%, ${(descer * recua).toFixed(1)}px, 0) scale(${escala.toFixed(4)})`;
    el.fechado.style.opacity = abre < 1 ? 1 : 0;
    el.aberto.style.opacity = abre.toFixed(3);
    el.tela.style.opacity = trecho(p, 0.26, 0.4).toFixed(3);
    el.site.style.opacity = trecho(p, 0.46, 0.56).toFixed(3);
    el.siteImg.style.transform = `translate3d(0, ${(-77.78 * trecho(p, 0.56, 0.96)).toFixed(3)}%, 0)`;
    el.legenda.style.opacity = trecho(p, 0.64, 0.74).toFixed(3);
    el.rolar.style.opacity = (1 - trecho(p, 0, 0.05)).toFixed(3);
    topo.classList.toggle("sobre-cena", window.scrollY < inicio + percurso);
  }

  function quadroAbertura(agora) {
    const dt = Math.min((agora - (ultimoQuadro || agora)) / 1000, 0.05);
    ultimoQuadro = agora;
    atual += (alvo - atual) * (1 - Math.exp(-dt / 0.11));
    if (Math.abs(alvo - atual) < 0.0004) atual = alvo;
    desenhar(atual);
    if (atual !== alvo) {
      requestAnimationFrame(quadroAbertura);
    } else {
      rodando = false;
      ultimoQuadro = 0;
    }
  }

  function aoRolar() {
    alvo = lerAlvo();
    if (rodando) return;
    rodando = true;
    requestAnimationFrame(quadroAbertura);
  }

  window.addEventListener("scroll", aoRolar, { passive: true });
  window.addEventListener("resize", () => {
    medir();
    aoRolar();
  });
  window.addEventListener("load", () => {
    medir();
    aoRolar();
    [el.aberto, el.siteImg, cena.querySelector(".mac__fundo")].forEach((img) => img.decode?.().catch(() => {}));
  });

  document.fonts?.ready.then(() => {
    medir();
    aoRolar();
  });
  medir();
  atual = alvo = lerAlvo();
  desenhar(atual);
}

const blocos = document.querySelectorAll(
  ".secao__cab, .barra, .spec, .card, .vitrine__palco, .vitrine__cta, .etapa, .pilar, .presencial__cta, .motivos__cab, .faq, .final__in"
);
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("vis");
      observador.unobserve(e.target);
    });
  },
  { threshold: 0.15 }
);
blocos.forEach((b, i) => {
  b.classList.add("rev");
  b.style.transitionDelay = `${(i % 4) * 80}ms`;
  observador.observe(b);
});

const comparar = document.getElementById("comparar");
const obsComparar = new IntersectionObserver(
  (entradas) => {
    if (!entradas[0].isIntersecting) return;
    comparar.querySelectorAll(".barra__trilho i").forEach((b) => (b.style.width = b.dataset.alvo + "%"));
    obsComparar.disconnect();
  },
  { threshold: 0.4 }
);
obsComparar.observe(comparar);

const trilha = document.getElementById("trilha");
const obsTrilha = new IntersectionObserver(
  (entradas) => {
    if (!entradas[0].isIntersecting) return;
    trilha.classList.add("ativa");
    obsTrilha.disconnect();
  },
  { threshold: 0.35 }
);
obsTrilha.observe(trilha);

const ICONES = {
  chave: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7V21h3.3l.9-.9V18h2.1l.9-.9V15h2.1l1.4-1.4a4 4 0 0 0 5.1-5.4l-2.6 2.6-2-2z"/>',
  caixa: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
  agenda: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  moeda: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.4-1-1.400-1.500-2.500-1.500-1.400 0-2.500.8-2.500 2s1 1.700 2.500 2 2.500.8 2.500 2-1.100 2-2.500 2c-1.100 0-2.100-.5-2.500-1.500M12 6.500V8M12 16v1.500"/>',
};
const icone = (nome) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[nome]}</svg>`;

const CENARIOS = [
  {
    nicho: "Oficina",
    loja: "Oficina Mecânica",
    icone: "chave",
    cliente: "Oi! Minha moto já está pronta?",
    resposta: "Olá! A ordem de serviço <b>#0421</b> foi concluída. Pode retirar hoje até as 18h. Segue o resumo:",
    acao: "Ver ordem de serviço",
  },
  {
    nicho: "Loja de Importados",
    loja: "Loja de Importados",
    icone: "caixa",
    cliente: "Tem fone Bluetooth aí?",
    resposta: "Temos <b>4 unidades</b> em estoque, a <b>R$ 89,90</b>. Já separei uma para você retirar na loja.",
    acao: "Confirmar reserva",
  },
  {
    nicho: "Estética Automotiva",
    loja: "Estética Automotiva",
    icone: "agenda",
    cliente: "Quero lavar o carro na sexta à tarde.",
    resposta: "Sexta às <b>15:00</b> está livre. Agendamento confirmado, e enviamos um lembrete 2h antes.",
  },
  {
    nicho: "Cobrança",
    loja: "Garagem Central",
    icone: "moeda",
    cliente: "Quanto eu devo este mês?",
    resposta: "Você tem 1 cobrança de <b>R$ 780,00</b> com vencimento em 20/12. Chave Pix para pagar:",
    acao: "Copiar chave Pix",
  },
];

const ROTEIRO = [
  [500, "enviar"],
  [1300, "lido"],
  [1600, "digitar"],
  [3100, "responder"],
  [7000, "sair"],
];
const DURACAO = 7500;

const vitrine = {
  celular: document.getElementById("vitrineCelular"),
  chat: document.getElementById("waChat"),
  nome: document.getElementById("waNome"),
  status: document.getElementById("waStatus"),
  avatar: document.getElementById("waAvatar"),
  ilha: document.querySelector("#vitrineCelular .celular__ilha"),
  cta: document.querySelector('[data-wa="vitrine"]'),
  atual: 0,
  tempo: 0,
  passo: 0,
  pausado: false,
  visivel: false,
  ultimo: 0,
};


const horaAgora = () => new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

function rolarChat() {
  vitrine.chat.scrollTo({ top: vitrine.chat.scrollHeight, behavior: reduzMovimento ? "auto" : "smooth" });
}

function balao(html, lado) {
  const b = document.createElement("div");
  b.className = `balao balao--${lado}`;
  b.innerHTML = `${html}<span class="balao__hora">${horaAgora()}${lado === "eu" ? '<i class="checks"></i>' : ""}</span>`;
  vitrine.chat.appendChild(b);
  rolarChat();
  return b;
}

const ACOES = {
  enviar() {
    balao(CENARIOS[vitrine.atual].cliente, "eu");
    vitrine.ilha.classList.add("ativa");
  },
  lido() {
    vitrine.chat.querySelector(".balao--eu:last-of-type .checks")?.classList.add("lido");
  },
  digitar() {
    vitrine.status.textContent = "digitando…";
    vitrine.status.classList.add("digitando");
    const bolha = document.createElement("div");
    bolha.className = "digitando-bolha";
    bolha.innerHTML = "<i></i><i></i><i></i>";
    vitrine.chat.appendChild(bolha);
    rolarChat();
  },
  responder() {
    const c = CENARIOS[vitrine.atual];
    vitrine.chat.querySelector(".digitando-bolha")?.remove();
    vitrine.status.textContent = "online";
    vitrine.status.classList.remove("digitando");
    balao(c.acao ? `${c.resposta}<span class="balao__acao">${c.acao}</span>` : c.resposta, "ele");
  },
  sair() {
    vitrine.celular.classList.add("troca");
    vitrine.ilha.classList.remove("ativa");
  },
};

function carregarCenario(i) {
  const c = CENARIOS[i];
  vitrine.atual = i;
  vitrine.tempo = 0;
  vitrine.passo = 0;
  vitrine.chat.innerHTML = '<p class="wa__dia">HOJE</p>';
  vitrine.nome.textContent = c.loja;
  vitrine.avatar.innerHTML = icone(c.icone);
  vitrine.status.textContent = "online";
  vitrine.status.classList.remove("digitando");
  vitrine.celular.classList.remove("troca");
  vitrine.cta.href = linkWhatsApp(
    `Olá! Vi no site da Synex Sistemas a demonstração de atendimento automático (${c.nicho}) e quero uma automação assim no meu negócio.`
  );
}

function quadro(agora) {
  const dt = Math.min(agora - (vitrine.ultimo || agora), 100);
  vitrine.ultimo = agora;
  if (!vitrine.pausado && vitrine.visivel) {
    vitrine.tempo += dt;
    while (vitrine.passo < ROTEIRO.length && vitrine.tempo >= ROTEIRO[vitrine.passo][0]) {
      ACOES[ROTEIRO[vitrine.passo][1]]();
      vitrine.passo++;
    }
    if (vitrine.tempo >= DURACAO) carregarCenario((vitrine.atual + 1) % CENARIOS.length);
  }
  vitrine.rodando = vitrine.visivel;
  if (vitrine.rodando) requestAnimationFrame(quadro);
}

carregarCenario(0);

if (reduzMovimento) {
  ACOES.enviar();
  ACOES.lido();
  ACOES.responder();
} else {
  new IntersectionObserver(
    (entradas) => {
      vitrine.visivel = entradas[0].isIntersecting;
      if (vitrine.visivel && !vitrine.rodando) {
        vitrine.rodando = true;
        vitrine.ultimo = 0;
        requestAnimationFrame(quadro);
      }
    },
    { threshold: 0.3 }
  ).observe(vitrine.celular);
}

const trilho = document.getElementById("motivosTrilho");
const setas = document.querySelectorAll(".motivos__seta");
const atualizarSetas = () => {
  setas[0].disabled = trilho.scrollLeft < 8;
  setas[1].disabled = trilho.scrollLeft + trilho.clientWidth > trilho.scrollWidth - 8;
};
setas.forEach((b) =>
  b.addEventListener("click", () => {
    const passo = trilho.querySelector(".motivo").offsetWidth + 20;
    trilho.scrollBy({ left: passo * Number(b.dataset.dir), behavior: reduzMovimento ? "auto" : "smooth" });
  })
);
trilho.addEventListener("scroll", atualizarSetas, { passive: true });
window.addEventListener("resize", atualizarSetas);
atualizarSetas();
