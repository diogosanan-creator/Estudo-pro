const refs = {
  loginScreen: document.getElementById("loginScreen"),
  appShell: document.getElementById("appShell"),
  loginForm: document.getElementById("loginForm"),
  loginUser: document.getElementById("loginUser"),
  loginPassword: document.getElementById("loginPassword"),
  runtimeHint: document.getElementById("runtimeHint"),
  sessionName: document.getElementById("sessionName"),
  logoutButton: document.getElementById("logoutButton"),
  moduleNav: document.getElementById("moduleNav"),
  moduleKicker: document.getElementById("moduleKicker"),
  moduleTitle: document.getElementById("moduleTitle"),
  moduleDescription: document.getElementById("moduleDescription"),
  moduleVideoCard: document.getElementById("moduleVideoCard"),
  moduleQuizCard: document.getElementById("moduleQuizCard"),
  moduleVideo: document.getElementById("moduleVideo"),
  moduleAudio: document.getElementById("moduleAudio"),
  moduleYoutube: document.getElementById("moduleYoutube"),
  moduleVideoList: document.getElementById("moduleVideoList"),
  openVideoButton: document.getElementById("openVideoButton"),
  openPdfButton: document.getElementById("openPdfButton"),
  openPdfLink: document.getElementById("openPdfLink"),
  videoHint: document.getElementById("videoHint"),
  quizForm: document.getElementById("quizForm"),
  quizSubmitButton: document.getElementById("quizSubmitButton"),
  quizResult: document.getElementById("quizResult"),
  adminPanel: document.getElementById("adminPanel"),
  adminUserForm: document.getElementById("adminUserForm"),
  newUserName: document.getElementById("newUserName"),
  newUserPassword: document.getElementById("newUserPassword"),
  adminUsersList: document.getElementById("adminUsersList"),
  adminReportBody: document.getElementById("adminReportBody"),
  adminCertificatesBody: document.getElementById("adminCertificatesBody"),
  refreshCertificatesButton: document.getElementById("refreshCertificatesButton"),
  exportCertificatesCsvButton: document.getElementById("exportCertificatesCsvButton"),
  loadVideosButton: document.getElementById("loadVideosButton"),
  videosFolderInput: document.getElementById("videosFolderInput"),
  videosLoadStatus: document.getElementById("videosLoadStatus"),
  progressPercent: document.getElementById("progressPercent"),
  progressFill: document.getElementById("progressFill"),
  progressText: document.getElementById("progressText"),
  generateCertificateButton: document.getElementById("generateCertificateButton"),
};

const STORAGE_USERS = "mdi-users-v1";
const STORAGE_SCORES = "mdi-scores-v1";
const STORAGE_PROGRESS = "mdi-progress-v1";

const DEFAULT_USERS = [
  { username: "admin", password: "admin2026", role: "admin" },
  { username: "sanan", password: "sanan2026", role: "aluno" },
];

const moduleNames = [
  "Informática Básica", "Informática Nível Médio", "Informática Avançada", "Configuração de MK",
  "Configuração de Servidor", "Criação de Site", "Criação de App", "Lógica de Programação",
  "Plano Profissional 90 Dias", "Plano 100% Personalizado", "Guia Básico do Computador",
  "Guia de Escritório", "Guia Avançado", "Guia de Redes e MK", "Guia de Servidor",
  "Guia de Criação de Sites", "Guia de Apps", "Simulado de Certificação",
  "Prova Final Prática", "Portfólio e Carreira em TI", "Cadastro de Alunos",
];

const moduleDescriptions = [
  "Fundamentos de hardware, software, Windows, internet e e-mail.",
  "Word, Excel, PowerPoint, Drive e PDF com Prática real.",
  "Rede, segurança, backup e automação básica.",
  "MikroTik com DHCP, NAT, firewall e testes de conectividade.",
  "Servidor local, serviços web e backup de dados.",
  "HTML, CSS e design de interfaces responsivas.",
  "JavaScript e construção de aplicativo funcional.",
  "Estrutura lógica: variáveis, condição, repetição e função.",
  "Planejamento semanal para evolução técnica.",
  "Ritmo personalizado com foco em meta profissional.",
  "Reforço dos fundamentos com prática guiada.",
  "Execução de rotinas de escritório com padrão profissional.",
  "conteúdo técnico com foco em produtividade Avançada.",
  "Conceitos de rede aplicados ao ambiente real.",
  "Operação de servidor e controle básico de serviços.",
  "Projeto de site com estrutura e usabilidade.",
  "Projeto de app com fluxo de cadastro e validação.",
  "Avaliação teórica para medir desempenho.",
  "Avaliação prática com checklist de execução.",
  "Fechamento da trilha com carreira e apresentação de portfólio.",
  "Somente admin: criar e gerenciar login dos alunos.",
];

const modulePdfs = [
  "01-informatica-basica.pdf", "02-informatica-nivel-medio.pdf", "03-informatica-avancada.pdf",
  "04-configuracao-de-mk.pdf", "05-configuracao-de-servidor.pdf", "14-guia-de-criacao-de-sites.pdf",
  "15-guia-de-apps.pdf", "16-logica-de-programacao.pdf", "07-plano-profissional-90-dias.pdf",
  "08-plano-personalizado.pdf", "09-guia-basico-do-computador.pdf", "10-guia-de-escritorio.pdf",
  "11-guia-avancado.pdf", "12-guia-de-redes-mk.pdf", "13-guia-de-servidor.pdf",
  "14-guia-de-criacao-de-sites.pdf", "15-guia-de-apps.pdf", "17-simulado-certificacao-com-gabarito.pdf",
  "18-prova-final-pratica-checklist.pdf", "20-portfolio-e-carreira-ti.pdf", null,
];

const youtubeSearchPt = [
  "informatica basica completo portugues",
  "informatica intermediaria excel word powerpoint portugues",
  "informatica avancada redes seguranca portugues",
  "mikrotik basico configuracao portugues",
  "servidor linux basico xampp portugues",
  "html css do zero portugues",
  "javascript react app do zero portugues",
  "logica de programacao if else funcoes portugues",
  "plano de estudos tecnologia 90 dias portugues",
  "trilha de estudos ti personalizada portugues",
  "windows basico para iniciantes portugues",
  "excel e word para escritorio portugues",
  "excel avancado procv portugues",
  "redes ip dns gateway portugues",
  "servidor local apache mysql portugues",
  "criacao de sites projeto real portugues",
  "criacao de apps cadastro lista portugues",
  "simulado informatica portugues",
  "prova pratica informatica portugues",
  "portfolio tecnologia carreira ti portugues",
];

const modules = moduleNames.map((title, idx) => ({
  id: idx + 1,
  title,
  description: moduleDescriptions[idx],
  pdf: modulePdfs[idx] ? `./pdf/${modulePdfs[idx]}` : null,
  defaultLocalVideo: idx < 20 ? `./videos/${String(idx + 1).padStart(2, "0")}.mp4` : null,
  supportUrl: idx < 20 ? `https://www.youtube.com/results?search_query=${encodeURIComponent(youtubeSearchPt[idx])}` : null,
  defaultEmbed: idx < 20
    ? `https://www.youtube-nocookie.com/embed/videoseries?listType=search&list=${encodeURIComponent(youtubeSearchPt[idx])}&rel=0&modestbranding=1&playsinline=1`
    : null,
  quiz: idx < 20 ? Array.from({ length: 15 }, (_, q) => ({
    question: `Pergunta ${q + 1} do módulo ${idx + 1}: qual conceito técnico foi mostrado no vídeo?`,
    options: ["Conceito principal do módulo", "Assunto sem relação", "Erro comum sem contexto"],
    answer: 0,
  })) : [],
}));

const state = {
  activeModuleId: 1,
  activeSourceIndex: 0,
  activeSources: [],
};

let session = null;
let usersCache = [...DEFAULT_USERS];
let customVideoUrls = {};
let certificatesCache = [];

function isHttpMode() {
  return window.location.protocol.startsWith("http");
}

function applyRuntimeHint() {
  if (!refs.runtimeHint) return;
  if (isHttpMode()) {
    refs.runtimeHint.classList.add("hidden");
    refs.runtimeHint.textContent = "";
    return;
  }
  refs.runtimeHint.classList.remove("hidden");
  refs.runtimeHint.textContent = "Você abriu via arquivo local (file://). Para os vídeos por módulo funcionarem, abra por http://localhost:3035 usando ABRIR-NO-NAVEGADOR-LOCALHOST.bat.";
}

function fallbackLoadUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_USERS);
    if (!raw) return [...DEFAULT_USERS];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_USERS];
  } catch {
    return [...DEFAULT_USERS];
  }
}

function fallbackSaveUsers(users) {
  localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
}

async function apiGetUsers() {
  const res = await fetch("/api/users");
  if (!res.ok) throw new Error("Falha ao listar usuários");
  const data = await res.json();
  return data.users || [];
}

async function apiLogin(username, password) {
  const res = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.user || null;
}

async function apiCreateUser(username, password) {
  const res = await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, role: "aluno" }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Erro ao cadastrar" }));
    throw new Error(err.message || "Erro ao cadastrar");
  }
}

async function apiGetModuleMedia(moduleId) {
  const res = await fetch(`/api/module-media?module=${moduleId}`, { cache: "no-store" });
  if (!res.ok) return [];
  const data = await res.json();
  return Array.isArray(data.media) ? data.media : [];
}

async function apiCreateCertificate(payload) {
  const res = await fetch("/api/certificates", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Falha ao registrar certificado");
  const data = await res.json();
  return data.certificate || payload;
}

async function apiGetCertificates() {
  const res = await fetch("/api/certificates", { cache: "no-store" });
  if (!res.ok) return [];
  const data = await res.json();
  return Array.isArray(data.certificates) ? data.certificates : [];
}

function loadScores() {
  try {
    const raw = localStorage.getItem(STORAGE_SCORES);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveScores(scores) {
  localStorage.setItem(STORAGE_SCORES, JSON.stringify(scores));
}

function addScore(username, correct, total) {
  const scores = loadScores();
  const current = scores[username] || { correct: 0, total: 0 };
  current.correct += correct;
  current.total += total;
  scores[username] = current;
  saveScores(scores);
}

function loadProgressMap() {
  try {
    const raw = localStorage.getItem(STORAGE_PROGRESS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveProgressMap(map) {
  localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(map));
}

function getUserProgress() {
  const username = session?.username;
  if (!username) return { completedModules: [], moduleResults: {} };
  const map = loadProgressMap();
  const current = map[username] || { completedModules: [], moduleResults: {} };
  if (!Array.isArray(current.completedModules)) current.completedModules = [];
  if (!current.moduleResults || typeof current.moduleResults !== "object") current.moduleResults = {};
  return current;
}

function saveUserProgress(progress) {
  const username = session?.username;
  if (!username) return;
  const map = loadProgressMap();
  map[username] = progress;
  saveProgressMap(map);
}

function markModuleCompleted(moduleId, percent, score, total) {
  const progress = getUserProgress();
  if (!progress.completedModules.includes(moduleId)) progress.completedModules.push(moduleId);

  const current = progress.moduleResults[moduleId] || { attempts: 0, bestPercent: 0 };
  const bestPercent = Math.max(Number(current.bestPercent || 0), percent);
  progress.moduleResults[moduleId] = {
    attempts: Number(current.attempts || 0) + 1,
    bestPercent,
    lastPercent: percent,
    lastScore: score,
    lastTotal: total,
  };

  saveUserProgress(progress);
}

function registerModuleAttempt(moduleId, percent, score, total) {
  const progress = getUserProgress();
  const current = progress.moduleResults[moduleId] || { attempts: 0, bestPercent: 0 };
  const bestPercent = Math.max(Number(current.bestPercent || 0), percent);
  progress.moduleResults[moduleId] = {
    attempts: Number(current.attempts || 0) + 1,
    bestPercent,
    lastPercent: percent,
    lastScore: score,
    lastTotal: total,
  };
  saveUserProgress(progress);
}

function isModuleDone(moduleId) {
  if (moduleId < 1 || moduleId > 20) return false;
  return getUserProgress().completedModules.includes(moduleId);
}

function updateProgressPanel() {
  const completed = getUserProgress().completedModules.filter((id) => id >= 1 && id <= 20).length;
  const total = 20;
  const percent = Math.round((completed / total) * 100);
  refs.progressPercent.textContent = `${percent}%`;
  refs.progressFill.style.width = `${percent}%`;
  refs.progressText.textContent = `${completed} de ${total} módulos concluídos.`;
  refs.generateCertificateButton.disabled = completed < total;
}

function escapePdfText(value) {
  return String(value || "")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function buildSimpleCertificatePdf({ studentName, issueDate, percent }) {
  const lines = [
    "BT",
    "/F1 26 Tf",
    "80 760 Td",
    `(CERTIFICADO PROFISSIONAL) Tj`,
    "0 -42 Td",
    "/F1 18 Tf",
    `(Mundo da Informatica - INFO75) Tj`,
    "0 -60 Td",
    "/F1 14 Tf",
    `(Certificamos que ${escapePdfText(studentName)} concluiu 100% da trilha.) Tj`,
    "0 -26 Td",
    `(Desempenho geral: ${escapePdfText(percent)}% de conclusao.) Tj`,
    "0 -26 Td",
    `(Data de emissao: ${escapePdfText(issueDate)}) Tj`,
    "0 -40 Td",
    "/F1 12 Tf",
    `(Valido para comprovacao de formacao interna INFO75.) Tj`,
    "ET",
  ].join("\n");

  const content = `${lines}\n`;
  const objects = [];
  const header = "%PDF-1.4\n";
  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
  objects.push("3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n");
  objects.push("4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n");
  objects.push(`5 0 obj\n<< /Length ${content.length} >>\nstream\n${content}endstream\nendobj\n`);

  let body = "";
  const offsets = [0];
  let cursor = header.length;
  for (const obj of objects) {
    offsets.push(cursor);
    body += obj;
    cursor += obj.length;
  }

  const xrefStart = header.length + body.length;
  let xref = `xref\n0 ${objects.length + 1}\n`;
  xref += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i += 1) {
    xref += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  const pdf = header + body + xref + trailer;
  return new Uint8Array([...pdf].map((ch) => ch.charCodeAt(0)));
}

async function downloadCertificatePdf() {
  const progress = getUserProgress();
  const done = progress.completedModules.filter((id) => id >= 1 && id <= 20).length;
  if (done < 20) {
    alert("Conclua os 20 módulos para gerar o certificado.");
    return;
  }
  const all = Object.values(progress.moduleResults || {});
  const avg = all.length
    ? (all.reduce((acc, item) => acc + Number(item.bestPercent || 0), 0) / all.length).toFixed(1)
    : "100.0";
  const date = new Date().toLocaleDateString("pt-BR");
  const student = session?.username || "Aluno";
  const base = `${window.location.protocol}//${window.location.host}`;
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  const code = `INFO75-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}-${random}`;
  const validateUrl = `${base}/validar-certificado.html?code=${encodeURIComponent(code)}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(validateUrl)}`;

  try {
    await apiCreateCertificate({
      code,
      studentName: student,
      average: avg,
      issueDate: date,
      issuedAt: new Date().toISOString(),
    });
    if (state.activeModuleId === 21) {
      await refreshCertificates();
    }
  } catch {}

  const certWindow = window.open("", "_blank", "noopener,noreferrer,width=1120,height=780");
  if (!certWindow) {
    alert("Não foi possível abrir o certificado. Verifique se o bloqueador de pop-up está ativo.");
    return;
  }

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Certificado INFO75</title>
  <style>
    @page { size: A4 landscape; margin: 16mm; }
    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: radial-gradient(circle at 20% 0%, #1a7d5b 0%, #0b1f2b 55%, #071116 100%);
      color: #e8fff6;
    }
    .sheet {
      border: 2px solid #7cf5cb;
      border-radius: 18px;
      margin: 20px;
      padding: 26px 34px;
      min-height: calc(100vh - 80px);
      box-shadow: 0 0 0 2px rgba(124,245,203,0.2) inset;
      background: linear-gradient(145deg, rgba(8,25,21,0.88), rgba(8,19,30,0.9));
      position: relative;
      overflow: hidden;
    }
    .watermark {
      position: absolute;
      right: 22px;
      top: 22px;
      opacity: 0.14;
      width: 220px;
    }
    .top {
      display: grid;
      grid-template-columns: 100px 1fr;
      gap: 16px;
      align-items: center;
    }
    .logo {
      width: 94px;
      height: 94px;
      border-radius: 14px;
      border: 1px solid rgba(124,245,203,0.35);
      object-fit: cover;
    }
    .brand { font-size: 15px; color: #9cf6d7; letter-spacing: 0.18em; text-transform: uppercase; }
    h1 {
      margin: 14px 0 2px;
      font-size: 52px;
      letter-spacing: 0.06em;
      color: #7cf5cb;
    }
    .sub { margin: 0; color: #94c8f5; font-size: 18px; }
    .name {
      margin: 42px 0 10px;
      font-size: 44px;
      color: #ffffff;
      text-align: center;
      font-weight: 700;
    }
    .text {
      font-size: 22px;
      line-height: 1.45;
      color: #d8f9ee;
      text-align: center;
    }
    .row {
      display: flex;
      justify-content: space-between;
      margin-top: 46px;
      color: #bcebdc;
      font-size: 17px;
    }
    .sig {
      border-top: 1px solid rgba(124,245,203,0.55);
      width: 330px;
      text-align: center;
      padding-top: 10px;
    }
    .signature {
      font-family: "Brush Script MT", "Segoe Script", cursive;
      font-size: 34px;
      color: #9cf6d7;
      margin-top: 8px;
    }
    .verify {
      margin-top: 22px;
      display: grid;
      grid-template-columns: 190px 1fr;
      gap: 14px;
      align-items: center;
      border: 1px solid rgba(124,245,203,0.26);
      border-radius: 12px;
      padding: 12px;
      background: rgba(5, 22, 18, 0.45);
    }
    .verify img {
      width: 170px;
      height: 170px;
      border-radius: 10px;
      background: #fff;
      padding: 8px;
    }
    .verify .meta {
      color: #d8f9ee;
      font-size: 14px;
      line-height: 1.5;
      word-break: break-word;
    }
    .actions {
      margin: 16px 20px 26px;
      display: flex;
      gap: 10px;
      justify-content: center;
    }
    button {
      border: 0;
      padding: 10px 14px;
      border-radius: 10px;
      font-weight: 700;
      cursor: pointer;
      background: linear-gradient(135deg, #22c55e, #0ea5e9, #7cf5cb);
      color: #052018;
    }
    @media print {
      .actions { display: none; }
      body { background: #071116; }
      .sheet { margin: 0; min-height: auto; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <img class="watermark" src="./assets/logo-mundo-da-informatica.png" alt="">
    <div class="top">
      <img class="logo" src="./assets/logo-mundo-da-informatica.png" alt="Logo INFO75">
      <div>
        <div class="brand">INFO75 Assessoria e Assistência de Informática</div>
        <h1>CERTIFICADO</h1>
        <p class="sub">Mundo da Informática - Formação Profissional</p>
      </div>
    </div>
    <div class="name">${student}</div>
    <p class="text">
      Concluiu com sucesso a trilha completa de 20 módulos do programa de capacitação em informática,
      atingindo média geral de <strong>${avg}%</strong>.
    </p>
    <div class="row">
      <div>Data de emissão: ${date}</div>
      <div>Carga recomendada: 2h/dia - 4 dias/semana</div>
    </div>
    <div class="row">
      <div class="sig">Coordenação Pedagógica - INFO75</div>
      <div class="sig">
        Assinatura do Aluno
        <div class="signature">${student}</div>
      </div>
    </div>
    <div class="verify">
      <img src="${qrUrl}" alt="QR de validação do certificado">
      <div class="meta">
        <div><strong>Código de validação:</strong> ${code}</div>
        <div><strong>Valide em:</strong> ${validateUrl}</div>
      </div>
    </div>
  </div>
  <div class="actions">
    <button onclick="window.open('${validateUrl}','_blank')">Validar Certificado</button>
    <button onclick="window.print()">Salvar como PDF</button>
    <button onclick="window.close()">Fechar</button>
  </div>
</body>
</html>`;

  certWindow.document.open();
  certWindow.document.write(html);
  certWindow.document.close();
}

function parseYouTubeEmbed(source) {
  if (!source) return null;
  const raw = String(source).trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(raw)) {
    return `https://www.youtube.com/embed/${raw}?rel=0&modestbranding=1&playsinline=1`;
  }
  const url = raw.startsWith("www.") ? `https://${raw}` : raw;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();

    if (host.includes("youtube.com") && parsed.pathname.startsWith("/embed/")) {
      return `${parsed.origin}${parsed.pathname}${parsed.search || ""}`;
    }

    if (host === "youtu.be") {
      const id = parsed.pathname.replace(/^\/+/, "").split("/")[0];
      if (id) return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`;
      return null;
    }

    if (host.includes("youtube.com")) {
      const list = parsed.searchParams.get("list");
      const v = parsed.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}?rel=0&modestbranding=1&playsinline=1`;
      if (list) return `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(list)}&rel=0&modestbranding=1&playsinline=1`;

      const parts = parsed.pathname.split("/").filter(Boolean);
      if ((parts[0] === "shorts" || parts[0] === "live") && parts[1]) {
        return `https://www.youtube.com/embed/${parts[1]}?rel=0&modestbranding=1&playsinline=1`;
      }
    }
  } catch {}

  return null;
}

function parseDriveEmbed(source) {
  const raw = String(source || "").trim();
  if (!raw) return null;
  if (/^[A-Za-z0-9_-]{20,}$/.test(raw)) {
    return `https://drive.google.com/file/d/${raw}/preview`;
  }
  const url = raw.startsWith("www.") ? `https://${raw}` : raw;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
    if (!host.includes("drive.google.com")) return null;
    const byId = parsed.searchParams.get("id");
    if (byId) return `https://drive.google.com/file/d/${byId}/preview`;
    const parts = parsed.pathname.split("/").filter(Boolean);
    const idx = parts.indexOf("d");
    if (idx >= 0 && parts[idx + 1]) return `https://drive.google.com/file/d/${parts[idx + 1]}/preview`;
  } catch {}
  return null;
}

function isLikelyVideoFile(url) {
  return /\.(mp4|webm|ogg)(\?|$)/i.test(url || "");
}

function isLikelyAudioFile(url) {
  return /\.(mp3|m4a|wav|aac|flac|oga)(\?|$)/i.test(url || "");
}

function isHttpUrl(url) {
  return /^https?:\/\//i.test(url || "");
}

function sourcePriority(source) {
  const url = String(source?.src || "").trim();
  const label = String(source?.label || "").toLowerCase();
  if (!url) return 99;
  // "YouTube interno" (busca automática) fica por último para não bloquear mídia real do módulo.
  if (label.includes("youtube interno")) return 8;
  if (parseYouTubeEmbed(url)) return 0;
  if (isLikelyVideoFile(url)) return 1;
  if (isHttpUrl(url) && !isLikelyAudioFile(url)) return 2;
  if (isLikelyAudioFile(url)) return 3;
  return 10;
}

function getModule(id) {
  return modules.find((m) => m.id === id) || modules[0];
}

function canSeeModule(moduleId) {
  if (!session) return false;
  if (moduleId === 21) return session.role === "admin";
  return true;
}

async function refreshUsersCache() {
  if (isHttpMode()) {
    try {
      usersCache = await apiGetUsers();
      return;
    } catch {}
  }
  usersCache = fallbackLoadUsers().map(({ username, role }) => ({ username, role }));
}

function renderNav() {
  refs.moduleNav.innerHTML = modules
    .filter((m) => canSeeModule(m.id))
    .map((m) => {
      const done = isModuleDone(m.id);
      const doneMark = done ? "  [OK]" : "";
      return `<button class="nav-item ${m.id === state.activeModuleId ? "active" : ""} ${done ? "done" : ""}" type="button" data-module-id="${m.id}">${m.id}. ${m.title}${doneMark}</button>`;
    })
    .join("");
}

function renderQuiz(moduleItem) {
  refs.quizResult.textContent = "";
  if (moduleItem.id === 21) {
    refs.quizForm.innerHTML = "";
    refs.quizSubmitButton.classList.add("hidden");
    return;
  }
  refs.quizSubmitButton.classList.remove("hidden");
  refs.quizForm.innerHTML = moduleItem.quiz.map((q, i) => `
    <fieldset class="quiz-item">
      <legend>${i + 1}) ${q.question}</legend>
      ${q.options.map((opt, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${opt}</label>`).join("")}
    </fieldset>
  `).join("");
}

function buildQuizForSources(moduleItem, sources) {
  const questions = [];
  const labels = sources.length ? sources : [{ label: "Vídeo principal do módulo" }];
  labels.forEach((src, index) => {
    questions.push({
      question: `No ${src.label || `vídeo ${index + 1}`}, qual é o foco técnico principal do módulo ${moduleItem.id}?`,
      options: [
        moduleItem.description,
        "Um tema sem relação com o módulo",
        "Somente teoria sem prática",
      ],
      answer: 0,
    });
    questions.push({
      question: `Após assistir o ${src.label || `vídeo ${index + 1}`}, qual prática é obrigatória?`,
      options: [
        "Executar uma atividade prática do conteúdo",
        "Pular para outro módulo sem revisar",
        "Ignorar anotações e exemplos",
      ],
      answer: 0,
    });
    questions.push({
      question: `Qual erro deve ser evitado no ${src.label || `vídeo ${index + 1}`}?`,
      options: [
        "Aplicar sem testar e sem validar resultado",
        "Documentar o procedimento",
        "Revisar pontos fracos",
      ],
      answer: 0,
    });
  });
  while (questions.length < 15) {
    questions.push({
      question: `Questão de revisão do módulo ${moduleItem.id}: qual atitude gera aprendizagem real?`,
      options: [
        "Estudo + prática + correção de erros",
        "Só assistir vídeo sem exercício",
        "Pular etapas da trilha",
      ],
      answer: 0,
    });
  }
  return questions.slice(0, 15);
}

function renderAdminReport() {
  const scores = loadScores();
  const alunos = usersCache.filter((u) => u.role === "aluno");
  const rows = alunos.map((u) => {
    const stat = scores[u.username] || { correct: 0, total: 0 };
    const errors = Math.max(stat.total - stat.correct, 0);
    const avg = stat.total > 0 ? ((stat.correct / stat.total) * 100).toFixed(1) : "0.0";
    return `<tr><td>${u.username}</td><td>${stat.correct}</td><td>${errors}</td><td>${avg}%</td></tr>`;
  }).join("");
  refs.adminReportBody.innerHTML = rows || "<tr><td colspan='4'>Sem dados.</td></tr>";
}

function renderAdminUsers() {
  const rows = usersCache
    .filter((u) => u.role === "aluno")
    .map((u) => `<div class="quiz-item"><strong>${u.username}</strong> - aluno</div>`)
    .join("");
  refs.adminUsersList.innerHTML = rows || "<p>Nenhum aluno cadastrado.</p>";
  renderAdminReport();
}

function renderAdminCertificates() {
  if (!refs.adminCertificatesBody) return;
  const rows = certificatesCache.map((cert) => {
    const code = String(cert.code || "");
    const student = String(cert.studentName || "-");
    const avg = String(cert.average || "-");
    const issueDate = String(cert.issueDate || "-");
    const validateUrl = `./validar-certificado.html?code=${encodeURIComponent(code)}`;
    return `<tr>
      <td>${code}</td>
      <td>${student}</td>
      <td>${avg}%</td>
      <td>${issueDate}</td>
      <td><button class="soft-button cert-validate-btn" type="button" data-code="${code}" data-url="${validateUrl}">Validar</button></td>
    </tr>`;
  }).join("");
  refs.adminCertificatesBody.innerHTML = rows || "<tr><td colspan='5'>Nenhum certificado emitido.</td></tr>";
}

async function refreshCertificates() {
  if (!isHttpMode()) {
    certificatesCache = [];
    renderAdminCertificates();
    return;
  }
  try {
    certificatesCache = await apiGetCertificates();
  } catch {
    certificatesCache = [];
  }
  renderAdminCertificates();
}

function exportCertificatesCsv() {
  if (!certificatesCache.length) {
    alert("Nenhum certificado para exportar.");
    return;
  }
  const header = ["codigo", "aluno", "media_percentual", "data_emissao", "emitido_em"];
  const lines = [header.join(",")];
  certificatesCache.forEach((cert) => {
    const row = [
      cert.code || "",
      cert.studentName || "",
      cert.average || "",
      cert.issueDate || "",
      cert.issuedAt || "",
    ].map((value) => `"${String(value).replace(/"/g, '""')}"`);
    lines.push(row.join(","));
  });
  const csv = lines.join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "certificados-info75.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

async function buildModuleVideoSources(moduleId) {
  if (moduleId > 20) return [];

  const sources = [];
  if (isHttpMode()) {
    try {
      const serverMedia = await apiGetModuleMedia(moduleId);
      serverMedia.forEach((src, idx) => {
        sources.push({
          label: src.label || `fonte ${idx + 1}`,
          src: String(src.src || "").trim(),
        });
      });
    } catch {}
  }

  const custom = customVideoUrls[moduleId] || [];
  custom.forEach((src, idx) => sources.push({ label: `vídeo carregado ${idx + 1}`, src }));

  const seen = new Set();
  const deduped = sources.filter((item) => {
    const key = item.src;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const validated = [];
  for (const item of deduped) {
    const src = String(item.src || "").trim();
    if (!src) continue;

    // Links HTTP/HTTPS e blob sempre podem ser exibidos na lista.
    if (isHttpUrl(src) || src.startsWith("blob:")) {
      validated.push(item);
      continue;
    }

    // Caminhos locais relativos (ex: ./videos/01.mp4) só entram se realmente existirem.
    if (src.startsWith("./")) {
      try {
        const res = await fetch(src, { method: "HEAD", cache: "no-store" });
        if (res.ok) validated.push(item);
      } catch {}
      continue;
    }

    validated.push(item);
  }

  // Prioriza vídeo dentro da página (YouTube/MP4). Áudio só entra primeiro quando não houver vídeo.
  validated.sort((a, b) => sourcePriority(a) - sourcePriority(b));
  return validated;
}

function getSourceType(sourceUrl) {
  if (parseYouTubeEmbed(sourceUrl)) return "YouTube";
  if (parseDriveEmbed(sourceUrl)) return "Drive";
  if (isLikelyVideoFile(sourceUrl)) return "Vídeo";
  if (isLikelyAudioFile(sourceUrl)) return "Áudio";
  return "Link";
}

function getSourceOpenUrl(sourceUrl) {
  const raw = String(sourceUrl || "").trim();
  if (!raw) return "";

  const embed = parseYouTubeEmbed(raw);
  if (!embed) {
    const drive = parseDriveEmbed(raw);
    if (drive) return raw.startsWith("http") ? raw : drive;
    return raw.startsWith("www.") ? `https://${raw}` : raw;
  }

  const idMatch = embed.match(/\/embed\/([A-Za-z0-9_-]{6,})/);
  if (idMatch?.[1]) return `https://www.youtube.com/watch?v=${idMatch[1]}`;
  return raw;
}

function stopAllPlayers() {
  refs.moduleYoutube.classList.add("hidden");
  refs.moduleYoutube.removeAttribute("src");

  refs.moduleVideo.classList.add("hidden");
  refs.moduleVideo.pause();
  refs.moduleVideo.removeAttribute("src");
  refs.moduleVideo.load();

  refs.moduleAudio.classList.add("hidden");
  refs.moduleAudio.pause();
  refs.moduleAudio.removeAttribute("src");
  refs.moduleAudio.load();
}

function playSourceInline(source) {
  const src = String(source?.src || "").trim();
  if (!src) return;

  const embed = parseYouTubeEmbed(src);
  const driveEmbed = parseDriveEmbed(src);
  stopAllPlayers();

  if (embed) {
    refs.moduleYoutube.classList.remove("hidden");
    refs.moduleYoutube.src = embed;
    refs.videoHint.textContent = `Reproduzindo "${source.label}" dentro da aba (YouTube).`;
    return;
  }

  if (driveEmbed) {
    refs.moduleYoutube.classList.remove("hidden");
    refs.moduleYoutube.src = driveEmbed;
    refs.videoHint.textContent = `Reproduzindo "${source.label}" dentro da aba (Google Drive).`;
    return;
  }

  if (isLikelyAudioFile(src)) {
    refs.moduleAudio.classList.remove("hidden");
    refs.moduleAudio.src = src;
    refs.moduleAudio.load();
    refs.moduleAudio.play().catch(() => {});
    refs.videoHint.textContent = `Reproduzindo "${source.label}" dentro da aba (áudio).`;
    return;
  }

  refs.moduleVideo.classList.remove("hidden");
  refs.moduleVideo.src = src;
  refs.moduleVideo.load();
  refs.moduleVideo.play().catch(() => {});
  refs.videoHint.textContent = `Reproduzindo "${source.label}" dentro da aba (vídeo).`;
}

function renderVideoList(sources) {
  refs.moduleVideoList.innerHTML = "";
  if (!sources.length) {
    refs.moduleVideoList.innerHTML = "<p class='hint-text'>Nenhuma fonte encontrada para este módulo.</p>";
    return;
  }

  const list = document.createElement("div");
  list.className = "video-list-grid";

  sources.forEach((source, index) => {
    const openUrl = getSourceOpenUrl(source.src);
    const item = document.createElement("div");
    item.className = "video-list-item";
    item.innerHTML = `
      <div class="video-list-meta">
        <strong>${index + 1}. ${source.label}</strong>
        <span>${getSourceType(source.src)}</span>
      </div>
      <div class="video-item-actions">
        <button type="button" class="soft-button video-play-button">Play na aba</button>
        <button type="button" class="soft-button video-open-button">Abrir</button>
      </div>
    `;
    item.querySelector(".video-play-button")?.addEventListener("click", () => {
      playSourceInline(source);
    });
    item.querySelector(".video-open-button")?.addEventListener("click", () => {
      if (!openUrl) return;
      window.open(openUrl, "_blank", "noopener,noreferrer");
      refs.videoHint.textContent = `Abrindo "${source.label}" em nova aba...`;
    });
    list.appendChild(item);
  });

  refs.moduleVideoList.appendChild(list);
}

async function loadVideo(moduleItem) {
  if (moduleItem.id === 21) {
    refs.moduleVideoList.innerHTML = "";
    stopAllPlayers();
    refs.videoHint.textContent = "módulo administrativo sem vídeo.";
    refs.openVideoButton.classList.add("hidden");
    return;
  }

  refs.openVideoButton.classList.remove("hidden");
  refs.openVideoButton.onclick = () => window.open(moduleItem.supportUrl, "_blank", "noopener,noreferrer");

  const sources = await buildModuleVideoSources(moduleItem.id);
  if (!sources.length) {
    refs.videoHint.textContent = isHttpMode()
      ? "Nenhuma fonte para este módulo. Confira os arquivos em 'videos link/<módulo>'."
      : "Sem servidor (file://): abra em http://localhost:3035 para carregar vídeos automáticos por módulo.";
    refs.moduleVideoList.innerHTML = "";
    return;
  }

  state.activeSources = sources;
  stopAllPlayers();
  renderVideoList(sources);
  const hasVideo = sources.some((s) => parseYouTubeEmbed(s.src) || isLikelyVideoFile(s.src));
  refs.videoHint.textContent = hasVideo
    ? `Lista carregada com ${sources.length} fonte(s). Clique em "Play na aba".`
    : `Este módulo tem ${sources.length} fonte(s), mas sem MP4. O conteúdo disponível é áudio/link.`;
  playSourceInline(sources[0]);
}

async function loadModule(id) {
  const moduleItem = getModule(id);
  if (!canSeeModule(moduleItem.id)) return;

  state.activeModuleId = moduleItem.id;
  refs.moduleKicker.textContent = `módulo ${moduleItem.id}`;
  refs.moduleTitle.textContent = moduleItem.title;
  refs.moduleDescription.textContent = moduleItem.description;

  refs.adminPanel.classList.toggle("hidden", moduleItem.id !== 21);
  refs.moduleVideoCard.classList.toggle("hidden", moduleItem.id === 21);
  refs.moduleQuizCard.classList.toggle("hidden", moduleItem.id === 21);

  if (moduleItem.id === 21) {
    await refreshUsersCache();
    renderAdminUsers();
    await refreshCertificates();
  } else {
    await loadVideo(moduleItem);
    moduleItem.quiz = buildQuizForSources(moduleItem, state.activeSources);
  }

  if (moduleItem.pdf) {
    refs.openPdfButton.classList.remove("hidden");
    refs.openPdfLink.classList.remove("hidden");
    refs.openPdfLink.href = moduleItem.pdf;
    refs.openPdfButton.onclick = () => window.open(moduleItem.pdf, "_blank", "noopener,noreferrer");
  } else {
    refs.openPdfButton.classList.add("hidden");
    refs.openPdfLink.classList.add("hidden");
  }

  renderQuiz(moduleItem);
  updateProgressPanel();
  renderNav();
}

function gradeQuiz() {
  const moduleItem = getModule(state.activeModuleId);
  if (moduleItem.id === 21) return;
  let score = 0;
  moduleItem.quiz.forEach((q, i) => {
    const checked = refs.quizForm.querySelector(`input[name="q${i}"]:checked`);
    if (checked && Number(checked.value) === q.answer) score += 1;
  });
  if (session?.username) addScore(session.username, score, moduleItem.quiz.length);
  const percent = Math.round((score / Math.max(moduleItem.quiz.length, 1)) * 100);
  registerModuleAttempt(moduleItem.id, percent, score, moduleItem.quiz.length);
  if (percent >= 70) {
    markModuleCompleted(moduleItem.id, percent, score, moduleItem.quiz.length);
    refs.quizResult.textContent = `Resultado: ${score}/${moduleItem.quiz.length} (${percent}%). Módulo concluído.`;
  } else {
    refs.quizResult.textContent = `Resultado: ${score}/${moduleItem.quiz.length} (${percent}%). Atinga 70% para concluir o módulo.`;
  }
  updateProgressPanel();
  renderNav();
}

function mergeAndSaveFallbackUser(user) {
  const local = fallbackLoadUsers();
  if (!local.some((u) => u.username === user.username)) {
    local.push(user);
    fallbackSaveUsers(local);
  }
}

async function login(username, password) {
  if (isHttpMode()) {
    try {
      const serverUser = await apiLogin(username, password);
      if (serverUser) {
        session = serverUser;
        mergeAndSaveFallbackUser({ username: serverUser.username, password, role: serverUser.role });
        return true;
      }
    } catch {}
  }
  const localUsers = fallbackLoadUsers();
  const found = localUsers.find((u) => u.username === username && u.password === password);
  if (!found) return false;
  session = found;
  return true;
}

refs.loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = refs.loginUser.value.trim().toLowerCase();
  const password = refs.loginPassword.value.trim();
  const ok = await login(username, password);
  if (!ok) {
    alert("usuário ou senha inválidos.");
    return;
  }
  refs.sessionName.textContent = session.username;
  refs.loginScreen.classList.add("hidden");
  refs.appShell.classList.remove("hidden");
  updateProgressPanel();
  await loadModule(1);
});

refs.logoutButton.addEventListener("click", () => {
  session = null;
  refs.appShell.classList.add("hidden");
  refs.loginScreen.classList.remove("hidden");
  stopAllPlayers();
  refs.quizForm.innerHTML = "";
  refs.quizResult.textContent = "";
  refs.loginPassword.value = "";
  refs.progressPercent.textContent = "0%";
  refs.progressFill.style.width = "0%";
  refs.progressText.textContent = "0 de 20 módulos concluídos.";
  refs.generateCertificateButton.disabled = true;
});

refs.moduleNav.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-module-id]");
  if (!button) return;
  await loadModule(Number(button.dataset.moduleId));
});

refs.quizSubmitButton.addEventListener("click", gradeQuiz);

refs.adminUserForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!session || session.role !== "admin") return;
  const username = refs.newUserName.value.trim().toLowerCase();
  const password = refs.newUserPassword.value.trim();
  if (!username || !password) return;

  try {
    if (isHttpMode()) {
      await apiCreateUser(username, password);
    } else {
      const local = fallbackLoadUsers();
      if (local.some((u) => u.username === username)) throw new Error("usuário já existe");
      local.push({ username, password, role: "aluno" });
      fallbackSaveUsers(local);
    }
    mergeAndSaveFallbackUser({ username, password, role: "aluno" });
    refs.newUserName.value = "";
    refs.newUserPassword.value = "";
    await refreshUsersCache();
    renderAdminUsers();
    alert("Aluno cadastrado com sucesso.");
  } catch (error) {
    alert(error.message || "Erro ao cadastrar aluno.");
  }
});

refs.loadVideosButton?.addEventListener("click", () => {
  if (!session || session.role !== "admin") return;
  refs.videosFolderInput?.click();
});

refs.videosFolderInput?.addEventListener("change", async (event) => {
  const files = [...(event.target.files || [])];

  Object.values(customVideoUrls).flat().forEach((url) => {
    if (typeof url === "string" && url.startsWith("blob:")) URL.revokeObjectURL(url);
  });
  customVideoUrls = {};

  const mediaExt = /\.(mp4|webm|ogg|mp3|m4a|wav|aac|flac|oga)$/i;
  let loaded = 0;
  for (const file of files) {
    const relative = String(file.webkitRelativePath || file.name || "").replaceAll("\\", "/");
    const parts = relative.split("/").filter(Boolean);
    let id = null;

    const folderModule = parts
      .slice(0, -1)
      .map((part) => Number(part))
      .find((num) => Number.isInteger(num) && num >= 1 && num <= 20);

    if (folderModule) {
      id = folderModule;
    } else {
      const match = file.name.match(/^(\d{1,2})(?:[-_].+)?\.[a-z0-9]+$/i);
      if (match) id = Number(match[1]);
    }

    if (id < 1 || id > 20) continue;

    if (!customVideoUrls[id]) customVideoUrls[id] = [];

    if (/\.txt$/i.test(file.name)) {
      try {
        const text = await file.text();
        const urls = text
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter((line) => /^https?:\/\//i.test(line));
        if (urls.length) {
          customVideoUrls[id].push(...urls);
          loaded += urls.length;
        }
      } catch {}
      continue;
    }

    if (!mediaExt.test(file.name)) continue;

    customVideoUrls[id].push(URL.createObjectURL(file));
    loaded += 1;
  }

  refs.videosLoadStatus.textContent = loaded
    ? `Pasta carregada com ${loaded} vídeo(s).`
    : "Nenhuma mídia válida encontrada. Use subpastas 1..20 com mp4/mp3 ou .txt com links.";

  await loadModule(state.activeModuleId);
});

refs.refreshCertificatesButton?.addEventListener("click", async () => {
  await refreshCertificates();
});

refs.exportCertificatesCsvButton?.addEventListener("click", exportCertificatesCsv);

refs.adminCertificatesBody?.addEventListener("click", (event) => {
  const button = event.target.closest(".cert-validate-btn");
  if (!button) return;
  const url = button.dataset.url;
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
});

refs.generateCertificateButton?.addEventListener("click", downloadCertificatePdf);

applyRuntimeHint();


