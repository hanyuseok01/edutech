import { spawn } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const port = 9223;
const profileDir = await mkdtemp(join(tmpdir(), "haemil-edge-"));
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
    runtimeExceptions.push([
      details.text,
      details.exception?.description,
      details.url ? `url=${details.url}` : "",
      details.lineNumber !== undefined ? `line=${details.lineNumber}` : ""
    ].filter(Boolean).join(" | "));
  }

  if (payload.method === "Runtime.consoleAPICalled" && payload.params.type === "error") {
    appErrors.push(payload.params.args.map((arg) => arg.value ?? arg.description ?? "").join(" "));
  }

  if (payload.method === "Log.entryAdded" && payload.params.entry.level === "error") {
    const entry = payload.params.entry;
    appErrors.push(`${entry.text}${entry.url ? ` (${entry.url})` : ""}`);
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
  await wait(1700);
}

async function clickByLabel(label, delay = 600) {
  const clicked = await evaluate(`(() => {
    const button = [...document.querySelectorAll("button,a")].find((node) => node.getAttribute("aria-label") === ${JSON.stringify(label)});
    if (!button) return false;
    button.click();
    return true;
  })()`);
  if (!clicked) {
    const labels = await evaluate(`([...document.querySelectorAll("button,a")].map((node) => node.getAttribute("aria-label") || node.innerText).filter(Boolean).join(" | "))`);
    throw new Error(`Button not found: ${label}. Labels: ${labels}`);
  }
  await wait(delay);
}

await send("Runtime.enable");
await send("Log.enable");
await send("Page.enable");

const routeChecks = [];
for (const route of ["/", "/mission", "/mission/bus", "/mission/store"]) {
  await navigate(route);
  const title = await evaluate("document.body.innerText.split('\\n').slice(0, 8).join(' | ')");
  routeChecks.push({ route, ok: Boolean(title), title });
}

await navigate("/mission");
const missionListCheck = await evaluate(`(() => {
  const text = document.body.innerText;
  const storeLink = [...document.querySelectorAll("a")].some((node) => node.getAttribute("href") === "/mission/store" && node.innerText.includes("체험 시작"));
  return {
    busReady: text.includes("버스 타기") && text.includes("진행 가능"),
    storeReady: text.includes("편의점 이용하기") && text.includes("진행 가능") && storeLink,
    kioskReadyText: text.includes("키오스크 주문하기") && text.includes("준비 중")
  };
})()`);

await navigate("/mission/bus");
await clickByLabel("출발하기", 900);
await clickByLabel("정류장 공간 누르기", 900);
const busStep3Check = await evaluate(`(() => {
  const images = [...document.images].map((image) => image.currentSrc || image.src).join(" ");
  const text = document.body.innerText;
  return images.includes("bus-station") && images.includes("bus-frontal") && text.includes("버스가 정류장으로 오고 있어요");
})()`);
await clickByLabel("다가오는 버스 누르기", 900);
const busStep4Check = await evaluate(`(() => {
  const images = [...document.images].map((image) => image.currentSrc || image.src).join(" ");
  const text = document.body.innerText;
  return images.includes("bus-side") && text.includes("버스가 멈췄어요");
})()`);
await clickByLabel("탑승하기", 900);
const busStep5Check = await evaluate(`(() => {
  const text = document.body.innerText;
  return text.includes("안내 방송") && text.includes("AI 친구") && text.includes("안내 방송 듣기");
})()`);
await clickByLabel("안내 방송 듣기", 500);
const announcementWorks = await evaluate("document.body.innerText.includes('다음 정류장은 도서관입니다.')");
await clickByLabel("다음 단계로 가기", 600);
await clickByLabel("빨간 하차벨 누르기", 1200);
const busSuccess = await evaluate(`(() => {
  const history = JSON.parse(localStorage.getItem("haemil_mission_history") ?? "[]");
  return document.body.innerText.includes("혼자서도 버스를 탈 수 있게 되었어요.") && history.some((record) => record.type === "bus");
})()`);

await navigate("/mission/store");
await clickByLabel("편의점 들어가기", 700);
await clickByLabel("진열대로 이동하기", 700);
await clickByLabel("물 선택", 300);
await clickByLabel("과자 선택", 300);
const storeSelectCheck = await evaluate("document.body.innerText.includes('합계 2,500원') && document.body.innerText.includes('예산 안에 있어요')");
await clickByLabel("결제하기", 900);
const storeSuccess = await evaluate(`(() => {
  const history = JSON.parse(localStorage.getItem("haemil_mission_history") ?? "[]");
  return document.body.innerText.includes("예산 안에서 계산했어요.") && history.some((record) => record.type === "store");
})()`);

await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 900, deviceScaleFactor: 1, mobile: true });
await navigate("/mission/bus");
await clickByLabel("출발하기", 600);
await clickByLabel("정류장 공간 누르기", 600);
const mobileBusStep3 = await evaluate(`(() => {
  const root = document.scrollingElement || document.documentElement;
  const images = [...document.images].map((image) => image.currentSrc || image.src).join(" ");
  return {
    hasFrontalBus: images.includes("bus-frontal"),
    canScroll: root.scrollHeight >= window.innerHeight,
    bodyText: document.body.innerText.includes("버스가 정류장으로 오고 있어요")
  };
})()`);
const busMobileScreenshot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
await writeFile("haemil-ieum-bus-step3-mobile.png", Buffer.from(busMobileScreenshot.result.data, "base64"));

await navigate("/mission/store");
const storeMobileScreenshot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
await writeFile("haemil-ieum-store-mobile.png", Buffer.from(storeMobileScreenshot.result.data, "base64"));

await send("Emulation.clearDeviceMetricsOverride");
await navigate("/mission/bus");
await clickByLabel("출발하기", 600);
await clickByLabel("정류장 공간 누르기", 600);
const busDesktopScreenshot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
await writeFile("haemil-ieum-bus-step3-desktop.png", Buffer.from(busDesktopScreenshot.result.data, "base64"));

ws.close();
edge.kill();

console.log(JSON.stringify({
  routeChecks,
  missionListCheck,
  busStep3Check,
  busStep4Check,
  busStep5Check,
  announcementWorks,
  busSuccess,
  storeSelectCheck,
  storeSuccess,
  mobileBusStep3,
  appErrors,
  runtimeExceptions
}, null, 2));

await wait(300);
await rm(profileDir, { recursive: true, force: true }).catch(() => {});
