const fs = require("node:fs");
const path = require("node:path");

const rootDir = path.resolve(__dirname, "..");
const pdfDir = path.join(rootDir, "pdf");
const profilePath = path.join(rootDir, "perfil-aluno.json");

function sanitize(text) {
  let normalized = String(text || "");

  if (/[ÃÂâ€]/.test(normalized)) {
    try {
      normalized = Buffer.from(normalized, "latin1").toString("utf8");
    } catch {}
  }

  return normalized
    .normalize("NFC")
    .replace(/[â€œâ€]/g, '"')
    .replace(/[â€˜â€™]/g, "'")
    .replace(/[â€“â€”]/g, "-")
    .replace(/[^\x20-\x7E\xA0-\xFF\n\r\t]/g, "")
    .replace(/\r\n/g, "\n");
}

function wrapText(text, maxWidth) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxWidth) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function toLines(raw) {
  const lines = [];
  for (const block of sanitize(raw).split("\n")) {
    if (!block.trim()) {
      lines.push("");
      continue;
    }
    lines.push(...wrapText(block, 96));
  }
  return lines;
}

function escapePdfText(value) {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function buildPdf(pages) {
  const objects = new Map();
  const pageCount = pages.length;
  const firstPageId = 4;
  const pageIds = [];

  objects.set(1, "<< /Type /Catalog /Pages 2 0 R >>");
  objects.set(3, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");

  for (let i = 0; i < pageCount; i += 1) {
    const pageId = firstPageId + i * 2;
    const contentId = pageId + 1;
    const pageLines = pages[i];
    const streamLines = [
      // Fundo claro
      "0.96 0.98 0.97 rg",
      "0 0 595 842 re",
      "f",
      // Barra superior com identidade INFO75
      "0.07 0.35 0.25 rg",
      "0 790 595 52 re",
      "f",
      "0.06 0.55 0.82 rg",
      "0 780 595 8 re",
      "f",
      "BT",
      "50 814 Td",
      "/F1 11 Tf",
      "0.90 1.00 0.96 rg",
      "(INFO75 - Mundo da Informatica | Material de Aula) Tj",
      "ET",
      "BT",
      "50 754 Td",
      "14 TL",
    ];

    if (pageLines.length > 0) {
      streamLines.push("/F1 16 Tf");
      streamLines.push("0.05 0.36 0.27 rg");
      streamLines.push(`(${escapePdfText(pageLines[0])}) Tj`);
      streamLines.push("T*");
      streamLines.push("/F1 11 Tf");
      streamLines.push("0.10 0.16 0.20 rg");
      for (const line of pageLines.slice(1)) {
        streamLines.push(`(${escapePdfText(line)}) Tj`);
        streamLines.push("T*");
      }
    }
    streamLines.push("ET");
    const stream = streamLines.join("\n");
    const length = Buffer.byteLength(stream, "latin1");

    objects.set(contentId, `<< /Length ${length} >>\nstream\n${stream}\nendstream`);
    objects.set(
      pageId,
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects.set(2, `<< /Type /Pages /Count ${pageCount} /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] >>`);

  const sortedIds = [...objects.keys()].sort((a, b) => a - b);
  const chunks = [Buffer.from("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n", "binary")];
  const offsets = [0];
  let offset = chunks[0].length;

  for (const id of sortedIds) {
    offsets[id] = offset;
    const body = `${id} 0 obj\n${objects.get(id)}\nendobj\n`;
    const buf = Buffer.from(body, "latin1");
    chunks.push(buf);
    offset += buf.length;
  }

  const xrefStart = offset;
  let xref = `xref\n0 ${sortedIds.length + 1}\n`;
  xref += "0000000000 65535 f \n";
  for (const id of sortedIds) {
    xref += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  }

  const trailer = `trailer\n<< /Size ${sortedIds.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  chunks.push(Buffer.from(xref + trailer, "latin1"));
  return Buffer.concat(chunks);
}

function linesToPages(lines, linesPerPage = 50) {
  const pages = [];
  for (let i = 0; i < lines.length; i += linesPerPage) {
    pages.push(lines.slice(i, i + linesPerPage));
  }
  return pages;
}

let profile = {
  nome: "Aluno INFO",
  objetivo_profissional: "Evoluir para nÃ­vel profissional em informÃ¡tica",
  nivel_atual: "iniciante",
  horas_por_dia: 2,
  dias_por_semana: 4,
  foco_principal: "certificaÃ§Ã£o e criaÃ§Ã£o de site",
  prazo_em_dias: 90,
};

if (fs.existsSync(profilePath)) {
  try {
    profile = { ...profile, ...JSON.parse(fs.readFileSync(profilePath, "utf8")) };
  } catch (error) {
    process.stderr.write(`Aviso: erro ao ler perfil-aluno.json (${error.message})\n`);
  }
}

const docs = [
  {
    file: "01-informatica-basica.pdf",
    text: `
AULA COMPLETA 01 - INFORMÃTICA BÃSICA

Objetivo da aula:
Entender como o computador funciona, usar Windows com seguranÃ§a e produzir documentos bÃ¡sicos.

Parte 1 - Hardware x Software (explicaÃ§Ã£o real):
Hardware Ã© tudo que vocÃª pode tocar: placa-mÃ£e, processador (CPU), memÃ³ria RAM, SSD, monitor.
Software Ã© tudo que roda no computador: Windows, navegador, Word, antivÃ­rus.

Exemplo:
Quando vocÃª abre o Word, o software (Word) usa o hardware (CPU e RAM) para funcionar.
Se a RAM estiver cheia, o computador fica lento.

Parte 2 - Sistema Operacional Windows:
1) Ãrea de trabalho: onde ficam atalhos.
2) Explorador de Arquivos: onde vocÃª organiza pastas e arquivos.
3) Barra de tarefas: mostra programas abertos.
4) ConfiguraÃ§Ãµes: ajuste de rede, Ã¡udio, atualizaÃ§Ãµes e contas.

Atalhos essenciais:
Ctrl + C (copiar), Ctrl + V (colar), Ctrl + X (recortar), Ctrl + Z (desfazer), Alt + Tab (trocar janela).

Parte 3 - Internet segura:
Navegador: Chrome/Edge/Firefox.
Regra prÃ¡tica:
- Nunca clique em link de e-mail suspeito.
- Verifique se o site Ã© o endereÃ§o correto.
- NÃ£o baixe arquivos de fontes desconhecidas.

Parte 4 - E-mail profissional:
Assunto objetivo: "Envio de currÃ­culo - SANAN".
Mensagem curta:
OlÃ¡, segue meu currÃ­culo em anexo. Fico Ã  disposiÃ§Ã£o.

PrÃ¡tica guiada (passo a passo):
1) Criar pasta "Curso-InformÃ¡tica".
2) Dentro dela criar: "Aulas", "ExercÃ­cios", "Projetos", "CurrÃ­culo".
3) Criar um documento no Word chamado "curriculo-sanan.docx".
4) Enviar esse arquivo para seu prÃ³prio e-mail.

Checklist de domÃ­nio:
[ ] Sei a diferenÃ§a entre CPU, RAM e SSD.
[ ] Consigo organizar pastas sem ajuda.
[ ] Consigo enviar e-mail com anexo corretamente.
`,
  },
  {
    file: "02-informatica-nivel-medio.pdf",
    text: `
AULA COMPLETA 02 - INFORMÃTICA NÃVEL MÃ‰DIO

Objetivo da aula:
Trabalhar com ferramentas de escritÃ³rio em padrÃ£o profissional.

Parte 1 - Word profissional:
Recursos reais de mercado:
- CabeÃ§alho e rodapÃ©.
- NumeraÃ§Ã£o de pÃ¡ginas.
- Estilos de tÃ­tulo para organizar documento.
- Exportar em PDF.

Exemplo de tarefa real:
Criar proposta comercial com:
1) Capa
2) ApresentaÃ§Ã£o da empresa
3) Escopo do serviÃ§o
4) Valor e prazo

Parte 2 - Excel bÃ¡sico/intermediÃ¡rio:
FÃ³rmulas essenciais:
=SOMA(B2:B10)
=MÃ‰DIA(B2:B10)
=SE(B2>=7;"Aprovado";"Reprovado")

Exemplo real:
Planilha de controle mensal com colunas:
Data | Categoria | Valor | Tipo (Receita/Despesa)
No fim:
- Total de receitas
- Total de despesas
- Saldo final

Parte 3 - PowerPoint:
Boa prÃ¡tica:
- 1 ideia principal por slide.
- Texto curto.
- Visual limpo.

Parte 4 - Google Drive e PDF:
Drive para versionamento e compartilhamento.
PDF para envio final (evita quebra de formataÃ§Ã£o).

PrÃ¡tica guiada:
1) Criar planilha de gastos pessoais.
2) Criar apresentaÃ§Ã£o de 5 slides sobre sua evoluÃ§Ã£o no curso.
3) Exportar ambos em PDF.

Checklist de domÃ­nio:
[ ] Uso fÃ³rmulas no Excel sem copiar pronto.
[ ] Produzo documento no Word com aparÃªncia profissional.
[ ] Compartilho arquivos no Drive com permissÃ£o correta.
`,
  },
  {
    file: "03-informatica-avancada.pdf",
    text: `
AULA COMPLETA 03 - INFORMÃTICA AVANÃ‡ADA

Objetivo da aula:
Aplicar conceitos tÃ©cnicos reais de rede, seguranÃ§a e backup.

Parte 1 - Rede na prÃ¡tica:
IP: endereÃ§o do dispositivo.
Gateway: saÃ­da da rede para internet.
DNS: traduz nome de site para IP.

Comandos Ãºteis no Windows:
ipconfig
ping 8.8.8.8
tracert google.com

Parte 2 - SeguranÃ§a digital:
- Senha forte e Ãºnica por serviÃ§o.
- 2FA ativado.
- AtualizaÃ§Ã£o automÃ¡tica do sistema.
- AntivÃ­rus ativo.

Parte 3 - Backup profissional:
EstratÃ©gia 3-2-1:
3 cÃ³pias dos dados.
2 mÃ­dias diferentes.
1 cÃ³pia fora do computador principal.

Exemplo real:
Arquivo de clientes:
1) CÃ³pia no SSD local
2) CÃ³pia em HD externo
3) CÃ³pia em nuvem

Parte 4 - AutomaÃ§Ã£o bÃ¡sica:
Agendar tarefa de backup diÃ¡rio.
Documentar rotina para repetir sem erro.

PrÃ¡tica guiada:
1) Mapear IP, gateway e DNS do seu computador.
2) Criar rotina de backup semanal.
3) Fazer teste de restauraÃ§Ã£o de um arquivo.

Checklist de domÃ­nio:
[ ] Diagnostico rede com mÃ©todo.
[ ] Tenho rotina de backup validada.
[ ] Adoto medidas reais de seguranÃ§a.
`,
  },
  {
    file: "04-configuracao-de-mk.pdf",
    text: `
AULA COMPLETA 04 - CONFIGURAÃ‡ÃƒO DE MK (MIKROTIK)

Objetivo da aula:
Montar configuraÃ§Ã£o inicial de MikroTik com lÃ³gica de produÃ§Ã£o.

Etapa 1 - PreparaÃ§Ã£o:
1) Acesso pelo WinBox.
2) Backup da configuraÃ§Ã£o atual.
3) Atualizar RouterOS e firmware.

Etapa 2 - ConfiguraÃ§Ã£o de LAN:
Definir IP da bridge LAN (ex.: 192.168.10.1/24).
Criar DHCP Server para distribuir IP automaticamente.

Etapa 3 - WAN e internet:
Configurar interface WAN (IP dinÃ¢mico ou fixo do provedor).
Configurar DNS do roteador.

Etapa 4 - NAT e firewall:
NAT masquerade para saÃ­da da LAN.
Bloquear acesso externo indevido ao roteador.
Permitir somente serviÃ§os necessÃ¡rios.

Exemplo de regra mÃ­nima:
- Permitir conexÃµes estabelecidas.
- Bloquear tentativas invÃ¡lidas.
- Fechar serviÃ§os administrativos na WAN.

PrÃ¡tica guiada:
1) Criar diagrama simples da rede.
2) Aplicar DHCP e testar cliente recebendo IP.
3) Testar navegaÃ§Ã£o e ping para internet.

Checklist de domÃ­nio:
[ ] Sei restaurar backup.
[ ] Entendo funÃ§Ã£o de NAT.
[ ] Sei por que cada regra de firewall existe.
`,
  },
  {
    file: "05-configuracao-de-servidor.pdf",
    text: `
AULA COMPLETA 05 - CONFIGURAÃ‡ÃƒO DE SERVIDOR

Objetivo da aula:
Subir servidor local funcional e com seguranÃ§a bÃ¡sica.

Conceitos:
Servidor Ã© mÃ¡quina/serviÃ§o que entrega recurso para clientes (arquivos, sistema, site, banco).

Parte 1 - Servidor local (laboratÃ³rio):
OpÃ§Ã£o simples: XAMPP (Apache + MySQL + PHP).
InstalaÃ§Ã£o:
1) Instalar XAMPP.
2) Iniciar Apache e MySQL.
3) Colocar arquivo index.html na pasta htdocs.
4) Acessar http://localhost.

Parte 2 - UsuÃ¡rios e permissÃµes:
Criar usuÃ¡rios com acesso mÃ­nimo necessÃ¡rio.
Evitar conta admin para tarefas comuns.

Parte 3 - Backup e log:
Backup da pasta do projeto e do banco.
Registro de alteraÃ§Ãµes (data, o que mudou, responsÃ¡vel).

PrÃ¡tica guiada:
1) Publicar pÃ¡gina local.
2) Criar banco simples e tabela de contatos.
3) Exportar backup do banco.

Checklist de domÃ­nio:
[ ] Consigo subir serviÃ§o local.
[ ] Sei diferenciar serviÃ§o web e banco.
[ ] FaÃ§o backup antes de mudanÃ§a crÃ­tica.
`,
  },
  {
    file: "06-criacao-de-site-e-app.pdf",
    text: `
AULA COMPLETA 06 - CRIAÃ‡ÃƒO DE SITE E APP

Objetivo da aula:
Criar projeto real com front-end e lÃ³gica bÃ¡sica.

Parte 1 - HTML semÃ¢ntico:
Estrutura base:
header, main, section, footer.
Isso melhora organizaÃ§Ã£o e acessibilidade.

Parte 2 - CSS responsivo:
Usar flexbox/grid.
Boas prÃ¡ticas:
- EspaÃ§amento consistente.
- Contraste legÃ­vel.
- Adaptar para celular.

Parte 3 - JavaScript:
Capturar formulÃ¡rio.
Validar campos obrigatÃ³rios.
Renderizar lista de itens.

Exemplo:
App de tarefas com:
- Input de tarefa
- BotÃ£o adicionar
- Lista de tarefas
- BotÃ£o concluir/excluir

Parte 4 - PublicaÃ§Ã£o local:
Executar em ambiente local e testar no navegador.
Documentar como rodar o projeto.

Checklist de domÃ­nio:
[ ] Estruturo pÃ¡gina com HTML correto.
[ ] Deixo layout funcional no celular.
[ ] Implemento interaÃ§Ã£o real com JavaScript.
`,
  },
  {
    file: "07-plano-profissional-90-dias.pdf",
    text: `
PLANO PROFISSIONAL - 90 DIAS

Fase 1 (dias 1 a 30):
- Base de informÃ¡tica.
- Produtividade digital.
- Primeiro projeto simples.

Fase 2 (dias 31 a 60):
- EscritÃ³rio e ferramentas intermediÃ¡rias.
- Redes e seguranÃ§a bÃ¡sica.
- Rotina de backup.

Fase 3 (dias 61 a 90):
- MikroTik e servidor local.
- Site e app prÃ¡tico.
- Simulado + prova prÃ¡tica.

Meta de disciplina:
${profile.horas_por_dia} hora(s)/dia por ${profile.dias_por_semana} dia(s)/semana.
`,
  },
  {
    file: "08-plano-personalizado.pdf",
    text: `
PLANO PERSONALIZADO - ${profile.nome}

Objetivo: ${profile.objetivo_profissional}
NÃ­vel atual: ${profile.nivel_atual}
Foco principal: ${profile.foco_principal}
Prazo: ${profile.prazo_em_dias} dias

Rotina proposta:
- Segunda: teoria + resumo.
- TerÃ§a: prÃ¡tica guiada.
- Quarta: vÃ­deo + exercÃ­cio.
- Quinta: mini projeto.
- Sexta/SÃ¡bado: revisÃ£o e ajuste de pontos fracos.

Meta real:
Concluir trilha tÃ©cnica com portfÃ³lio e preparaÃ§Ã£o para certificaÃ§Ã£o.
`,
  },
  {
    file: "09-guia-basico-do-computador.pdf",
    text: `
GUIA DE AULA - BÃSICO DO COMPUTADOR

ConteÃºdo:
1) CPU, RAM, SSD.
2) InicializaÃ§Ã£o do Windows.
3) Pastas e arquivos.
4) Internet e pesquisa eficiente.

Exemplo prÃ¡tico:
Pesquisar "como fazer backup no windows" e resumir em 5 linhas.
`,
  },
  {
    file: "10-guia-de-escritorio.pdf",
    text: `
GUIA DE AULA - ESCRITÃ“RIO

ConteÃºdo:
1) Word com padronizaÃ§Ã£o visual.
2) Excel para controle real.
3) ApresentaÃ§Ã£o para cliente.

Exemplo prÃ¡tico:
Montar documento comercial e planilha mensal com totais automÃ¡ticos.
`,
  },
  {
    file: "11-guia-avancado.pdf",
    text: `
GUIA DE AULA - AVANÃ‡ADO

ConteÃºdo:
1) PROCV e validaÃ§Ã£o de dados.
2) Backup e restauraÃ§Ã£o testada.
3) SeguranÃ§a de conta e dispositivo.

Exemplo:
Criar planilha de estoque com busca de preÃ§o por cÃ³digo.
`,
  },
  {
    file: "12-guia-de-redes-mk.pdf",
    text: `
GUIA DE AULA - REDES E MK

ConteÃºdo:
1) EndereÃ§amento IP.
2) DHCP, DNS, gateway.
3) ConfiguraÃ§Ã£o inicial de roteador.

Exemplo:
Planejar rede de 20 mÃ¡quinas com faixa 192.168.20.0/24.
`,
  },
  {
    file: "13-guia-de-servidor.pdf",
    text: `
GUIA DE AULA - SERVIDOR

ConteÃºdo:
1) Conceito de serviÃ§o.
2) PublicaÃ§Ã£o local.
3) Banco e backup.

Exemplo:
Subir site simples local e registrar passo a passo da implantaÃ§Ã£o.
`,
  },
  {
    file: "14-guia-de-criacao-de-sites.pdf",
    text: `
GUIA DE AULA - CRIAÃ‡ÃƒO DE SITES

ConteÃºdo:
1) Estrutura semÃ¢ntica.
2) Estilo responsivo.
3) Hierarquia visual e usabilidade.

Exemplo:
Criar site de serviÃ§os com seÃ§Ã£o: quem somos, serviÃ§os, contato.
`,
  },
  {
    file: "15-guia-de-apps.pdf",
    text: `
GUIA DE AULA - CRIAÃ‡ÃƒO DE APPS

ConteÃºdo:
1) Fluxo de entrada e saÃ­da de dados.
2) Estado e renderizaÃ§Ã£o.
3) ValidaÃ§Ã£o de formulÃ¡rio.

Exemplo:
App de cadastro com nome, telefone e lista renderizada.
`,
  },
  {
    file: "16-logica-de-programacao.pdf",
    text: `
GUIA DE AULA - LÃ“GICA DE PROGRAMAÃ‡ÃƒO

Conceitos:
VariÃ¡veis, condiÃ§Ã£o, repetiÃ§Ã£o e funÃ§Ã£o.

Exemplo real:
Problema: "Se o total da compra for maior que 100, aplicar 10% de desconto."
PseudocÃ³digo:
se total > 100 entÃ£o desconto = total * 0.10
senÃ£o desconto = 0

PrÃ¡tica:
Resolver 10 exercÃ­cios com if/else e funÃ§Ã£o.
`,
  },
  {
    file: "17-simulado-certificacao-com-gabarito.pdf",
    text: `
SIMULADO DE CERTIFICAÃ‡ÃƒO

Como usar:
1) Resolver sem consulta.
2) Corrigir no gabarito.
3) Revisar apenas os erros.

QuestÃµes abordam:
- Hardware x software
- Excel e produtividade
- Rede e seguranÃ§a
- Site e lÃ³gica

Meta:
Acertar pelo menos 70% antes da prova prÃ¡tica.
`,
  },
  {
    file: "18-prova-final-pratica-checklist.pdf",
    text: `
PROVA FINAL PRÃTICA - CHECKLIST

Blocos de avaliaÃ§Ã£o:
1) InformÃ¡tica bÃ¡sica.
2) EscritÃ³rio e produtividade.
3) Rede e MikroTik.
4) Servidor local.
5) Site/app.
6) LÃ³gica.

CritÃ©rio:
0 = nÃ£o fez
1 = fez com ajuda
2 = fez sozinho

AprovaÃ§Ã£o prÃ¡tica sugerida:
31 pontos ou mais.
`,
  },
  {
    file: "19-modelo-de-certificado-sanan.pdf",
    text: `
MODELO DE CERTIFICADO

Certificamos que ${profile.nome}
concluiu a trilha de formaÃ§Ã£o:
INFORMÃTICA DO ZERO AO PROFISSIONAL.

CompetÃªncias desenvolvidas:
- Base tÃ©cnica de informÃ¡tica
- Produtividade e organizaÃ§Ã£o digital
- Rede, servidor e seguranÃ§a
- CriaÃ§Ã£o de site e app

Data: ____/____/____
Assinatura: ______________________
`,
  },
  {
    file: "20-portfolio-e-carreira-ti.pdf",
    text: `
MÃ“DULO FINAL - PORTFÃ“LIO E CARREIRA

Passo 1 - Organizar portfÃ³lio:
Projeto 1: EscritÃ³rio e produtividade.
Projeto 2: Rede/Servidor.
Projeto 3: Site ou App.

Passo 2 - CurrÃ­culo tÃ©cnico:
Descrever o que fez, qual problema resolveu e qual resultado entregou.

Passo 3 - Entrevista:
Treinar respostas objetivas:
"como vocÃª resolve problemas?"
"como testa antes de entregar?"

Resultado esperado:
Estar pronto para vaga inicial em TI ou projetos autÃ´nomos.
`,
  },
];

fs.mkdirSync(pdfDir, { recursive: true });

for (const doc of docs) {
  const lines = toLines(doc.text);
  const pages = linesToPages(lines, 50);
  fs.writeFileSync(path.join(pdfDir, doc.file), buildPdf(pages));
  process.stdout.write(`Criado: ${path.join(pdfDir, doc.file)}\n`);
}

