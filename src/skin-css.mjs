const DEFAULT_COLORS = {
  accent: "#24c9d7",
  secondary: "#ef8fd3",
  surface: "#f7fbff",
  text: "#17344f",
};

function color(value, fallback) {
  const result = value ?? fallback;
  if (!/^#[0-9a-f]{3,8}$/i.test(result)) throw new Error(`无效主题颜色：${result}`);
  return result;
}

function copy(value, fallback = "") {
  return JSON.stringify(typeof value === "string" ? value : fallback);
}

function darkSurface(value) {
  const match = /^#([0-9a-f]{6})$/i.exec(value ?? "");
  if (!match) return false;
  const packed = Number.parseInt(match[1], 16);
  const red = (packed >> 16) & 255;
  const green = (packed >> 8) & 255;
  const blue = packed & 255;
  return (red * 0.2126 + green * 0.7152 + blue * 0.0722) < 118;
}

const DATA_URL = /^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/=]+$/i;
const FONT_DATA_URL = /^data:font\/(?:woff2|woff|ttf|otf);base64,[a-z0-9+/=]+$/i;

export function buildSkinCss({
  theme,
  heroDataUrl,
  courtDataUrl = null,
  logoDataUrl = null,
  polaroidDataUrl = null,
  bodyFontDataUrl = null,
  scriptFontDataUrl = null,
}) {
  if (!DATA_URL.test(heroDataUrl)) {
    throw new Error("hero 必须是本地 PNG、JPEG 或 WebP 数据");
  }
  if (logoDataUrl !== null && !DATA_URL.test(logoDataUrl)) {
    throw new Error("logo 必须是本地 PNG、JPEG 或 WebP 数据");
  }
  if (courtDataUrl !== null && !DATA_URL.test(courtDataUrl)) {
    throw new Error("court must be a local PNG, JPEG, or WebP image");
  }
  if (polaroidDataUrl !== null && !DATA_URL.test(polaroidDataUrl)) {
    throw new Error("polaroid 必须是本地 PNG、JPEG 或 WebP 数据");
  }
  if (bodyFontDataUrl !== null && !FONT_DATA_URL.test(bodyFontDataUrl)) {
    throw new Error("body font must be a local WOFF2, WOFF, TTF, or OTF font");
  }
  if (scriptFontDataUrl !== null && !FONT_DATA_URL.test(scriptFontDataUrl)) {
    throw new Error("script font must be a local WOFF2, WOFF, TTF, or OTF font");
  }
  const colors = {
    accent: color(theme.colors?.accent, DEFAULT_COLORS.accent),
    secondary: color(theme.colors?.secondary, DEFAULT_COLORS.secondary),
    surface: color(theme.colors?.surface, DEFAULT_COLORS.surface),
    text: color(theme.colors?.text, DEFAULT_COLORS.text),
  };
  const id = String(theme.id ?? "custom").replace(/[^a-z0-9_-]/gi, "");
  const isDark = darkSurface(colors.surface);
  const isAnt = id === "anthony-edwards-ant-05";
  const titleShadow = isDark ? "0 3px 16px rgba(0, 0, 0, 0.86)" : "0 2px 10px white";

  return `/* HEIGE_CODEX_SKIN:${id} */
${bodyFontDataUrl === null ? "" : `@font-face {
  font-family: "ANT Smiley Sans";
  src: url(${JSON.stringify(bodyFontDataUrl)}) format("woff2");
  font-display: swap;
}`}
${scriptFontDataUrl === null ? "" : `@font-face {
  font-family: "ANT Purple Rain";
  src: url(${JSON.stringify(scriptFontDataUrl)}) format("opentype");
  font-display: swap;
}`}
:root[data-codex-window-type="electron"] {
  color-scheme: ${isDark ? "dark" : "light"} !important;
  --heige-accent: ${colors.accent};
  --heige-secondary: ${colors.secondary};
  --heige-surface: ${colors.surface};
  --heige-text: ${colors.text};
  --color-background-surface: color-mix(in srgb, var(--heige-surface) 90%, transparent) !important;
  --color-background-panel: color-mix(in srgb, var(--heige-surface) 94%, transparent) !important;
  --color-background-button-primary: var(--heige-accent) !important;
  --color-text-foreground: var(--heige-text) !important;
  --color-border: color-mix(in srgb, var(--heige-accent) 45%, transparent) !important;
}

#root {
  color: var(--heige-text) !important;
  background:
    linear-gradient(90deg, color-mix(in srgb, var(--heige-surface) 96%, transparent) 0 22%, transparent 46%),
    linear-gradient(180deg, transparent 0 45%, color-mix(in srgb, var(--heige-surface) 78%, transparent) 78% 100%),
    url(${JSON.stringify(heroDataUrl)}) right center / cover no-repeat fixed !important;
}

#root::before {
  position: fixed;
  z-index: 20;
  top: 76px;
  left: max(380px, 24vw);
  content: ${copy(theme.copy?.brand)};
  color: var(--heige-accent);
  font: 800 clamp(16px, 2vw, 30px)/1.2 ui-rounded, system-ui;
  text-shadow: ${titleShadow};
  pointer-events: none;
}

#root::after {
  position: fixed;
  z-index: 20;
  top: 120px;
  left: max(380px, 24vw);
  max-width: 42vw;
  content: ${copy(theme.copy?.headline)};
  color: var(--heige-text);
  font: 750 clamp(18px, 2.7vw, 42px)/1.15 ui-rounded, system-ui;
  text-shadow: ${titleShadow};
  pointer-events: none;
}

.app-shell-left-panel {
  background: color-mix(in srgb, var(--heige-surface) 88%, transparent) !important;
  border-right: 1px solid color-mix(in srgb, var(--heige-accent) 45%, transparent) !important;
  backdrop-filter: blur(20px) saturate(1.12);
}

.main-surface,
.browser-main-surface {
  background: linear-gradient(180deg, transparent 0 40%, color-mix(in srgb, var(--heige-surface) 74%, transparent) 100%) !important;
}

.composer-surface-chrome,
[data-user-message-bubble],
[data-local-conversation-final-assistant],
[data-codex-approval-surface] {
  color: var(--heige-text) !important;
  border-color: color-mix(in srgb, var(--heige-accent) 48%, transparent) !important;
  background: color-mix(in srgb, var(--heige-surface) 88%, transparent) !important;
  box-shadow: 0 8px 24px color-mix(in srgb, var(--heige-accent) 18%, transparent) !important;
  backdrop-filter: blur(18px) saturate(1.08);
}

[data-app-action-sidebar-thread-active="true"] {
  background: linear-gradient(90deg, color-mix(in srgb, var(--heige-accent) 22%, transparent), color-mix(in srgb, var(--heige-secondary) 16%, transparent)) !important;
}
${logoDataUrl === null ? "" : `
/* 侧栏工作区标题换品牌 Logo，按钮仍可点开模式切换 */
.app-shell-left-panel button[aria-haspopup="menu"][aria-label*="ChatGPT"] {
  background: url(${JSON.stringify(logoDataUrl)}) left center / contain no-repeat !important;
  width: 214px;
  height: 78px !important;
  margin: 4px 0 0;
}
.app-shell-left-panel button[aria-haspopup="menu"][aria-label*="ChatGPT"] > span,
.app-shell-left-panel button[aria-haspopup="menu"][aria-label*="ChatGPT"] > svg {
  visibility: hidden;
}
`}${polaroidDataUrl === null ? "" : `
/* 右下角拍立得挂件，点击穿透 */
body::after {
  content: "";
  position: fixed;
  right: 20px;
  bottom: 24px;
  width: 200px;
  height: 300px;
  background: url(${JSON.stringify(polaroidDataUrl)}) center / contain no-repeat;
  pointer-events: none;
  z-index: 15;
  filter: drop-shadow(0 12px 26px color-mix(in srgb, var(--heige-text) 24%, transparent));
}
`}${isAnt ? `
/* ANT 05: crisp action photography + premium maple-court treatment */
html[data-heige-codex-skin="anthony-edwards-ant-05"] {
  --heige-accent: #c7a468;
  --heige-secondary: #7897ad;
  --color-border: rgba(139,165,184,0.24) !important;
  --color-border-light: rgba(193,210,222,0.07) !important;
  --color-border-heavy: rgba(189,205,216,0.18) !important;
  --color-border-focus: rgba(199,164,104,0.72) !important;
  --color-background-button-primary: #c7a468 !important;
  --color-text-on-accent: #071522 !important;
  --color-background-accent: rgba(104,76,131,0.2) !important;
  --color-background-accent-hover: rgba(120,88,149,0.25) !important;
  --color-background-accent-active: rgba(134,98,163,0.3) !important;
  --color-text-accent: #d8c3e8 !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] #root {
  isolation: isolate;
  background:
    linear-gradient(90deg, rgba(4,15,26,0.18) 0 19%, rgba(4,15,26,0.1) 37%, rgba(4,15,26,0.04) 57%, transparent 73%),
    linear-gradient(180deg, rgba(4,13,22,0.12) 0 62%, rgba(4,13,22,0.36) 100%),
    url(${JSON.stringify(courtDataUrl)}) 65% 52% / 245% auto no-repeat fixed !important;
  background-attachment: fixed !important;
  font-family: "ANT Smiley Sans", "Microsoft YaHei UI", "Segoe UI", sans-serif !important;
  font-feature-settings: "calt" 1, "case" 1, "tnum" 1;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] #root::before {
  content: "";
  position: fixed;
  z-index: 0;
  inset: 0;
  max-width: none;
  background: url(${JSON.stringify(heroDataUrl)}) right 42% / cover no-repeat fixed;
  opacity: 1;
  filter: saturate(1.1) contrast(1.05) brightness(1.14);
  -webkit-mask-image:
    radial-gradient(ellipse 28% 68% at 44% 29%, black 0 39%, rgba(0,0,0,0.82) 54%, transparent 76%),
    linear-gradient(90deg, transparent 0 22%, rgba(0,0,0,0.48) 36%, rgba(0,0,0,0.88) 49%, black 60% 100%);
  mask-image:
    radial-gradient(ellipse 28% 68% at 44% 29%, black 0 39%, rgba(0,0,0,0.82) 54%, transparent 76%),
    linear-gradient(90deg, transparent 0 22%, rgba(0,0,0,0.48) 36%, rgba(0,0,0,0.88) 49%, black 60% 100%);
  pointer-events: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] #root::after {
  content: "";
  position: fixed;
  z-index: 0;
  inset: 0;
  max-width: none;
  background:
    radial-gradient(ellipse at 73% 5%, rgba(255,255,255,0.12), transparent 25%),
    radial-gradient(circle at 18% 20%, rgba(111,75,142,0.16), transparent 27%),
    radial-gradient(circle at 48% 100%, rgba(201,157,91,0.12), transparent 34%),
    linear-gradient(90deg, rgba(255,219,166,0.18) 0, rgba(255,228,185,0.09) 30%, transparent 60%),
    linear-gradient(180deg, transparent 0 68%, rgba(3,12,21,0.42) 100%);
  opacity: 0.72;
  pointer-events: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] #root > * {
  position: relative;
  z-index: 1;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"]::before {
  content: "MIN   05     //     ANT MODE";
  position: fixed;
  z-index: 2147481200;
  top: 92px;
  right: 34px;
  padding: 10px 14px 10px 18px;
  color: rgba(242, 247, 251, 0.88);
  border: 1px solid rgba(120, 190, 32, 0.42);
  border-left: 4px solid #c7a468;
  border-radius: 10px;
  background: rgba(7, 24, 39, 0.72);
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.38);
  backdrop-filter: blur(12px) saturate(1.2);
  font: 800 10px/1.2 ui-monospace, "Cascadia Code", monospace;
  letter-spacing: 0.2em;
  pointer-events: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"]::after {
  content: "1";
  position: fixed;
  z-index: 18;
  right: 3.5vw;
  top: 13vh;
  color: rgba(242, 247, 251, 0.1);
  font: 950 clamp(120px, 24vw, 430px)/0.72 "Arial Black", Impact, sans-serif;
  letter-spacing: -0.12em;
  text-shadow: 0 0 70px rgba(35, 97, 146, 0.3);
  pointer-events: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] body::before {
  content: "";
  position: fixed;
  z-index: 22;
  left: 23vw;
  bottom: -10vh;
  width: 52vw;
  height: 33vh;
  border: 2px solid rgba(242, 247, 251, 0.2);
  border-radius: 50% 50% 0 0;
  box-shadow: inset 0 0 0 2px rgba(120, 190, 32, 0.08), 0 0 70px rgba(120, 190, 32, 0.08);
  transform: perspective(760px) rotateX(58deg) rotateZ(-4deg);
  pointer-events: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] body::after {
  right: 34px;
  bottom: 34px;
  width: 146px;
  height: 218px;
  border: 9px solid #f3f1e8;
  border-bottom-width: 38px;
  border-radius: 3px;
  background-size: cover;
  background-position: center top;
  transform: rotate(4deg);
  opacity: 0.9;
  z-index: 2147481100;
  box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .app-shell-left-panel {
  background:
    radial-gradient(circle at 27% 5%, rgba(106,76,139,0.3), transparent 29%),
    radial-gradient(circle at 3% 88%, rgba(190,141,75,0.13), transparent 27%),
    linear-gradient(145deg, rgba(7,25,39,0.93), rgba(14,19,36,0.88) 62%, rgba(25,17,35,0.84)),
    repeating-linear-gradient(135deg, rgba(187,205,217,0.035) 0 1px, transparent 1px 8px) !important;
  backdrop-filter: blur(14px) saturate(1.16);
  box-shadow: 16px 0 52px rgba(0,0,0,0.34), inset -1px 0 rgba(139,165,184,0.2), inset 0 1px rgba(255,255,255,0.04);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .main-surface,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .browser-main-surface {
  background:
    linear-gradient(90deg, rgba(4,15,26,0.03) 0 25%, rgba(4,15,26,0.01) 42%, transparent 62%) !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome,
html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-user-message-bubble],
html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-local-conversation-final-assistant] {
  color: #f2f7fb !important;
  background:
    radial-gradient(circle at 94% 4%, rgba(119,82,149,0.2), transparent 34%),
    radial-gradient(circle at 4% 100%, rgba(184,134,72,0.1), transparent 28%),
    linear-gradient(115deg, rgba(7,26,40,0.84), rgba(17,21,39,0.78) 64%, rgba(31,22,39,0.68)) !important;
  border: 1px solid rgba(157,180,197,0.18) !important;
  box-shadow: 0 18px 46px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.07), inset 1px 0 rgba(199,164,104,0.08) !important;
  backdrop-filter: blur(10px) saturate(1.12);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-user-message-bubble] {
  background:
    radial-gradient(circle at 92% 8%, rgba(130,92,160,0.2), transparent 38%),
    linear-gradient(135deg, rgba(16,45,63,0.85), rgba(28,29,52,0.78)) !important;
  border-color: rgba(171,190,203,0.2) !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] #root button,
html[data-heige-codex-skin="anthony-edwards-ant-05"] #root [role="button"],
html[data-heige-codex-skin="anthony-edwards-ant-05"] #root input,
html[data-heige-codex-skin="anthony-edwards-ant-05"] #root textarea,
html[data-heige-codex-skin="anthony-edwards-ant-05"] #root h1,
html[data-heige-codex-skin="anthony-edwards-ant-05"] #root h2,
html[data-heige-codex-skin="anthony-edwards-ant-05"] #root h3 {
  font-family: "ANT Smiley Sans", "Microsoft YaHei UI", "Segoe UI", sans-serif !important;
  font-feature-settings: "calt" 1, "case" 1, "tnum" 1;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] #root p,
html[data-heige-codex-skin="anthony-edwards-ant-05"] #root li,
html[data-heige-codex-skin="anthony-edwards-ant-05"] #root span:not(.font-mono) {
  font-family: "ANT Smiley Sans", "Microsoft YaHei UI", "Segoe UI", sans-serif;
  font-feature-settings: "calt" 1, "case" 1, "tnum" 1;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] #root code,
html[data-heige-codex-skin="anthony-edwards-ant-05"] #root pre,
html[data-heige-codex-skin="anthony-edwards-ant-05"] #root .font-mono {
  font-family: "Cascadia Code", "JetBrains Mono", Consolas, monospace !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] button[aria-label^="切换模式"] {
  width: 230px !important;
  height: 62px !important;
  margin-left: -7px !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: url(${JSON.stringify(logoDataUrl)}) left center / contain no-repeat !important;
  box-shadow: none !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] button[aria-label^="切换模式"] > span,
html[data-heige-codex-skin="anthony-edwards-ant-05"] button[aria-label^="切换模式"] > svg {
  visibility: hidden !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .app-shell-left-panel button[aria-haspopup="menu"][aria-label*="ChatGPT"],
html[data-heige-codex-skin="anthony-edwards-ant-05"] button[aria-label^="切换模式"] {
  position: relative !important;
  isolation: isolate;
  width: 230px !important;
  height: 66px !important;
  overflow: visible !important;
  background: url(${JSON.stringify(logoDataUrl)}) left center / 78px auto no-repeat !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .app-shell-left-panel button[aria-haspopup="menu"][aria-label*="ChatGPT"]::before,
html[data-heige-codex-skin="anthony-edwards-ant-05"] button[aria-label^="切换模式"]::before {
  content: "Wolves";
  position: absolute;
  z-index: 2;
  left: 78px;
  right: -2px;
  top: 0;
  height: 66px;
  padding-left: 7px;
  color: #eee8ff;
  background: transparent;
  font: 400 45px/47px "ANT Purple Rain", "Segoe Script", cursive;
  letter-spacing: 0.01em;
  text-align: left;
  text-shadow: 0 0 13px rgba(169,118,255,0.64), 2px 2px 0 #5f36a8, 0 5px 14px rgba(0,0,0,0.72);
  visibility: visible !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .app-shell-left-panel button[aria-haspopup="menu"][aria-label*="ChatGPT"]::after,
html[data-heige-codex-skin="anthony-edwards-ant-05"] button[aria-label^="切换模式"]::after {
  content: "Codex";
  position: absolute;
  z-index: 3;
  left: 118px;
  top: 39px;
  color: #b98cff;
  font: 400 27px/1 "ANT Purple Rain", "Segoe Script", cursive;
  letter-spacing: 0.04em;
  text-shadow: 0 0 11px rgba(185,140,255,0.66), 0 4px 11px rgba(0,0,0,0.72);
  visibility: visible !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"]::before,
html[data-heige-codex-skin="anthony-edwards-ant-05"]::after,
html[data-heige-codex-skin="anthony-edwards-ant-05"] body::before {
  content: none;
}

#ant-luxury-decor {
  position: fixed;
  inset: 0;
  z-index: 14;
  overflow: hidden;
  pointer-events: none;
  color: #f2f7fb;
  font-family: "ANT Smiley Sans", "Microsoft YaHei UI", "Segoe UI", sans-serif;
}

#ant-luxury-decor .ant-luxury-grain {
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background:
    radial-gradient(circle at 80% 14%, rgba(118,82,151,0.28), transparent 22%),
    radial-gradient(circle at 35% 92%, rgba(199,164,104,0.24), transparent 26%),
    radial-gradient(rgba(255,255,255,0.5) 0.45px, transparent 0.7px);
  background-size: auto, auto, 7px 7px;
  mask-image: linear-gradient(to right, transparent 0 19%, black 42% 100%);
}

#ant-luxury-decor .ant-luxury-score {
  display: none;
  position: absolute;
  top: 82px;
  right: 30px;
  display: none;
  grid-template-columns: auto auto;
  align-items: center;
  gap: 0 15px;
  min-width: 158px;
  padding: 10px 14px 9px 17px;
  border: 1px solid rgba(223,165,92,0.48);
  border-left: 4px solid #c7a468;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(7,24,39,0.9), rgba(37,72,98,0.72));
  box-shadow: 0 16px 42px rgba(0,0,0,0.38), inset 0 1px rgba(255,255,255,0.08);
  backdrop-filter: blur(16px) saturate(1.25);
}

#ant-luxury-decor .ant-luxury-score span {
  font: 900 12px/1 "ANT Smiley Sans", sans-serif;
  letter-spacing: 0.18em;
}

#ant-luxury-decor .ant-luxury-score b {
  grid-row: span 2;
  font: 950 27px/1 "ANT Smiley Sans", sans-serif;
  color: #c7a468;
}

#ant-luxury-decor .ant-luxury-score i {
  font: 750 9px/1.2 "ANT Smiley Sans", sans-serif;
  color: rgba(242,247,251,0.58);
  letter-spacing: 0.16em;
  font-style: normal;
}

#ant-luxury-decor .ant-luxury-hero {
  position: absolute;
  top: 94px;
  left: max(368px, 23.5vw);
  right: 28px;
  height: 236px;
  overflow: visible;
}

#ant-luxury-decor .ant-luxury-hero::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: min(420px, 43vw);
  height: 214px;
  border-left: 1px solid rgba(255,246,216,0.34);
  border-top: 1px solid rgba(255,246,216,0.18);
  background: linear-gradient(135deg, rgba(7,24,39,0.72), rgba(7,24,39,0.2) 74%, transparent);
  clip-path: polygon(0 0, 100% 0, 77% 100%, 0 100%);
  backdrop-filter: blur(7px) saturate(1.15);
}

#ant-luxury-decor .ant-luxury-kicker {
  position: absolute;
  left: 28px;
  top: 27px;
  color: #c7a468;
  font: 800 11px/1 "ANT Smiley Sans", sans-serif;
  letter-spacing: 0.28em;
}

#ant-luxury-decor .ant-luxury-title {
  position: absolute;
  left: 25px;
  top: 53px;
  font: 400 clamp(44px, 5vw, 82px)/0.78 "ANT Purple Rain", "Segoe Script", cursive;
  letter-spacing: -0.055em;
  text-shadow: 0 10px 30px rgba(0,0,0,0.54);
}

#ant-luxury-decor .ant-luxury-quote {
  position: absolute;
  left: 28px;
  bottom: 30px;
  padding-left: 13px;
  border-left: 3px solid #dfa65f;
  color: rgba(242,247,251,0.7);
  font: 760 12px/1.2 "ANT Smiley Sans", sans-serif;
  letter-spacing: 0.22em;
}

#ant-luxury-decor .ant-luxury-number {
  position: absolute;
  right: 30%;
  top: -45px;
  color: rgba(242,247,251,0.09);
  font: 950 270px/1 "ANT Smiley Sans", sans-serif;
  letter-spacing: -0.12em;
}

#ant-luxury-decor .ant-luxury-cards {
  position: absolute;
  top: 348px;
  left: max(368px, 23.5vw);
  right: 28px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 13px;
  pointer-events: auto;
  -webkit-app-region: no-drag;
}

#ant-luxury-decor .ant-luxury-cards > button {
  position: relative;
  height: 124px;
  padding: 17px 17px;
  appearance: none;
  text-align: left;
  cursor: pointer;
  color: #f2f7fb;
  border: 1px solid rgba(151,185,209,0.25);
  border-radius: 20px;
  background:
    radial-gradient(circle at 90% 8%, rgba(119,82,151,0.2), transparent 31%),
    radial-gradient(circle at 8% 100%, rgba(199,164,104,0.1), transparent 34%),
    linear-gradient(145deg, rgba(10,34,50,0.9), rgba(18,20,38,0.84) 68%, rgba(29,20,37,0.78));
  box-shadow: 0 18px 42px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.06);
  backdrop-filter: blur(18px) saturate(1.08);
  transition: transform 150ms ease, box-shadow 150ms ease, border-color 150ms ease;
}

#ant-luxury-decor .ant-luxury-cards > button:hover,
#ant-luxury-decor .ant-luxury-cards > button:focus-visible {
  transform: translateY(-4px);
  border-color: rgba(199,164,104,0.78);
  box-shadow: 0 24px 50px rgba(0,0,0,0.42), 0 0 0 2px rgba(120,151,173,0.18), inset 0 1px 0 rgba(255,255,255,0.09);
  outline: none;
}

#ant-luxury-decor .ant-luxury-cards > button:active {
  transform: translateY(-1px) scale(0.985);
}

#ant-luxury-decor .ant-luxury-cards > button::before {
  content: "";
  position: absolute;
  z-index: 3;
  left: 50%;
  top: -8px;
  width: 44px;
  height: 16px;
  transform: translateX(-50%);
  background:
    radial-gradient(circle at 50% 50%, #c7a468 0 3px, #182d40 3.5px 6px, transparent 6.5px),
    radial-gradient(ellipse at 22% 50%, transparent 0 5px, rgba(145,173,191,0.58) 5.5px 6.5px, transparent 7px),
    radial-gradient(ellipse at 78% 50%, transparent 0 5px, rgba(119,88,144,0.64) 5.5px 6.5px, transparent 7px);
  filter: drop-shadow(0 3px 5px rgba(0,0,0,0.34));
  pointer-events: none;
}

#ant-luxury-decor .ant-luxury-cards > button::after {
  content: "";
  position: absolute;
  left: 15px;
  right: 15px;
  bottom: 10px;
  height: 2px;
  background: linear-gradient(90deg, #c7a468, #7897ad 52%, #765497 78%, transparent);
}

#ant-luxury-decor .ant-luxury-cards span {
  display: block;
  width: 34px;
  height: 34px;
  margin-bottom: 11px;
  border: 1px solid rgba(199,164,104,0.5);
  border-radius: 50%;
  color: #dceaf3;
  background: linear-gradient(145deg, rgba(199,164,104,0.16), rgba(113,79,143,0.18));
  font: 800 19px/32px "ANT Smiley Sans", sans-serif;
  text-align: center;
}

#ant-luxury-decor .ant-luxury-cards b,
#ant-luxury-decor .ant-luxury-cards small {
  display: block;
}

#ant-luxury-decor .ant-luxury-cards b {
  font: 900 14px/1.2 "ANT Smiley Sans", sans-serif;
  letter-spacing: 0.13em;
}

#ant-luxury-decor .ant-luxury-cards small {
  margin-top: 4px;
  color: rgba(211,225,235,0.58);
  font: 700 9px/1.2 "ANT Smiley Sans", sans-serif;
  letter-spacing: 0.12em;
}

#ant-luxury-decor .ant-luxury-courtmark {
  position: absolute;
  left: 25vw;
  bottom: 4.5vh;
  width: 132px;
  height: 132px;
  border: 2px solid rgba(255,239,205,0.2);
  border-radius: 50%;
  color: rgba(255,239,205,0.14);
  font: 950 45px/128px "ANT Smiley Sans", sans-serif;
  text-align: center;
  transform: rotate(-8deg);
}

#ant-luxury-decor .ant-luxury-sidecopy {
  position: absolute;
  right: 10px;
  top: 47%;
  color: rgba(242,247,251,0.26);
  font: 800 10px/1 "ANT Smiley Sans", sans-serif;
  letter-spacing: 0.28em;
  writing-mode: vertical-rl;
}

#ant-luxury-decor .ant-luxury-sidecopy em {
  margin-top: 14px;
  color: #c7a468;
  font-style: normal;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] body:has([data-turn-key]) #ant-luxury-decor .ant-home-only {
  display: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-app-shell-header-edge-scroll] {
  color: #f2f7fb !important;
  border-bottom: 1px solid rgba(145,169,186,0.18) !important;
  background:
    radial-gradient(circle at 72% 0, rgba(111,78,143,0.2), transparent 34%),
    linear-gradient(90deg, rgba(6,22,35,0.92), rgba(18,21,39,0.88) 62%, rgba(31,22,37,0.8)) !important;
  backdrop-filter: blur(18px) saturate(1.2);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-app-action-sidebar-thread-row],
html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-app-action-sidebar-project-row] {
  border: 1px solid transparent;
  border-radius: 11px;
  transition: border-color .16s, background .16s, transform .16s;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-app-action-sidebar-thread-row]:hover,
html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-app-action-sidebar-project-row]:hover {
  border-color: rgba(199,164,104,0.28);
  background: linear-gradient(90deg, rgba(199,164,104,0.08), rgba(111,79,143,0.09)) !important;
  transform: translateX(2px);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome {
  color: #f2f7fb !important;
  border: 1px solid rgba(145,171,189,0.25) !important;
  border-radius: 18px !important;
  background:
    radial-gradient(circle at 94% 4%, rgba(112,78,143,0.22), transparent 34%),
    radial-gradient(circle at 5% 100%, rgba(199,164,104,0.1), transparent 31%),
    linear-gradient(135deg, rgba(7,27,41,0.92), rgba(17,20,38,0.9) 66%, rgba(29,20,37,0.86)) !important;
  box-shadow: 0 20px 52px rgba(0,0,0,0.36), inset 0 -2px rgba(199,164,104,0.4), inset 0 1px rgba(255,255,255,0.07) !important;
  backdrop-filter: blur(16px) saturate(1.14);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] :is(
  .app-shell-left-panel,
  [data-app-shell-header-edge-scroll],
  .composer-surface-chrome,
  [data-user-message-bubble],
  [data-local-conversation-final-assistant]
) {
  --color-text-foreground: #f2f7fb !important;
  --color-text-muted-foreground: #a7bac9 !important;
  color: #f2f7fb !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] :is(
  .app-shell-left-panel,
  [data-app-shell-header-edge-scroll],
  .composer-surface-chrome,
  [data-local-conversation-final-assistant]
) :is(button, svg, [class*="text-token-muted"], [class*="text-token-foreground"]) {
  color: inherit !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-local-conversation-final-assistant] :is(p, li, h1, h2, h3, h4, span:not(.font-mono)) {
  color: #f2f7fb !important;
  text-shadow: 0 1px 2px rgba(0,0,0,0.5);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome :is(input, textarea)::placeholder,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome [data-placeholder]::before,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome [data-placeholder]::after,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome .placeholder::before,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome .placeholder::after {
  color: rgba(214,226,235,0.52) !important;
  opacity: 1 !important;
}

/* Basketball-styled submit/stop control. It does not depend on Codex's SVG colors. */
html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome button:is(
  [aria-label="发送"],
  [aria-label="提交"],
  [aria-label="停止"],
  [aria-label="Send"],
  [aria-label="Stop"]
),
html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome button[class*="size-token-button-composer"][class*="bg-token-foreground"] {
  position: relative !important;
  width: 44px !important;
  height: 44px !important;
  min-width: 44px !important;
  padding: 0 !important;
  overflow: visible !important;
  color: #071827 !important;
  border: 1px solid rgba(244,155,83,0.72) !important;
  border-radius: 50% !important;
  background:
    radial-gradient(circle at 36% 16%, rgba(255,255,255,0.18), transparent 24%),
    conic-gradient(from 22deg, #172f43 0 9%, #72588a 9% 17%, #091a28 17% 31%, #c38b46 31% 38%, #122b3e 38% 55%, #7c9aad 55% 63%, #091824 63% 80%, #b77a38 80% 88%, #142b3d 88% 100%) !important;
  box-shadow:
    0 10px 25px rgba(0,0,0,0.5),
    0 0 0 2px #061724,
    0 0 0 3px rgba(199,144,78,0.48),
    0 0 14px rgba(121,220,236,0.13),
    inset 0 1px 0 rgba(255,255,255,0.16) !important;
  transition: transform 150ms ease, border-color 150ms ease, box-shadow 150ms ease !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome button:is(
  [aria-label="发送"],
  [aria-label="提交"],
  [aria-label="停止"],
  [aria-label="Send"],
  [aria-label="Stop"]
) > svg,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome button[class*="size-token-button-composer"][class*="bg-token-foreground"] > svg {
  opacity: 0 !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome button:is(
  [aria-label="发送"],
  [aria-label="提交"],
  [aria-label="停止"],
  [aria-label="Send"],
  [aria-label="Stop"]
)::before,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome button[class*="size-token-button-composer"][class*="bg-token-foreground"]::before {
  content: "";
  position: absolute;
  z-index: 1;
  inset: 4px;
  border: 0;
  border-radius: 50%;
  background: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CjxkZWZzPgo8cmFkaWFsR3JhZGllbnQgaWQ9ImciIGN4PSIuMjgiIGN5PSIuMiIgcj0iLjgyIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZmQwOWEiLz48c3RvcCBvZmZzZXQ9Ii4xNiIgc3RvcC1jb2xvcj0iI2Y1YTI1NSIvPjxzdG9wIG9mZnNldD0iLjU4IiBzdG9wLWNvbG9yPSIjZDY2YzI5Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjODczMDBlIi8+PC9yYWRpYWxHcmFkaWVudD4KPHBhdHRlcm4gaWQ9InAiIHdpZHRoPSIzLjIiIGhlaWdodD0iMy4yIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48Y2lyY2xlIGN4PSIuOCIgY3k9Ii44IiByPSIuNDIiIGZpbGw9IiM1NDFiMDciIG9wYWNpdHk9Ii4zNCIvPjwvcGF0dGVybj4KPGNsaXBQYXRoIGlkPSJjIj48Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIyNyIvPjwvY2xpcFBhdGg+CjwvZGVmcz4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjgiIGZpbGw9IiMzNTE0MDgiIG9wYWNpdHk9Ii42NSIvPgo8Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIyNyIgZmlsbD0idXJsKCNnKSIgc3Ryb2tlPSIjNmIyNjBiIiBzdHJva2Utd2lkdGg9IjEuNyIvPgo8Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIyNyIgZmlsbD0idXJsKCNwKSIgb3BhY2l0eT0iLjcyIi8+CjxnIGNsaXAtcGF0aD0idXJsKCNjKSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNGExODA3IiBzdHJva2Utd2lkdGg9IjIuOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj4KPHBhdGggZD0iTTMyIDR2NTYiLz4KPHBhdGggZD0iTTUgMzJoNTQiLz4KPHBhdGggZD0iTTggMTJjMTQgOCAxOCAzMSA0IDQyIi8+CjxwYXRoIGQ9Ik01NiAxMmMtMTQgOC0xOCAzMS00IDQyIi8+CjwvZz4KPGVsbGlwc2UgY3g9IjIzIiBjeT0iMTgiIHJ4PSI5IiByeT0iNSIgZmlsbD0iI2ZmZjFkNSIgb3BhY2l0eT0iLjIiIHRyYW5zZm9ybT0icm90YXRlKC0yNCAyMyAxOCkiLz4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjUuNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZjMTdjIiBzdHJva2Utd2lkdGg9Ii44IiBvcGFjaXR5PSIuMzQiLz4KPC9zdmc+") center / contain no-repeat;
  box-shadow:
    inset -4px -5px 7px rgba(68,21,5,0.48),
    inset 3px 3px 5px rgba(255,211,150,0.3),
    0 2px 6px rgba(0,0,0,0.42);
  filter: saturate(1.08) contrast(1.04);
  transition: transform 180ms ease, filter 180ms ease;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome button:is(
  [aria-label="发送"],
  [aria-label="提交"],
  [aria-label="Send"]
)::after {
  content: "1";
  position: absolute;
  z-index: 2;
  right: 8px;
  bottom: 7px;
  color: rgba(255,224,185,0.76);
  font: 800 6px/1 "Cascadia Code", monospace;
  text-shadow: 0 1px 2px rgba(61,20,5,0.75);
  transform: rotate(-13deg);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome button:is([aria-label="停止"], [aria-label="Stop"])::after {
  content: "";
  position: absolute;
  z-index: 2;
  left: 50%;
  top: 50%;
  width: 7px;
  height: 7px;
  border: 1px solid rgba(255,224,190,0.72);
  border-radius: 2px;
  background: rgba(5,20,32,0.9);
  transform: translate(-50%, -50%);
  box-shadow: 0 1px 3px rgba(0,0,0,0.45);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome button:is(
  [aria-label="发送"],
  [aria-label="提交"],
  [aria-label="停止"],
  [aria-label="Send"],
  [aria-label="Stop"]
):hover {
  transform: translateY(-1px) scale(1.04);
  border-color: #ffad66 !important;
  box-shadow: 0 12px 25px rgba(0,0,0,0.48), 0 0 0 2px #061724, 0 0 0 4px rgba(224,115,43,0.3), inset 0 1px 0 rgba(255,255,255,0.16) !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome button:is(
  [aria-label="发送"],
  [aria-label="提交"],
  [aria-label="停止"],
  [aria-label="Send"],
  [aria-label="Stop"]
):hover::before {
  filter: saturate(1.16) contrast(1.06) brightness(1.06);
  transform: rotate(7deg) scale(1.025);
}

/* Segmented mech armor, energy nodes, and an orange basketball core. */
html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome button:is(
  [aria-label="发送"],
  [aria-label="提交"],
  [aria-label="停止"],
  [aria-label="Send"],
  [aria-label="Stop"]
)::before,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome button[class*="size-token-button-composer"][class*="bg-token-foreground"]::before {
  inset: 1px;
  background: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MCA4MCI+CjxkZWZzPgo8cmFkaWFsR3JhZGllbnQgaWQ9ImJhbGwiIGN4PSIuMjgiIGN5PSIuMiIgcj0iLjg0Ij48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZmQzYTAiLz48c3RvcCBvZmZzZXQ9Ii4xOCIgc3RvcC1jb2xvcj0iI2YzYTQ1ZCIvPjxzdG9wIG9mZnNldD0iLjYyIiBzdG9wLWNvbG9yPSIjYzk2ODI4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNzEzMDE5Ii8+PC9yYWRpYWxHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJtZXRhbCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiM5YWIzYzQiLz48c3RvcCBvZmZzZXQ9Ii4zMiIgc3RvcC1jb2xvcj0iIzI2M2Y1NCIvPjxzdG9wIG9mZnNldD0iLjciIHN0b3AtY29sb3I9IiMxMjFlMzEiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM3MjU2OGIiLz48L2xpbmVhckdyYWRpZW50Pgo8ZmlsdGVyIGlkPSJnbG93Ij48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIxLjciIHJlc3VsdD0iYiIvPjxmZU1lcmdlPjxmZU1lcmdlTm9kZSBpbj0iYiIvPjxmZU1lcmdlTm9kZSBpbj0iU291cmNlR3JhcGhpYyIvPjwvZmVNZXJnZT48L2ZpbHRlcj4KPGNsaXBQYXRoIGlkPSJjbGlwIj48Y2lyY2xlIGN4PSI0MCIgY3k9IjQwIiByPSIyNCIvPjwvY2xpcFBhdGg+CjwvZGVmcz4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iMzciIGZpbGw9IiMwNjE1MjEiIHN0cm9rZT0iI2M3OTA0ZSIgc3Ryb2tlLXdpZHRoPSIxLjgiLz4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iMzMuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNzg5N2FkIiBzdHJva2Utd2lkdGg9IjEuNiIgc3Ryb2tlLWRhc2hhcnJheT0iOSA0IiBvcGFjaXR5PSIuNzgiLz4KPGcgZmlsbD0idXJsKCNtZXRhbCkiIHN0cm9rZT0iI2M3OTA0ZSIgc3Ryb2tlLXdpZHRoPSIxLjEiPgo8cGF0aCBkPSJNMjcgNGgyNmwtNSAxMEgzMnoiLz48cGF0aCBkPSJNNzYgMjd2MjZsLTEwLTVWMzJ6Ii8+PHBhdGggZD0iTTUzIDc2SDI3bDUtMTBoMTZ6Ii8+PHBhdGggZD0iTTQgNTNWMjdsMTAgNXYxNnoiLz4KPC9nPgo8Y2lyY2xlIGN4PSI0MCIgY3k9IjQwIiByPSIyNS41IiBmaWxsPSIjMzUxNjA5IiBvcGFjaXR5PSIuNzIiLz4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iMjQiIGZpbGw9InVybCgjYmFsbCkiIHN0cm9rZT0iIzViMjMwZCIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXApIiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzE3MDciIHN0cm9rZS13aWR0aD0iMi41IiBzdHJva2UtbGluZWNhcD0icm91bmQiPgo8cGF0aCBkPSJNNDAgMTV2NTAiLz48cGF0aCBkPSJNMTUgNDBoNTAiLz48cGF0aCBkPSJNMTkgMjJjMTIgNyAxNCAyOCAyIDM3Ii8+CjxwYXRoIGQ9Ik02MSAyMmMtMTIgNy0xNCAyOC0yIDM3Ii8+CjwvZz4KPHBhdGggZD0iTTQwIDMxbDcgNHYxMGwtNyA0LTctNFYzNXoiIGZpbGw9IiMxMDFkMmIiIHN0cm9rZT0iI2QzYTQ2MSIgc3Ryb2tlLXdpZHRoPSIxLjIiLz4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iMy4yIiBmaWxsPSIjNzlkY2VjIiBmaWx0ZXI9InVybCgjZ2xvdykiLz4KPGcgZmlsbD0iIzc5ZGNlYyIgZmlsdGVyPSJ1cmwoI2dsb3cpIj48Y2lyY2xlIGN4PSI0MCIgY3k9IjguNSIgcj0iMS40Ii8+PGNpcmNsZSBjeD0iNzEuNSIgY3k9IjQwIiByPSIxLjQiLz48Y2lyY2xlIGN4PSI0MCIgY3k9IjcxLjUiIHI9IjEuNCIvPjxjaXJjbGUgY3g9IjguNSIgY3k9IjQwIiByPSIxLjQiLz48L2c+CjxwYXRoIGQ9Ik0yMiAxN2w1LTNNNTggMTdsLTUtM00yMiA2M2w1IDNNNTggNjNsLTUgMyIgc3Ryb2tlPSIjZDNhNDYxIiBzdHJva2Utd2lkdGg9IjEuNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+Cjwvc3ZnPg==") center / contain no-repeat;
  box-shadow: none;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5)) saturate(1.08);
}

/* ANT cockpit geometry: structural shapes rather than flat recoloring. */
html[data-heige-codex-skin="anthony-edwards-ant-05"] * {
  scrollbar-color: #91aabc transparent !important;
  scrollbar-width: thin !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-component-jewelry {
  display: block !important;
  z-index: 30;
  overflow: visible;
  color: #d9e7ef;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-component-jewelry > span {
  position: absolute;
  display: block;
  pointer-events: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-inner {
  inset: 6px;
  border: 1px solid rgba(190,209,220,0.1);
  border-radius: 9px 16px 9px 16px;
  box-shadow: inset 0 0 0 1px rgba(199,164,104,0.035), inset 0 0 22px rgba(113,80,143,0.045);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-net {
  top: 3px;
  left: 70px;
  right: 70px;
  height: 11px;
  opacity: 0.38;
  background:
    radial-gradient(ellipse 9px 8px at 9px 0, transparent 68%, rgba(184,207,221,0.65) 72% 78%, transparent 82%) 0 0 / 18px 11px repeat-x;
  mask-image: linear-gradient(90deg, transparent, black 13%, black 87%, transparent);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-seal {
  z-index: 3;
  left: 50%;
  top: 1px;
  width: 17px;
  height: 17px;
  margin-left: -8.5px;
  border: 1px solid rgba(211,179,120,0.72);
  border-radius: 50%;
  background:
    radial-gradient(circle at 35% 28%, rgba(255,255,255,0.35), transparent 23%),
    conic-gradient(from 45deg, #173449, #795b8d, #b8884d, #173449);
  box-shadow: 0 2px 8px rgba(0,0,0,0.42), 0 0 8px rgba(144,181,202,0.16), inset 0 0 0 2px #0a1c2b;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-seal i {
  display: block;
  color: #e5d2ac;
  font: normal 9px/15px serif;
  text-align: center;
  text-shadow: 0 0 5px rgba(220,188,128,0.48);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-seal::before,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-seal::after {
  content: "";
  position: absolute;
  top: 5px;
  width: 18px;
  height: 7px;
  border: 1px solid rgba(159,184,199,0.2);
  background: linear-gradient(135deg, rgba(31,51,67,0.86), rgba(103,78,128,0.68));
  box-shadow: 0 2px 5px rgba(0,0,0,0.25);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-seal::before {
  right: 13px;
  clip-path: polygon(0 0, 100% 30%, 100% 70%, 0 100%, 24% 50%);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-seal::after {
  left: 13px;
  clip-path: polygon(0 30%, 100% 0, 76% 50%, 100% 100%, 0 70%);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-corner {
  width: 9px;
  height: 9px;
  opacity: 0.62;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-corner::after {
  content: "";
  position: absolute;
  width: 3px;
  height: 3px;
  border: 1px solid rgba(221,201,164,0.72);
  background: #243b4d;
  transform: rotate(45deg);
  box-shadow: 0 0 5px rgba(155,187,205,0.22);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-nw { left: 11px; top: 11px; border-left: 1px solid rgba(199,164,104,0.4); border-top: 1px solid rgba(199,164,104,0.4); }
html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-ne { right: 11px; top: 11px; border-right: 1px solid rgba(146,176,195,0.42); border-top: 1px solid rgba(146,176,195,0.42); }
html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-sw { left: 11px; bottom: 11px; border-left: 1px solid rgba(146,176,195,0.34); border-bottom: 1px solid rgba(146,176,195,0.34); }
html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-se { right: 11px; bottom: 11px; border-right: 1px solid rgba(199,164,104,0.4); border-bottom: 1px solid rgba(199,164,104,0.4); }

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-user .ant-jewel-net,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-assistant .ant-jewel-net {
  left: 34px;
  right: 34px;
  opacity: 0.22;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-user .ant-jewel-seal,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-assistant .ant-jewel-seal {
  left: auto;
  right: 16px;
  top: 4px;
  width: 12px;
  height: 12px;
  margin: 0;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-user .ant-jewel-seal i,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-assistant .ant-jewel-seal i {
  font-size: 6px;
  line-height: 10px;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-user .ant-jewel-seal::before,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-user .ant-jewel-seal::after,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-assistant .ant-jewel-seal::before,
html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-assistant .ant-jewel-seal::after {
  display: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-sidebar .ant-jewel-inner {
  inset: 102px 8px 45px 8px;
  border-color: rgba(185,204,216,0.055);
  border-radius: 14px;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-sidebar .ant-jewel-net {
  top: 137px;
  left: 20px;
  right: 20px;
  height: 12px;
  opacity: 0.3;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-sidebar .ant-jewel-seal {
  top: 133px;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewelry-sidebar .ant-jewel-corner {
  display: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-garland {
  left: 25px;
  right: 25px;
  top: 145px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(199,164,104,0.28), rgba(144,174,193,0.3), transparent);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .ant-jewel-side-seal {
  left: 17px;
  bottom: 53px;
  color: rgba(199,164,104,0.3);
  font: 700 7px/1 "Cascadia Code", monospace;
  letter-spacing: 0.16em;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .app-shell-left-panel {
  isolation: isolate;
  border-radius: 0 18px 18px 0;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .app-shell-left-panel::before {
  content: "";
  position: absolute;
  z-index: 40;
  top: 92px;
  right: 1px;
  bottom: 36px;
  width: 3px;
  border: 0;
  background:
    radial-gradient(circle, rgba(224,200,158,0.82) 0 1px, transparent 1.4px) center top / 3px 72px repeat-y,
    linear-gradient(180deg, transparent, rgba(140,170,190,0.55) 12%, rgba(112,80,143,0.52) 50%, rgba(199,164,104,0.58) 88%, transparent);
  box-shadow: 0 0 8px rgba(127,164,188,0.18), -2px 0 10px rgba(0,0,0,0.2);
  border-radius: 999px;
  clip-path: none;
  opacity: 0.7;
  pointer-events: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .app-shell-left-panel::after {
  content: "NORTH // DECK 01";
  position: absolute;
  z-index: 41;
  right: 7px;
  bottom: 36px;
  padding: 0;
  color: rgba(207,188,156,0.34);
  border: 0;
  background: transparent;
  font: 600 6px/1 "Cascadia Code", monospace;
  letter-spacing: 0.2em;
  writing-mode: vertical-rl;
  pointer-events: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-app-action-sidebar-thread-row],
html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-app-action-sidebar-project-row] {
  position: relative;
  border-radius: 4px 11px 4px 11px !important;
  clip-path: polygon(0 8px, 8px 0, calc(100% - 13px) 0, 100% 10px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-app-action-sidebar-thread-row]:hover,
html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-app-action-sidebar-project-row]:hover {
  background:
    linear-gradient(90deg, rgba(199,164,104,0.13), rgba(111,79,143,0.12) 58%, rgba(120,151,173,0.08)) !important;
  box-shadow: inset 3px 0 rgba(199,164,104,0.52), inset -1px 0 rgba(139,165,184,0.22);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-user-message-bubble],
html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-local-conversation-final-assistant] {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 10px 19px 10px 19px !important;
  clip-path: polygon(0 8px, 8px 0, calc(100% - 18px) 0, calc(100% - 12px) 6px, 100% 6px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 13px 100%, 8px calc(100% - 5px), 0 calc(100% - 5px));
  box-shadow: 0 18px 46px rgba(0,0,0,0.26), inset 0 0 0 1px rgba(205,219,228,0.055), inset 0 18px 34px rgba(255,255,255,0.018) !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-user-message-bubble]::before,
html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-local-conversation-final-assistant]::before {
  content: "";
  position: absolute;
  z-index: 2;
  left: 18px;
  top: 0;
  width: min(116px, 35%);
  height: 1px;
  background: linear-gradient(90deg, transparent, #c7a468 18%, #91adbf 58%, #775890 82%, transparent);
  box-shadow: 0 1px 7px rgba(174,196,210,0.2);
  pointer-events: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-user-message-bubble]::after,
html[data-heige-codex-skin="anthony-edwards-ant-05"] [data-local-conversation-final-assistant]::after {
  content: "";
  position: absolute;
  z-index: 2;
  right: 8px;
  top: 15px;
  width: 7px;
  height: 7px;
  border-top: 1px solid rgba(146,177,198,0.58);
  border-right: 1px solid rgba(146,177,198,0.58);
  filter: drop-shadow(0 0 4px rgba(121,220,236,0.2));
  pointer-events: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome {
  position: relative !important;
  isolation: isolate;
  overflow: visible !important;
  border-radius: 12px 24px 12px 24px !important;
  clip-path: polygon(0 13px, 13px 0, calc(100% - 22px) 0, 100% 22px, 100% calc(100% - 9px), calc(100% - 9px) 100%, 15px 100%, 0 calc(100% - 15px));
  background:
    repeating-linear-gradient(135deg, rgba(188,207,220,0.025) 0 1px, transparent 1px 8px),
    radial-gradient(circle at 94% 4%, rgba(112,78,143,0.24), transparent 34%),
    radial-gradient(circle at 5% 100%, rgba(199,164,104,0.11), transparent 31%),
    linear-gradient(135deg, rgba(7,27,41,0.94), rgba(17,20,38,0.92) 66%, rgba(29,20,37,0.88)) !important;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome::before {
  content: "TARGET CENTER  ·  ANT 01";
  position: absolute;
  z-index: 5;
  top: 1px;
  left: 22px;
  height: 13px;
  padding: 0 13px 0 10px;
  color: rgba(224,210,185,0.56);
  border-left: 1px solid rgba(199,164,104,0.62);
  border-right: 1px solid rgba(121,151,173,0.18);
  background: linear-gradient(90deg, rgba(19,28,42,0.84), rgba(38,27,48,0.58), transparent);
  clip-path: polygon(0 0, 100% 0, calc(100% - 9px) 100%, 0 100%);
  font: 650 6px/13px "Cascadia Code", monospace;
  letter-spacing: 0.18em;
  pointer-events: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] .composer-surface-chrome::after {
  content: "";
  position: absolute;
  z-index: 5;
  left: 46px;
  right: 46px;
  bottom: 1px;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(199,164,104,0.74) 16%, rgba(145,173,191,0.76) 48%, rgba(119,88,144,0.7) 76%, rgba(199,164,104,0.5) 91%, transparent);
  clip-path: none;
  border-radius: 999px;
  box-shadow: 0 0 8px rgba(129,169,193,0.16);
  opacity: 0.72;
  pointer-events: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] *::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] *::-webkit-scrollbar-track {
  border: 0;
  border-radius: 999px;
  background: linear-gradient(90deg, transparent 0 38%, rgba(174,198,213,0.07) 38% 62%, transparent 62%);
  box-shadow: none;
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] *::-webkit-scrollbar-thumb {
  border: 1px solid transparent;
  border-radius: 999px;
  background: linear-gradient(180deg, #dbe8ef, #91aabc 55%, #76638b) padding-box;
  background-clip: padding-box;
  box-shadow: inset 1px 0 rgba(255,255,255,0.2), 0 0 6px rgba(133,166,187,0.13);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] *::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, #f0f8fc, #abc6d6 52%, #9270ac) padding-box;
  background-clip: padding-box;
  box-shadow: 0 0 10px rgba(152,186,207,0.24), 0 0 7px rgba(135,102,160,0.16);
}

html[data-heige-codex-skin="anthony-edwards-ant-05"] *::-webkit-scrollbar-corner {
  background: #0a1826;
}

@media (max-width: 1050px) {
  #ant-luxury-decor .ant-luxury-hero,
  #ant-luxury-decor .ant-luxury-cards { left: 340px; }
  #ant-luxury-decor .ant-luxury-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  #ant-luxury-decor .ant-luxury-title { font-size: 38px; }
}
` : ""}`;
}
