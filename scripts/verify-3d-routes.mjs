import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const port = 9224;
const profileDir = await mkdtemp(join(tmpdir(), "haemil-3d-edge-"));
const appErrors = [];
const runtimeExceptions = [];

const edge = spawn(edgePath, [
  "--headless=new",
  "--disable-gpu",
  "--disable-features=Translate",
  "--no-first-run",
  "--no-default-browser-check",
  `--user-data-dir=${profileDir}`,
  `--remote-debugging-port=${port}`,
  "about:blank"
], { stdio: ["ignore", "ignore", "ignore"] });

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchJson(url, attempts = 30) {
  let lastError;
  for (let index = 0; index < attempts; index += 1) {
    try {
      const response = await fetch(url);
      return await response.json();
    } catch (error) {
      lastError = error;
      await wait(250);
    }
  }
  throw lastError;
}

await fetchJson(`http://127.0.0.1:${port}/json/version`);
const pageResponse = await fetch(`http://127.0.0.1:${port}/json/new?http://127.0.0.1:3000`, { method: "PUT" });
const page = await pageResponse.json();
const ws = new WebSocket(page.webSocketDebuggerUrl);

let nextId = 1;
const pending = new Map();

ws.addEventListener("message", (event) => {
  const payload = JSON.parse(event.data);

  if (payload.method === "Runtime.exceptionThrown") {
    const details = payload.params.exceptionDetails;
    runtimeExceptions.push([details.text, details.exception?.description, details.url, details.lineNumber].filter(Boolean).join(" | "));
  }

  if (payload.method === "Runtime.consoleAPICalled" && payload.params.type === "error") {
    appErrors.push(payload.params.args.map((arg) => arg.value ?? arg.description ?? "").join(" "));
  }

  if (payload.method === "Log.entryAdded" && payload.params.entry.level === "error") {
    appErrors.push(payload.params.entry.text);
  }

  if (payload.id && pending.has(payload.id)) {
    pending.get(payload.id)(payload);
    pending.delete(payload.id);
  }
});

await new Promise((resolve, reject) => {
  ws.addEventListener("open", resolve, { once: true });
  ws.addEventListener("error", reject, { once: true });
});

function send(method, params = {}) {
  const id = nextId;
  nextId += 1;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve) => pending.set(id, resolve));
}

async function evaluate(expression) {
  const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (result.error) throw new Error(result.error.message);
  return result.result.result.value;
}

async function navigate(path) {
  await send("Page.navigate", { url: `http://127.0.0.1:3000${path}` });
  await wait(2200);
}

async function clickByLabel(label) {
  const clicked = await evaluate(`(() => {
    const control = [...document.querySelectorAll("button,a")].find((node) => node.getAttribute("aria-label") === ${JSON.stringify(label)} || node.textContent?.trim() === ${JSON.stringify(label)});
    if (!control) return false;
    control.click();
    return true;
  })()`);
  if (!clicked) throw new Error(`Control not found: ${label}`);
  await wait(800);
}

await send("Runtime.enable");
await send("Log.enable");
await send("Page.enable");

const routeChecks = [];
for (const route of ["/mission", "/mission/bus", "/mission/store", "/mission/bus-3d", "/mission/store-3d"]) {
  await navigate(route);
  const check = await evaluate(`(() => ({
    path: location.pathname,
    hasText: document.body.innerText.length > 20,
    canvasCount: document.querySelectorAll("canvas").length,
    title: document.body.innerText.split("\\n").slice(0, 5).join(" | ")
  }))()`);
  routeChecks.push({ route, ...check });
}

await navigate("/mission");
const missionLinks = await evaluate(`(() => ({
  bus2d: [...document.querySelectorAll("a")].some((node) => node.getAttribute("href") === "/mission/bus"),
  bus3d: [...document.querySelectorAll("a")].some((node) => node.getAttribute("href") === "/mission/bus-3d"),
  store2d: [...document.querySelectorAll("a")].some((node) => node.getAttribute("href") === "/mission/store"),
  store3d: [...document.querySelectorAll("a")].some((node) => node.getAttribute("href") === "/mission/store-3d"),
  kioskReady: document.body.innerText.includes("키오스크") && document.body.innerText.includes("준비 중")
}))()`);

await navigate("/mission/bus-3d");
const bus3dInitial = await evaluate(`(() => ({
  hasCanvas: document.querySelectorAll("canvas").length > 0,
  hasCopy: document.body.innerText.includes("버스 타기 3D") && document.body.innerText.includes("출발하기"),
  canvasSize: (() => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return { width: Math.round(rect.width), height: Math.round(rect.height) };
  })()
}))()`);
await clickByLabel("출발하기");
const bus3dStep2 = await evaluate(`document.body.innerText.includes("정류장 찾기") && document.body.innerText.includes("파란 정류장")`);

await navigate("/mission/store-3d");
const store3dInitial = await evaluate(`(() => ({
  hasCanvas: document.querySelectorAll("canvas").length > 0,
  hasCopy: document.body.innerText.includes("편의점 이용하기 3D") && document.body.innerText.includes("편의점 도착"),
  canvasSize: (() => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return { width: Math.round(rect.width), height: Math.round(rect.height) };
  })()
}))()`);
await clickByLabel("들어가기");
const store3dStep2 = await evaluate(`document.body.innerText.includes("편의점 안") && document.body.innerText.includes("진열대")`);

await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 900, deviceScaleFactor: 1, mobile: true });
await navigate("/mission/bus-3d");
const mobileBus3d = await evaluate(`(() => {
  const root = document.scrollingElement || document.documentElement;
  const canvas = document.querySelector("canvas");
  const rect = canvas?.getBoundingClientRect();
  return {
    hasCanvas: Boolean(canvas),
    canvasHeight: rect ? Math.round(rect.height) : 0,
    scrollHeight: root.scrollHeight,
    viewportHeight: window.innerHeight,
    navSafe: document.body.innerText.includes("출발하기")
  };
})()`);

ws.close();
edge.kill();
await rm(profileDir, { recursive: true, force: true }).catch(() => {});

const result = {
  routeChecks,
  missionLinks,
  bus3dInitial,
  bus3dStep2,
  store3dInitial,
  store3dStep2,
  mobileBus3d,
  appErrors,
  runtimeExceptions
};

console.log(JSON.stringify(result, null, 2));

if (!missionLinks.bus2d || !missionLinks.bus3d || !missionLinks.store2d || !missionLinks.store3d || !missionLinks.kioskReady) {
  throw new Error("Mission links check failed");
}
if (!bus3dInitial.hasCanvas || !bus3dInitial.hasCopy || !bus3dStep2) {
  throw new Error("Bus 3D route check failed");
}
if (!store3dInitial.hasCanvas || !store3dInitial.hasCopy || !store3dStep2) {
  throw new Error("Store 3D route check failed");
}
if (!mobileBus3d.hasCanvas || mobileBus3d.canvasHeight < 420) {
  throw new Error("Mobile 3D canvas check failed");
}
if (appErrors.length || runtimeExceptions.length) {
  throw new Error("Browser console/runtime errors detected");
}
