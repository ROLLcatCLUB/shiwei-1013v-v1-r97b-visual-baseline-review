const fs = require("fs");
const http = require("http");
const net = require("net");
const path = require("path");
const { spawn } = require("child_process");

const ROOT = path.resolve(__dirname, "..", "..", "..", "..");
const OUT_DIR = path.resolve(__dirname, "..");
const SCREENSHOT_DIR = path.join(OUT_DIR, "screenshots");
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

const CASES = [
  {
    id: "before_r97b",
    label: "Before: controlled R97B core shell",
    source_path: "outputs/PREP_ROOM_RENDER_CANVAS_DEEPEN_V1/1013R_R97B_TEACHER_SHELL_EXPERIENCE_POLISH_AND_STALE_CONTENT_CLEANUP/r97b_clean_shell_context_preview.html",
    screenshot: "screenshots/before_r97b.png",
    require_teacher_terms_clean: false
  },
  {
    id: "after_r97b_v1_polish",
    label: "After: V1 R97B visual polish derived preview",
    source_path: "outputs/1013V_VISUAL_SYSTEM_POLISH_LINE/V1_R97B_VISUAL_BASELINE_AND_SHELL_TOKENS/r97b_v1_polish_preview.html",
    screenshot: "screenshots/after_r97b_v1_polish.png",
    require_teacher_terms_clean: true
  }
];

const FORBIDDEN_VISIBLE_TERMS = [
  "affected_fields",
  "downstream_dirty_fields",
  "preview_delta",
  "static only",
  "preview only",
  "preview_only",
  "formal_apply",
  "小教判断区",
  "产品态保留普通提示"
];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.listen(0, "127.0.0.1", () => {
      const port = server.address().port;
      server.close(() => resolve(port));
    });
    server.on("error", reject);
  });
}

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const rawPath = decodeURIComponent((req.url || "/").split("?")[0]).replace(/^\/+/, "");
    const target = path.resolve(ROOT, path.normalize(rawPath));
    if (!target.startsWith(ROOT)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }
    fs.readFile(target, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not found");
        return;
      }
      const ext = path.extname(target).toLowerCase();
      const type = ext === ".html" ? "text/html; charset=utf-8" : ext === ".png" ? "image/png" : "application/octet-stream";
      res.writeHead(200, { "Content-Type": type });
      res.end(data);
    });
  });
  return new Promise((resolve, reject) => {
    server.listen(0, "127.0.0.1", () => resolve(server));
    server.on("error", reject);
  });
}

function requestJson(url, method = "GET") {
  return new Promise((resolve, reject) => {
    const req = http.request(url, { method }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => { body += chunk; });
      res.on("end", () => {
        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(`${method} ${url} -> ${res.statusCode}: ${body.slice(0, 160)}`));
          return;
        }
        resolve(body ? JSON.parse(body) : {});
      });
    });
    req.on("error", reject);
    req.end();
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
    this.ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result || {});
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }
  async open() {
    if (this.ws.readyState === WebSocket.OPEN) return;
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
  }
  send(method, params = {}) {
    const id = this.nextId++;
    const promise = new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
    this.ws.send(JSON.stringify({ id, method, params }));
    return promise;
  }
  waitForEvent(method, timeoutMs = 10000) {
    return new Promise((resolve) => {
      const started = Date.now();
      const timer = setInterval(() => {
        const event = this.events.find((item) => item.method === method);
        if (event || Date.now() - started > timeoutMs) {
          clearInterval(timer);
          resolve(event || null);
        }
      }, 50);
    });
  }
  close() {
    try { this.ws.close(); } catch (_) {}
  }
}

async function waitForDebugger(port) {
  const started = Date.now();
  while (Date.now() - started < 15000) {
    try {
      return await requestJson(`http://127.0.0.1:${port}/json/version`);
    } catch (_) {
      await sleep(200);
    }
  }
  throw new Error("remote debugging endpoint did not start");
}

async function evaluate(client, expression) {
  return client.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
    timeout: 10000
  });
}

function pngSize(filePath) {
  const buf = fs.readFileSync(filePath);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

async function captureCase(client, staticPort, item) {
  const url = `http://127.0.0.1:${staticPort}/${item.source_path}`;
  await client.send("Page.navigate", { url });
  await client.waitForEvent("Page.loadEventFired", 16000);
  await sleep(1600);
  await evaluate(client, "document.fonts && document.fonts.ready ? document.fonts.ready : true").catch(() => {});
  await evaluate(client, "window.scrollTo(0, 0)");
  await sleep(250);

  const metricsResult = await evaluate(client, `(() => {
    if (typeof window.__R220B_BIND_SHELL_LAYER_MARKERS__ === "function") window.__R220B_BIND_SHELL_LAYER_MARKERS__();
    const rect = (node) => {
      if (!node) return null;
      const r = node.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
    };
    const slot = (id) => {
      const node = typeof window.resolveRenderSlot === "function" ? window.resolveRenderSlot(id) : null;
      return node ? { found: true, tag: node.tagName, id: node.id || "", className: String(node.className || "").slice(0, 160), rect: rect(node), text: (node.innerText || "").slice(0, 220) } : { found: false };
    };
    const layer = (id) => {
      const node = typeof window.resolveShellLayer === "function" ? window.resolveShellLayer(id) : null;
      return node ? { found: true, tag: node.tagName, id: node.id || "", className: String(node.className || "").slice(0, 160), rect: rect(node) } : { found: false };
    };
    const visibleText = document.body?.innerText || "";
    const forbidden = ${JSON.stringify(FORBIDDEN_VISIBLE_TERMS)}.filter((term) => visibleText.includes(term));
    return {
      title: document.title,
      stage: document.body?.dataset?.stage || "",
      current_shell: document.documentElement.getAttribute("data-r220b-current-shell") || document.body?.getAttribute("data-r220b-current-shell") || "",
      r220b_shell_binding: document.documentElement.getAttribute("data-r220b-shell-layer-slot-ownership-binding") || document.body?.getAttribute("data-r220b-shell-layer-slot-ownership-binding") || "",
      derived_v1_polish: document.documentElement.getAttribute("data-1013v-v1-r97b-polish") === "true",
      has_ownership_map: Boolean(window.__R220B_SHELL_SLOT_OWNERSHIP_MAP__),
      has_resolve_shell_layer: typeof window.resolveShellLayer === "function",
      has_resolve_render_slot: typeof window.resolveRenderSlot === "function",
      shell_layers: {
        app_shell: layer("app-shell"),
        workspace_shell: layer("workspace-shell"),
        render_surface: layer("render-surface"),
        lesson_content_renderer: layer("lesson-content-renderer"),
        right_rail: layer("right-rail"),
        bottom_xiaojiao: layer("bottom-xiaojiao")
      },
      render_slots: {
        app_topbar: slot("app-topbar"),
        render_stage: slot("render-stage"),
        active_render_layer: slot("active-render-layer"),
        left_unit_tree: slot("left-unit-tree"),
        lesson_body: slot("lesson-body"),
        teaching_process: slot("teaching-process"),
        right_rail: slot("right-rail"),
        bottom_xiaojiao: slot("bottom-xiaojiao")
      },
      visual_weight_rects: {
        left_unit_tree: rect(document.querySelector(".nb-panel")),
        lesson_body: rect(document.querySelector(".nb-workspace")),
        right_rail: rect(document.querySelector(".courseware-rail")),
        bottom_xiaojiao: rect(document.querySelector(".xiaobei-chat-entry")),
        status_strip: rect(document.querySelector(".status-strip"))
      },
      forbidden_visible_terms: forbidden,
      body_text_length: visibleText.length,
      body_text_sample: visibleText.slice(0, 1400)
    };
  })()`);
  const metrics = metricsResult.result.value;
  const screenshotResult = await client.send("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
    captureBeyondViewport: true
  });
  const screenshotPath = path.join(OUT_DIR, item.screenshot);
  fs.writeFileSync(screenshotPath, Buffer.from(screenshotResult.data, "base64"));
  const screenshotSize = pngSize(screenshotPath);
  const shellLayersFound = Object.values(metrics.shell_layers).every((entry) => entry.found);
  const renderSlotsFound = Object.values(metrics.render_slots).every((entry) => entry.found);
  const teacherTermsClean = item.require_teacher_terms_clean ? metrics.forbidden_visible_terms.length === 0 : true;
  return {
    ...item,
    url,
    screenshot_bytes: fs.statSync(screenshotPath).size,
    screenshot_dimensions: screenshotSize,
    dom_metrics: metrics,
    pass: metrics.current_shell === "R97B" &&
      metrics.r220b_shell_binding === "true" &&
      metrics.has_ownership_map === true &&
      metrics.has_resolve_shell_layer === true &&
      metrics.has_resolve_render_slot === true &&
      shellLayersFound &&
      renderSlotsFound &&
      teacherTermsClean &&
      fs.statSync(screenshotPath).size > 25000
  };
}

async function main() {
  ensureDir(SCREENSHOT_DIR);
  const staticServer = await startStaticServer();
  const staticPort = staticServer.address().port;
  const browserPort = await getFreePort();
  const profileDir = path.join(OUT_DIR, ".edge-profile");
  fs.rmSync(profileDir, { recursive: true, force: true });
  const edge = spawn(EDGE, [
    "--headless=new",
    `--remote-debugging-port=${browserPort}`,
    `--user-data-dir=${profileDir}`,
    "--disable-gpu",
    "--disable-extensions",
    "--no-first-run",
    "about:blank"
  ], { stdio: "ignore" });

  const manifest = {
    stage: "1013V_VISUAL_SYSTEM_POLISH_LINE",
    phase: "V1_R97B_VISUAL_BASELINE_AND_SHELL_TOKENS",
    current_visual_baseline: "R97B",
    source_r97b_modified: false,
    started_at: new Date().toISOString(),
    viewport: { width: 1600, height: 1000, device_scale_factor: 1 },
    cases: []
  };

  let client = null;
  try {
    await waitForDebugger(browserPort);
    const target = await requestJson(`http://127.0.0.1:${browserPort}/json/new?${encodeURIComponent("about:blank")}`, "PUT");
    client = new CDPClient(target.webSocketDebuggerUrl);
    await client.open();
    await client.send("Page.enable");
    await client.send("Runtime.enable");
    await client.send("Emulation.setDeviceMetricsOverride", {
      width: 1600,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: false
    });
    for (const item of CASES) {
      manifest.cases.push(await captureCase(client, staticPort, item));
    }
  } finally {
    if (client) client.close();
    staticServer.close();
    try { edge.kill(); } catch (_) {}
    await sleep(700);
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch (_) {}
  }

  manifest.ended_at = new Date().toISOString();
  manifest.pass = manifest.cases.every((item) => item.pass === true);
  fs.writeFileSync(path.join(OUT_DIR, "screenshot_manifest.json"), JSON.stringify(manifest, null, 2), "utf8");
  fs.writeFileSync(path.join(OUT_DIR, "visual_smoke_result.json"), JSON.stringify({
    stage: manifest.stage,
    phase: manifest.phase,
    current_visual_baseline: manifest.current_visual_baseline,
    visual_smoke_completed: true,
    case_count: manifest.cases.length,
    fail_count: manifest.cases.filter((item) => item.pass !== true).length,
    generated_files: manifest.cases.map((item) => item.screenshot)
  }, null, 2), "utf8");
  console.log(JSON.stringify(manifest, null, 2));
  if (!manifest.pass) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
