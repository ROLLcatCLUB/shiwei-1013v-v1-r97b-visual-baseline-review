const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..", "..", "..", "..");
const OUT_DIR = path.resolve(__dirname, "..");
const SOURCE_REL = "outputs/PREP_ROOM_RENDER_CANVAS_DEEPEN_V1/1013R_R97B_TEACHER_SHELL_EXPERIENCE_POLISH_AND_STALE_CONTENT_CLEANUP/r97b_clean_shell_context_preview.html";
const TARGET_REL = "r97b_v1_polish_preview.html";
const TARGET_PATH = path.join(OUT_DIR, TARGET_REL);

const VISUAL_CSS = `
<!-- 1013V_V1: R97B visual baseline token + weight polish. Derived preview only. -->
<style id="style-1013V-V1-r97b-visual-baseline-polish">
  html[data-1013v-v1-r97b-polish="true"] {
    --v1-paper: #fffdf8;
    --v1-paper-soft: #f7f7f1;
    --v1-ink: #1f2925;
    --v1-muted: #68766f;
    --v1-hairline: #dfe6df;
    --v1-green: #2f7668;
    --v1-green-deep: #24584f;
    --v1-blue: #3f6485;
    --v1-amber: #b8752a;
    --v1-radius-sm: 8px;
    --v1-radius-md: 10px;
    --v1-shadow-low: 0 8px 22px rgba(38, 58, 44, 0.08);
    --v1-shadow-paper: 0 18px 36px rgba(39, 50, 43, 0.10);
    --v1-reading-width: 760px;
  }

  html[data-1013v-v1-r97b-polish="true"] body {
    color: var(--v1-ink);
    background: #f4f6f2;
  }

  html[data-1013v-v1-r97b-polish="true"] .topbar {
    min-height: 62px;
    border-bottom-color: rgba(36, 88, 79, 0.12);
    background: rgba(255, 255, 250, 0.94);
  }

  html[data-1013v-v1-r97b-polish="true"] .context-bar {
    min-height: 60px;
    background: linear-gradient(180deg, rgba(255,255,250,0.96), rgba(247,249,243,0.96));
    border-bottom-color: rgba(36, 88, 79, 0.10);
  }

  html[data-1013v-v1-r97b-polish="true"] .context-title {
    font-size: 23px;
    font-weight: 850;
    color: var(--v1-green-deep);
  }

  html[data-1013v-v1-r97b-polish="true"] .prep-render-canvas {
    background:
      linear-gradient(90deg, rgba(47, 118, 104, 0.035) 1px, transparent 1px),
      linear-gradient(0deg, rgba(47, 118, 104, 0.035) 1px, transparent 1px),
      #f7f8f3;
    background-size: 30px 30px, 30px 30px, auto;
  }

  html[data-1013v-v1-r97b-polish="true"] .ai-tool-strip {
    min-height: 52px;
    background: rgba(255, 255, 250, 0.88);
    border-bottom-color: rgba(47, 118, 104, 0.10);
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-scene {
    gap: 16px;
    padding: 16px 10px 22px;
    background:
      linear-gradient(90deg, rgba(47, 118, 104, 0.035) 1px, transparent 1px),
      linear-gradient(0deg, rgba(47, 118, 104, 0.035) 1px, transparent 1px),
      rgba(247, 248, 243, 0.88);
    background-size: 30px 30px, 30px 30px, auto;
    border-radius: var(--v1-radius-sm);
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-binder {
    grid-template-columns: minmax(224px, 0.24fr) 32px minmax(680px, 1.08fr);
    align-items: stretch;
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-scene::before {
    left: 278px;
    width: 20px;
    opacity: 0.62;
    box-shadow: 8px 0 14px rgba(38, 58, 44, 0.08), inset 0 0 0 1px rgba(65, 77, 68, 0.08);
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-scene::after,
  html[data-1013v-v1-r97b-polish="true"] .nb-panel::after {
    opacity: 0.42;
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-panel {
    padding: 18px 14px;
    margin-right: 0;
    background: linear-gradient(135deg, rgba(255,255,252,0.84), rgba(247,249,244,0.74));
    border-color: rgba(47, 118, 104, 0.16);
    box-shadow: 8px 0 18px rgba(38, 58, 44, 0.06), var(--v1-shadow-low);
    opacity: 0.88;
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-cover {
    background: linear-gradient(135deg, rgba(234, 244, 238, 0.78), rgba(255, 253, 246, 0.76));
    border-color: rgba(47, 118, 104, 0.14);
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-cover-title {
    font-size: 18px;
    line-height: 1.28;
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-tree-button,
  html[data-1013v-v1-r97b-polish="true"] .nb-tree-item {
    color: rgba(31, 41, 37, 0.74);
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-tree-button.active {
    background: rgba(47, 118, 104, 0.09);
    box-shadow: inset 3px 0 0 var(--v1-green), 0 3px 10px rgba(38, 58, 44, 0.08);
    color: var(--v1-green-deep);
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-workspace {
    max-width: var(--v1-reading-width);
    padding: 34px 42px 32px 52px;
    background:
      linear-gradient(90deg, rgba(47, 118, 104, 0.16) 0 1px, transparent 1px) 44px 0 / 100% 100% no-repeat,
      linear-gradient(135deg, rgba(255, 254, 249, 0.99), rgba(255, 253, 246, 0.98));
    border-color: rgba(47, 118, 104, 0.16);
    box-shadow: var(--v1-shadow-paper);
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-title {
    font-size: 30px;
    line-height: 1.18;
    color: #1c2924;
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-kicker {
    color: var(--v1-green);
    font-weight: 760;
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-state-bar {
    margin: 14px 0 22px;
    padding: 8px 0 12px;
    border-top: 1px solid rgba(47, 118, 104, 0.10);
    border-bottom: 1px solid rgba(47, 118, 104, 0.10);
  }

  html[data-1013v-v1-r97b-polish="true"] .state-tag,
  html[data-1013v-v1-r97b-polish="true"] .quiet-tag,
  html[data-1013v-v1-r97b-polish="true"] .source-tag,
  html[data-1013v-v1-r97b-polish="true"] .nb-status-light {
    border-color: rgba(47, 118, 104, 0.14);
    background: rgba(47, 118, 104, 0.06);
    color: rgba(31, 41, 37, 0.62);
    font-weight: 620;
  }

  html[data-1013v-v1-r97b-polish="true"] .node-action.secondary,
  html[data-1013v-v1-r97b-polish="true"] .nb-mode-btn {
    background: rgba(255, 255, 252, 0.72);
    border-color: rgba(47, 118, 104, 0.18);
    color: rgba(31, 41, 37, 0.68);
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-doc-section {
    padding: 20px 0 24px;
    border-bottom-color: rgba(47, 118, 104, 0.13);
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-doc-section h3,
  html[data-1013v-v1-r97b-polish="true"] .nb-section-title {
    color: #1f2925;
    font-size: 20px;
    font-weight: 830;
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-doc-section p,
  html[data-1013v-v1-r97b-polish="true"] .nb-readable-process p,
  html[data-1013v-v1-r97b-polish="true"] .nb-section-body {
    color: rgba(31, 41, 37, 0.88);
    font-size: 16px;
    line-height: 1.9;
  }

  html[data-1013v-v1-r97b-polish="true"] .nb-doc-section .node-action,
  html[data-1013v-v1-r97b-polish="true"] .nb-section-actions,
  html[data-1013v-v1-r97b-polish="true"] .nb-source-row,
  html[data-1013v-v1-r97b-polish="true"] .nb-trace-card {
    opacity: 0.72;
  }

  html[data-1013v-v1-r97b-polish="true"] .courseware-rail.is-light-preview {
    background: rgba(255, 254, 249, 0.88);
    border-color: rgba(63, 100, 133, 0.18);
    box-shadow: var(--v1-shadow-low);
  }

  html[data-1013v-v1-r97b-polish="true"] .courseware-rail-title {
    color: var(--v1-blue);
  }

  html[data-1013v-v1-r97b-polish="true"] .courseware-current-link,
  html[data-1013v-v1-r97b-polish="true"] .courseware-screen-card,
  html[data-1013v-v1-r97b-polish="true"] .courseware-screen-mini {
    background: rgba(255, 255, 252, 0.78);
    border-color: rgba(63, 100, 133, 0.14);
  }

  html[data-1013v-v1-r97b-polish="true"] .courseware-current-link p,
  html[data-1013v-v1-r97b-polish="true"] .courseware-screen-card p,
  html[data-1013v-v1-r97b-polish="true"] .courseware-screen-mini p {
    color: rgba(31, 41, 37, 0.66);
    line-height: 1.5;
  }

  html[data-1013v-v1-r97b-polish="true"] .xiaobei-chat-entry {
    position: sticky;
    bottom: 0;
    z-index: 8;
    height: 70px;
    grid-template-columns: 108px minmax(0, 1fr);
    background: rgba(248, 251, 245, 0.94);
    backdrop-filter: blur(10px);
    border-top-color: rgba(47, 118, 104, 0.14);
    box-shadow: 0 -8px 24px rgba(38, 58, 44, 0.06);
  }

  html[data-1013v-v1-r97b-polish="true"] .xiaobei-chat-entry > .chat-agent {
    opacity: 0.78;
  }

  html[data-1013v-v1-r97b-polish="true"] .chat-input-shell {
    border-color: rgba(47, 118, 104, 0.18);
    box-shadow: 0 6px 18px rgba(38, 58, 44, 0.06);
  }

  html[data-1013v-v1-r97b-polish="true"] .chat-input::placeholder {
    color: rgba(31, 41, 37, 0.46);
  }

  html[data-1013v-v1-r97b-polish="true"] .status-strip {
    display: none !important;
  }

  html[data-1013v-v1-r97b-polish="true"] .r97a3-bottom-context,
  html[data-1013v-v1-r97b-polish="true"] .r97b-bottom-context,
  html[data-1013v-v1-r97b-polish="true"] .r35-product-panel[data-shiwei-product-retained="true"],
  html[data-1013v-v1-r97b-polish="true"] [data-r104c-bottom-context] {
    display: none !important;
  }

  html[data-1013v-v1-r97b-polish="true"] [data-1013v-v1-hidden-debug="true"] {
    display: none !important;
  }

  @media (max-width: 1180px) {
    html[data-1013v-v1-r97b-polish="true"] .nb-binder {
      grid-template-columns: 1fr;
    }
    html[data-1013v-v1-r97b-polish="true"] .nb-workspace {
      max-width: none;
    }
  }
</style>
`;

const VISUAL_JS = `
<script id="script-1013V-V1-r97b-teacher-facing-copy-polish">
(function () {
  const html = document.documentElement;
  html.setAttribute("data-1013v-v1-r97b-polish", "true");
  html.setAttribute("data-r220b-current-shell", html.getAttribute("data-r220b-current-shell") || document.body.getAttribute("data-r220b-current-shell") || "R97B");
  document.body.setAttribute("data-1013v-v1-r97b-polish", "teacher-default");
  document.body.setAttribute("data-1013v-v1-derived-preview", "true");

  const replacements = new Map([
    ["preview only", "待教师确认"],
    ["static only", "静态审阅"],
    ["formal_apply_allowed=false", "确认前不写回"],
    ["formal_apply=false", "确认前不写回"],
    ["preview_only=true", "候选预览"],
    ["affected_fields", "影响字段"],
    ["downstream_dirty_fields", "下游待确认"],
    ["preview_delta", "预览变化"]
  ]);

  function replaceText(node) {
    let text = node.nodeValue;
    for (const [from, to] of replacements) {
      text = text.split(from).join(to);
    }
    if (text !== node.nodeValue) node.nodeValue = text;
  }

  function scrubVisibleEngineeringWords(root) {
    const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest("script, style, template")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(replaceText);
  }

  function polishRightRail() {
    const rail = document.querySelector(".courseware-rail");
    if (!rail) return;
    const title = rail.querySelector(".courseware-rail-title");
    if (title && title.textContent.trim() === "大屏草稿") title.textContent = "下游影响预览";
    const summary = rail.querySelector(".courseware-rail-summary");
    if (summary) summary.setAttribute("aria-label", "课堂联动与课件草稿摘要");
  }

  function polishComposer() {
    const input = document.querySelector(".chat-input");
    if (input) input.setAttribute("placeholder", "告诉小教你要推进哪一步");
    const upload = document.querySelector("#chatUploadBtn");
    if (upload) upload.setAttribute("aria-label", "上传资料给小教");
    const send = document.querySelector("#chatSendBtn");
    if (send) send.textContent = "发送";
  }

  function hideAuditDebugStrip() {
    document.querySelectorAll(".status-strip, .r97a3-bottom-context, .r97b-bottom-context, .r35-product-panel[data-shiwei-product-retained='true'], [data-r104c-bottom-context]").forEach((node) => {
      node.setAttribute("data-1013v-v1-hidden-debug", "true");
      node.setAttribute("aria-hidden", "true");
    });
  }

  function run() {
    if (typeof window.__R220B_BIND_SHELL_LAYER_MARKERS__ === "function") {
      window.__R220B_BIND_SHELL_LAYER_MARKERS__();
    }
    polishRightRail();
    polishComposer();
    hideAuditDebugStrip();
    scrubVisibleEngineeringWords(document.body);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }
  window.setTimeout(run, 0);
  window.setTimeout(run, 500);
})();
</script>
`;

function main() {
  const source = path.join(ROOT, SOURCE_REL);
  if (!fs.existsSync(source)) {
    throw new Error(`missing R97B source: ${source}`);
  }
  let html = fs.readFileSync(source, "utf8");
  if (!html.includes("data-r220b-current-shell=\"R97B\"")) {
    throw new Error("source is not the controlled R97B shell");
  }
  if (!html.includes("script-1013R-R220B-shell-layer-slot-resolver-runtime")) {
    throw new Error("source is missing the R220B shell resolver contract");
  }
  if (!html.includes("</head>") || !html.includes("</body>")) {
    throw new Error("source html missing head/body close tags");
  }
  html = html.replace("</head>", `${VISUAL_CSS}\n</head>`);
  html = html.replace("</body>", `${VISUAL_JS}\n</body>`);
  fs.writeFileSync(TARGET_PATH, html, "utf8");
  const sourceHash = crypto.createHash("sha256").update(fs.readFileSync(source)).digest("hex").toUpperCase();
  const targetHash = crypto.createHash("sha256").update(fs.readFileSync(TARGET_PATH)).digest("hex").toUpperCase();
  const result = {
    stage: "1013V_V1_R97B_VISUAL_BASELINE_AND_SHELL_TOKENS",
    source: SOURCE_REL,
    target: `outputs/1013V_VISUAL_SYSTEM_POLISH_LINE/V1_R97B_VISUAL_BASELINE_AND_SHELL_TOKENS/${TARGET_REL}`,
    source_modified: false,
    derived_preview_created: true,
    injected_style_id: "style-1013V-V1-r97b-visual-baseline-polish",
    injected_script_id: "script-1013V-V1-r97b-teacher-facing-copy-polish",
    source_sha256: sourceHash,
    target_sha256: targetHash,
    bytes: fs.statSync(TARGET_PATH).size
  };
  fs.writeFileSync(path.join(OUT_DIR, "r97b_v1_polish_build_result.json"), JSON.stringify(result, null, 2), "utf8");
  console.log(JSON.stringify(result, null, 2));
}

main();
