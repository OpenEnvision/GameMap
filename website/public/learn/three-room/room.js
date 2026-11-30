import {
  WIDTH,
  DEPTH,
  EXIT,
  FUSES,
  advanceClock,
  initialState,
  move,
} from "./rules.js";
import { makeScene } from "./scene.js";

const language = new URLSearchParams(location.search).get("lang");
const zh =
  language === "zh" || (language !== "en" && /^zh\b/i.test(navigator.language));
const t = (en, cn) => (zh ? cn : en);
const labels = {
  title: t("Fuse room", "保险丝房间"),
  instruction: t(
    "Collect every gold fuse, then enter the gate. Each step advances the red patrol. Use the arrow keys, WASD, or the direction buttons.",
    "收齐金色保险丝，再进入出口。你每走一格，红色巡逻者也走一格。使用方向键、WASD 或画面下方的方向按钮。",
  ),
  fallback: t(
    "3D rendering is unavailable. Use the text map below to play.",
    "当前设备无法渲染三维场景，可使用下方的文字地图继续。",
  ),
  fuses: t("Fuses", "保险丝"),
  time: t("Time", "时间"),
  moves: t("Moves", "步数"),
  start: t("Start round", "开始"),
  restart: t("Restart", "重开"),
  pause: t("Pause", "暂停"),
  resume: t("Resume", "继续"),
  textMap: t("Text map and positions", "文字地图与坐标"),
  ready: t("Ready to start.", "准备就绪。"),
  playing: t("Round in progress.", "游戏进行中。"),
  pickup: t("Fuse collected.", "已拾取保险丝。"),
  locked: t(
    "Gate locked. Return with all fuses.",
    "出口仍锁着，收齐保险丝后再来。",
  ),
  open: t(
    "Gate open. Enter the gate to finish.",
    "出口已解锁，进入出口即可完成。",
  ),
  paused: t("Paused. The timer is stopped.", "已暂停，计时停止。"),
  won: t("Exit reached. Round complete.", "已通过出口，本局完成。"),
  contact: t("Patrol contact. Round lost.", "与巡逻者相撞，本局失败。"),
  timeout: t("Time expired. Round lost.", "时间用尽，本局失败。"),
  up: t("Move up", "向上移动"),
  left: t("Move left", "向左移动"),
  down: t("Move down", "向下移动"),
  right: t("Move right", "向右移动"),
};
const el = (id) => document.getElementById(id);
document.documentElement.lang = zh ? "zh-CN" : "en";
document.title = labels.title + " · GameMap";
for (const node of document.querySelectorAll("[data-text]"))
  node.textContent = labels[node.dataset.text];
if (zh) {
  Object.assign(el("language"), {
    textContent: "English",
    href: "?lang=en",
    lang: "en",
  });
  document.querySelector(".dpad").setAttribute("aria-label", "移动一格");
}
el("view").setAttribute(
  "aria-label",
  t(
    "Room map. Tile positions are available in the text map.",
    "房间地图。各棋子的坐标可在文字地图中查看。",
  ),
);
el("legend").textContent = t(
  "P player · F fuse · H patrol · G gate · ! collision",
  "P 玩家 · F 保险丝 · H 巡逻者 · G 出口 · ! 碰撞",
);

let state = initialState();
let scene;
try {
  scene = makeScene(el("view"));
} catch {
  el("view").hidden = true;
  el("view").style.display = "none";
  el("render-note").hidden = false;
  el("map").open = true;
}

function draw() {
  scene?.draw(state);
  const { player, patrol, collected } = state;
  const tiles = Array.from({ length: DEPTH }, () => Array(WIDTH).fill("·"));
  FUSES.forEach(({ x, z }, i) => {
    if (!collected.has(i)) tiles[z][x] = "F";
  });
  tiles[EXIT.z][EXIT.x] = "G";
  tiles[patrol.z][patrol.x] = "H";
  tiles[player.z][player.x] = state.phase === "contact" ? "!" : "P";
  el("tiles").textContent = tiles.map((row) => row.join(" ")).join("\n");
  el("position").textContent =
    t("Player", "玩家") +
    ` (${player.x}, ${player.z}) · ` +
    t("Patrol", "巡逻者") +
    ` (${patrol.x}, ${patrol.z})`;
  el("count").textContent = `${collected.size}/${FUSES.length}`;
  el("moves").textContent = state.moves;
  el("time").textContent = Math.ceil(state.remaining) + " s";
  const message =
    state.phase === "playing"
      ? collected.size === FUSES.length
        ? "open"
        : state.event || "playing"
      : state.phase;
  el("status").textContent = labels[message];
  el("start").textContent =
    labels[state.phase === "ready" ? "start" : "restart"];
  el("pause").disabled = !["playing", "paused"].includes(state.phase);
  el("pause").textContent =
    labels[state.phase === "paused" ? "resume" : "pause"];
  for (const button of document.querySelectorAll("[data-key]"))
    button.disabled = state.phase !== "playing";
}

let previous = performance.now();
function updateTime() {
  const now = performance.now();
  const seconds = Math.ceil(state.remaining);
  advanceClock(state, (now - previous) / 1000);
  previous = now;
  if (Math.ceil(state.remaining) !== seconds) {
    el("time").textContent = Math.ceil(state.remaining) + " s";
    if (state.phase === "timeout") draw();
  }
}
function tick() {
  updateTime();
  requestAnimationFrame(tick);
}

el("start").addEventListener("click", () => {
  previous = performance.now();
  state = initialState("playing");
  draw();
});
function pauseRound() {
  updateTime();
  if (state.phase === "playing") state.phase = "paused";
  else if (state.phase === "paused") state.phase = "playing";
  draw();
}
el("pause").addEventListener("click", pauseRound);
document.addEventListener("visibilitychange", () => {
  if (document.hidden && state.phase === "playing") pauseRound();
});

const steps = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
function step(direction) {
  updateTime();
  move(state, ...steps[direction]);
  draw();
}
for (const button of document.querySelectorAll("[data-key]")) {
  button.setAttribute("aria-label", labels[button.dataset.key]);
  button.addEventListener("click", () => step(button.dataset.key));
}
const keys = {
  ArrowUp: "up",
  KeyW: "up",
  ArrowDown: "down",
  KeyS: "down",
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
};
window.addEventListener("keydown", (event) => {
  if (
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    state.phase !== "playing"
  )
    return;
  const direction = keys[event.code];
  if (direction) {
    event.preventDefault();
    if (!event.repeat) step(direction);
  }
});

if (scene)
  new ResizeObserver(() => {
    scene.fit();
    scene.draw(state);
  }).observe(el("view"));
draw();
requestAnimationFrame(tick);
