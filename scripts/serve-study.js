const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const port = 3035;
const dataDir = path.join(root, "data");
const usersFile = path.join(dataDir, "users.json");
const certificatesFile = path.join(dataDir, "certificates.json");
const videosLinkRoot = path.join(root, "videos link");

const defaultUsers = [
  { username: "admin", password: "admin2026", role: "admin" },
  { username: "sanan", password: "sanan2026", role: "aluno" },
];

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".pdf": "application/pdf",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".ogg": "video/ogg",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".wav": "audio/wav",
  ".aac": "audio/aac",
};

function safePath(urlPath) {
  const clean = decodeURIComponent((urlPath || "/").split("?")[0]);
  const target = clean === "/" ? "/index.html" : clean;
  const abs = path.resolve(root, `.${target}`);
  if (!abs.startsWith(root)) return null;
  return abs;
}

function ensureUsersFile() {
  fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(usersFile)) {
    fs.writeFileSync(usersFile, JSON.stringify(defaultUsers, null, 2), "utf8");
    return;
  }
  try {
    const current = JSON.parse(fs.readFileSync(usersFile, "utf8"));
    const hasAdmin = current.some((u) => u.username === "admin");
    const hasSanan = current.some((u) => u.username === "sanan");
    if (!hasAdmin || !hasSanan) {
      const merged = [...current];
      if (!hasAdmin) merged.push(defaultUsers[0]);
      if (!hasSanan) merged.push(defaultUsers[1]);
      fs.writeFileSync(usersFile, JSON.stringify(merged, null, 2), "utf8");
    }
  } catch {
    fs.writeFileSync(usersFile, JSON.stringify(defaultUsers, null, 2), "utf8");
  }
}

function readUsers() {
  ensureUsersFile();
  return JSON.parse(fs.readFileSync(usersFile, "utf8"));
}

function writeUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), "utf8");
}

function ensureCertificatesFile() {
  fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(certificatesFile)) {
    fs.writeFileSync(certificatesFile, "[]", "utf8");
  }
}

function readCertificates() {
  ensureCertificatesFile();
  try {
    const parsed = JSON.parse(fs.readFileSync(certificatesFile, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCertificates(items) {
  ensureCertificatesFile();
  fs.writeFileSync(certificatesFile, JSON.stringify(items, null, 2), "utf8");
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function toWebPath(absPath) {
  const relative = path.relative(root, absPath);
  const segments = relative.split(path.sep).map(encodeURIComponent);
  return `/${segments.join("/")}`;
}

function walkFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(abs, acc);
    } else if (entry.isFile()) {
      acc.push(abs);
    }
  }
  return acc;
}

function listModuleMedia(moduleId) {
  const moduleDir = path.join(videosLinkRoot, String(moduleId));
  if (!fs.existsSync(moduleDir)) return [];

  const files = walkFiles(moduleDir, []);
  const mediaExt = new Set([".mp4", ".webm", ".ogg", ".mp3", ".m4a", ".wav", ".aac"]);
  const items = [];

  files.forEach((absPath) => {
    const ext = path.extname(absPath).toLowerCase();
    const name = path.basename(absPath);

    if (mediaExt.has(ext)) {
      items.push({
        label: name,
        src: toWebPath(absPath),
        kind: ext,
      });
      return;
    }

    if (ext === ".txt") {
      try {
        const text = fs.readFileSync(absPath, "utf8");
        text
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter((line) => line.length > 0)
          .forEach((url, index) => {
            items.push({
              label: `${name} - link ${index + 1}`,
              src: url,
              kind: "url",
            });
          });
      } catch {}
    }
  });

  return items;
}

function serveFile(req, res, abs) {
  const ext = path.extname(abs).toLowerCase();
  const type = mime[ext] || "application/octet-stream";
  const isStreamMedia = [".mp4", ".webm", ".ogg", ".mp3", ".m4a", ".wav", ".aac"].includes(ext);

  if (!isStreamMedia) {
    fs.readFile(abs, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Arquivo não encontrado");
        return;
      }
      res.writeHead(200, { "Content-Type": type });
      res.end(data);
    });
    return;
  }

  fs.stat(abs, (statErr, stats) => {
    if (statErr) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Mídia não encontrada");
      return;
    }

    const range = req.headers.range;
    if (!range) {
      res.writeHead(200, {
        "Content-Type": type,
        "Content-Length": stats.size,
        "Accept-Ranges": "bytes",
      });
      fs.createReadStream(abs).pipe(res);
      return;
    }

    const parts = range.replace(/bytes=/, "").split("-");
    const start = Number(parts[0]);
    const end = parts[1] ? Number(parts[1]) : stats.size - 1;
    const chunkSize = (end - start) + 1;

    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${stats.size}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunkSize,
      "Content-Type": type,
    });
    fs.createReadStream(abs, { start, end }).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  if (req.url?.startsWith("/api/certificates/validate") && req.method === "GET") {
    try {
      const url = new URL(req.url, `http://localhost:${port}`);
      const code = String(url.searchParams.get("code") || "").trim().toUpperCase();
      if (!code) {
        sendJson(res, 400, { ok: false, message: "Código obrigatório" });
        return;
      }
      const certs = readCertificates();
      const found = certs.find((item) => String(item.code || "").toUpperCase() === code);
      if (!found) {
        sendJson(res, 404, { ok: false, message: "Certificado não encontrado" });
        return;
      }
      sendJson(res, 200, { ok: true, certificate: found });
    } catch (error) {
      sendJson(res, 500, { ok: false, error: error.message });
    }
    return;
  }

  if (req.url === "/api/certificates" && req.method === "GET") {
    try {
      const certs = readCertificates()
        .slice()
        .sort((a, b) => String(b.issuedAt || "").localeCompare(String(a.issuedAt || "")));
      sendJson(res, 200, { ok: true, certificates: certs });
    } catch (error) {
      sendJson(res, 500, { ok: false, error: error.message });
    }
    return;
  }

  if (req.url === "/api/certificates" && req.method === "POST") {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
        const code = String(body.code || "").trim().toUpperCase();
        const studentName = String(body.studentName || "").trim();
        const average = String(body.average || "").trim();
        const issueDate = String(body.issueDate || "").trim();
        if (!code || !studentName) {
          sendJson(res, 400, { ok: false, message: "Dados do certificado inválidos" });
          return;
        }
        const certs = readCertificates();
        const existing = certs.find((item) => String(item.code || "").toUpperCase() === code);
        const payload = {
          code,
          studentName,
          average,
          issueDate,
          issuedAt: body.issuedAt || new Date().toISOString(),
        };
        if (existing) {
          Object.assign(existing, payload);
        } else {
          certs.push(payload);
        }
        writeCertificates(certs);
        sendJson(res, 201, { ok: true, certificate: payload });
      } catch (error) {
        sendJson(res, 500, { ok: false, error: error.message });
      }
    });
    return;
  }

  if (req.url?.startsWith("/api/module-media") && req.method === "GET") {
    try {
      const url = new URL(req.url, `http://localhost:${port}`);
      const moduleId = Number(url.searchParams.get("module"));
      if (!Number.isInteger(moduleId) || moduleId < 1 || moduleId > 20) {
        sendJson(res, 400, { ok: false, message: "Módulo inválido" });
        return;
      }
      const media = listModuleMedia(moduleId);
      sendJson(res, 200, { ok: true, module: moduleId, media });
    } catch (error) {
      sendJson(res, 500, { ok: false, error: error.message });
    }
    return;
  }

  if (req.url === "/api/users" && req.method === "GET") {
    try {
      const users = readUsers().map(({ username, role }) => ({ username, role }));
      sendJson(res, 200, { ok: true, users });
    } catch (error) {
      sendJson(res, 500, { ok: false, error: error.message });
    }
    return;
  }

  if ((req.url === "/api/login" && req.method === "POST") || (req.url === "/api/users" && req.method === "POST")) {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
        if (req.url === "/api/login") {
          const username = String(body.username || "").toLowerCase();
          const password = String(body.password || "");
          const users = readUsers();
          const found = users.find((u) => u.username === username && u.password === password);
          if (!found) {
            sendJson(res, 401, { ok: false, message: "Credenciais inválidas" });
            return;
          }
          sendJson(res, 200, { ok: true, user: { username: found.username, role: found.role } });
          return;
        }

        const username = String(body.username || "").toLowerCase();
        const password = String(body.password || "");
        const role = body.role === "admin" ? "admin" : "aluno";
        if (!username || !password) {
          sendJson(res, 400, { ok: false, message: "Dados inválidos" });
          return;
        }
        const users = readUsers();
        if (users.some((u) => u.username === username)) {
          sendJson(res, 409, { ok: false, message: "usuário já existe" });
          return;
        }
        users.push({ username, password, role });
        writeUsers(users);
        sendJson(res, 201, { ok: true });
      } catch (error) {
        sendJson(res, 500, { ok: false, error: error.message });
      }
    });
    return;
  }

  const abs = safePath(req.url);
  if (!abs) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Acesso negado");
    return;
  }

  serveFile(req, res, abs);
});

server.listen(port, () => {
  ensureUsersFile();
  ensureCertificatesFile();
  process.stdout.write(`Servidor de estudo ativo: http://localhost:${port}\n`);
});


