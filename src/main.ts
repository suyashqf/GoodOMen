import "./style.css";
import { getCurrentWindow } from "@tauri-apps/api/window";
import nazarAsset from "./assets/nazar-3d.png";
import hamsaAsset from "./assets/hamsa-3d.png";
import lotusAsset from "./assets/lotus-3d.png";

type CharmKey = "nazar" | "hamsa" | "om" | "lotus" | "cross" | "star";
type Mode = "hanging" | "badge";
type Charm = { key: CharmKey; name: string; tradition: string; glyph: string; accent: string };
type Preferences = { charm: CharmKey; mode: Mode; motion: boolean };

const charms: Charm[] = [
  { key: "nazar", name: "Nazar", tradition: "Mediterranean & West Asian traditions", glyph: "◉", accent: "#1e7bcc" },
  { key: "hamsa", name: "Hamsa", tradition: "Jewish, Muslim & regional traditions", glyph: "✦", accent: "#c49745" },
  { key: "om", name: "Om", tradition: "Hindu traditions", glyph: "ॐ", accent: "#e4743c" },
  { key: "lotus", name: "Lotus", tradition: "South & East Asian traditions", glyph: "✿", accent: "#c46998" },
  { key: "cross", name: "Cross", tradition: "Christian traditions", glyph: "✚", accent: "#9f8455" },
  { key: "star", name: "Good Star", tradition: "Non-denominational", glyph: "✧", accent: "#7967d7" }
];
const assets: Partial<Record<CharmKey, string>> = { nazar: nazarAsset, hamsa: hamsaAsset, lotus: lotusAsset };
const defaults: Preferences = { charm: "nazar", mode: "hanging", motion: true };
const storageKey = "goodomen.preferences.v1";
const appWindow = getCurrentWindow();
const app = document.querySelector<HTMLDivElement>("#app")!;

let preferences = readPreferences();
let controlsOpen = false;
let infoOpen = false;
let x = 0, y = 0, vx = 0, vy = 0;
let draggingCharm = false;

function readPreferences(): Preferences {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? "{}") as Partial<Preferences>;
    return { charm: charms.some((charm) => charm.key === stored.charm) ? stored.charm! : defaults.charm, mode: stored.mode === "badge" ? "badge" : "hanging", motion: stored.motion !== false };
  } catch { return defaults; }
}
function savePreferences() { localStorage.setItem(storageKey, JSON.stringify(preferences)); }

function render() {
  const selected = charms.find((charm) => charm.key === preferences.charm)!;
  const image = assets[selected.key];
  app.innerHTML = `
    <main class="widget ${controlsOpen ? "controls-open" : ""}" style="--accent:${selected.accent}">
      <div class="move-handle" data-tauri-drag-region title="Drag to position GoodOMen"><span data-tauri-drag-region>⋮⋮</span></div>
      <button class="icon-button settings-toggle" id="settings" aria-label="Open charm settings" aria-expanded="${controlsOpen}">⚙</button>
      <button class="icon-button close-button" id="close" aria-label="Close GoodOMen">×</button>
      <section class="charm-zone" aria-label="Interactive ${selected.name} charm">
        <div id="charm" class="charm ${preferences.mode}" style="transform:translate(${x}px, ${y}px) rotate(${x * .055}deg)">
          <div class="cord"></div><div class="charm-art ${image ? "art-render" : ""}">${image ? `<img src="${image}" alt="Original 3D ${selected.name}-inspired charm" draggable="false">` : `<span aria-hidden="true">${selected.glyph}</span>`}</div><span class="pull-label">pull me</span>
        </div>
      </section>
      <aside class="controls" aria-hidden="${!controlsOpen}">
        <div class="controls-title"><span>YOUR GOOD OMEN</span><button id="info" class="text-button">Context</button></div>
        <div class="charm-grid">${charms.map((charm) => `<button class="charm-choice ${charm.key === selected.key ? "selected" : ""}" data-charm="${charm.key}" title="${charm.name} - ${charm.tradition}" style="--choice:${charm.accent}"><span>${charm.glyph}</span><small>${charm.name}</small></button>`).join("")}</div>
        <div class="setting-line"><span>Style</span><div class="segmented"><button data-mode="hanging" class="${preferences.mode === "hanging" ? "active" : ""}">Hanging</button><button data-mode="badge" class="${preferences.mode === "badge" ? "active" : ""}">Badge</button></div></div>
        <label class="setting-line"><span>Gentle motion</span><input id="motion" type="checkbox" ${preferences.motion ? "checked" : ""}></label>
      </aside>
      <section class="info-card ${infoOpen ? "visible" : ""}" aria-hidden="${!infoOpen}"><button id="info-close" class="icon-button">×</button><p class="eyebrow">RESPECT & CONTEXT</p><p>GoodOMen is a decorative desktop companion for personal expression, not a promise of spiritual protection. Symbols are opt-in and named with care.</p><p>Everything stays on this computer. GoodOMen has no account, analytics, or network connection.</p></section>
    </main>`;
  bind();
}

function bind() {
  document.querySelector<HTMLButtonElement>("#settings")!.addEventListener("click", () => { controlsOpen = !controlsOpen; render(); });
  document.querySelector<HTMLButtonElement>("#close")!.addEventListener("click", () => void appWindow.close());
  document.querySelector<HTMLButtonElement>("#info")!.addEventListener("click", () => { infoOpen = true; render(); });
  document.querySelector<HTMLButtonElement>("#info-close")!.addEventListener("click", () => { infoOpen = false; render(); });
  document.querySelectorAll<HTMLButtonElement>("[data-charm]").forEach((button) => button.addEventListener("click", () => { preferences.charm = button.dataset.charm as CharmKey; x = y = vx = vy = 0; savePreferences(); render(); }));
  document.querySelectorAll<HTMLButtonElement>("[data-mode]").forEach((button) => button.addEventListener("click", () => { preferences.mode = button.dataset.mode as Mode; savePreferences(); render(); }));
  document.querySelector<HTMLInputElement>("#motion")!.addEventListener("change", (event) => { preferences.motion = (event.target as HTMLInputElement).checked; savePreferences(); });
  const charm = document.querySelector<HTMLDivElement>("#charm")!;
  charm.addEventListener("pointerdown", (event) => { draggingCharm = true; charm.setPointerCapture(event.pointerId); vx = vy = 0; });
  charm.addEventListener("pointermove", (event) => { if (!draggingCharm) return; const bounds = charm.parentElement!.getBoundingClientRect(); x = Math.max(-72, Math.min(72, event.clientX - bounds.left - bounds.width / 2)); y = Math.max(-36, Math.min(98, event.clientY - bounds.top - 145)); });
  const release = () => { draggingCharm = false; };
  charm.addEventListener("pointerup", release); charm.addEventListener("pointercancel", release);
}

function animate() {
  if (!draggingCharm && preferences.motion) { vx += -x * .032; vy += -y * .032; vx *= .84; vy *= .84; x += vx; y += vy; const charm = document.querySelector<HTMLDivElement>("#charm"); if (charm) charm.style.transform = `translate(${x}px, ${y}px) rotate(${x * .055}deg)`; }
  requestAnimationFrame(animate);
}
render(); requestAnimationFrame(animate);
