#!/usr/bin/env node
/**
 * Films the moving version of every static advert and saves it as an MP4
 * (H.264, 30 frames a second) at its real size: 1080 x 1920 for a reel,
 * 1080 x 1080 and 1080 x 1350 for the feed.
 *
 *   node scripts/export-video.mjs                  every advert
 *   node scripts/export-video.mjs apply-           only files starting "apply-"
 *   node scripts/export-video.mjs "" story         only one shape
 *   FORCE=1 node scripts/export-video.mjs          film again what is already there
 *   CREATIVE_URL=http://localhost:3200 node scripts/export-video.mjs
 *
 * HOW IT WORKS. An advert's motion runs on the browser's clock: springs,
 * timeouts, a blinking caret. Filming that in real time drops frames. So
 * the script takes the clock away. Before the page loads it replaces
 * `performance.now`, `Date.now`, `setTimeout`, `setInterval` and
 * `requestAnimationFrame` with its own, which only move when told to. While
 * the page loads they follow real time; then the script steps them one
 * thirtieth of a second at a time and photographs each step. Every frame is
 * exact, however slow the machine.
 *
 * It waits for the advert to start a loop (`data-beat` back to 0), films
 * until it starts the next, and pipes the frames into ffmpeg. So each film
 * is one complete play: built up, then held.
 *
 * NEEDS the site running on a production build, Google Chrome, and ffmpeg.
 * It uses `ffmpeg` on the PATH, or FFMPEG, or the copy Remotion keeps in
 * `video/node_modules`. No dependency is added: it speaks Chrome's own
 * debugging protocol over a WebSocket, which Node has built in.
 *
 * Afterwards it adds the films to `creative-exports.json`. Build again so
 * the page offers them.
 */
import { execFileSync, spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public/assets/creative");
const manifest = path.join(root, "src/data/content/creative-exports.json");
const base = process.env.CREATIVE_URL ?? "http://localhost:3200";
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const [only = "", shape = ""] = process.argv.slice(2);
const FPS = 30;
const STEP = 1000 / FPS;
const AT_ONCE = 3;
/** Give up on an advert that never starts a loop, or never ends one, after this many frames. */
const MOST_FRAMES = FPS * 40;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ── ffmpeg ─────────────────────────────────────────────────────────────── */

const findFfmpeg = () => {
  if (process.env.FFMPEG) return { bin: process.env.FFMPEG, env: process.env };
  try {
    return { bin: execFileSync("which", ["ffmpeg"]).toString().trim(), env: process.env };
  } catch {
    const dir = path.join(root, "video/node_modules/@remotion/compositor-darwin-arm64");
    if (!existsSync(path.join(dir, "ffmpeg"))) throw new Error("No ffmpeg found. Install it, or set FFMPEG to its path.");
    /* Remotion's copy keeps its libraries beside it. */
    return { bin: path.join(dir, "ffmpeg"), env: { ...process.env, DYLD_LIBRARY_PATH: dir } };
  }
};
const ffmpeg = findFfmpeg();

/* ── The clock the page is given ────────────────────────────────────────── */

const CLOCK = `(() => {
  const real = { raf: window.requestAnimationFrame.bind(window), timeout: window.setTimeout.bind(window), now: performance.now.bind(performance) };
  let now = 0, id = 1, frames = [];
  const timers = new Map();
  performance.now = () => now;
  const epoch = Date.now();
  Date.now = () => epoch + now;
  window.setTimeout = (fn, ms = 0, ...args) => { const i = id++; timers.set(i, { at: now + Math.max(0, ms), fn, args }); return i; };
  window.setInterval = (fn, ms = 0, ...args) => { const i = id++; timers.set(i, { at: now + Math.max(1, ms), fn, args, every: Math.max(1, ms) }); return i; };
  window.clearTimeout = window.clearInterval = (i) => { timers.delete(i); };
  window.requestAnimationFrame = (fn) => { const i = id++; frames.push([i, fn]); return i; };
  window.cancelAnimationFrame = (i) => { frames = frames.filter(([k]) => k !== i); };
  const advance = (ms) => {
    const to = now + ms;
    for (;;) {
      let due = null;
      for (const [i, t] of timers) if (t.at <= to && (!due || t.at < due[1].at)) due = [i, t];
      if (!due) break;
      const [i, t] = due;
      now = Math.max(now, t.at);
      if (t.every) t.at += t.every; else timers.delete(i);
      if (typeof t.fn === "function") t.fn(...t.args);
    }
    now = to;
    const run = frames; frames = [];
    for (const [, fn] of run) fn(now);
  };
  /* Until the film starts, the clock follows real time, so the page loads as usual. */
  let auto = true, last = real.now();
  const tick = () => { if (!auto) return; const t = real.now(); advance(Math.min(100, t - last)); last = t; real.raf(tick); };
  real.raf(tick);
  window.__film = {
    hold: () => { auto = false; },
    step: (ms) => { advance(ms); return new Promise((done) => real.raf(() => real.timeout(done, 0))); },
    beat: () => Number(document.querySelector(".ad")?.dataset.beat ?? -1),
  };
})();`;

/* ── Chrome, over its debugging protocol ────────────────────────────────── */

const profile = await mkdtemp(path.join(os.tmpdir(), "aplify-film-"));
const browser = spawn(chrome, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--hide-scrollbars", "--force-device-scale-factor=1", "about:blank"], {
  stdio: ["ignore", "ignore", "pipe"],
});
const wsUrl = await new Promise((resolve, reject) => {
  let seen = "";
  browser.stderr.on("data", (d) => {
    seen += d;
    const m = seen.match(/DevTools listening on (ws:\/\/\S+)/);
    if (m) resolve(m[1]);
  });
  browser.on("exit", () => reject(new Error(`Chrome closed before it was ready.\n${seen}`)));
});
const ws = new WebSocket(wsUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener("open", resolve);
  ws.addEventListener("error", reject);
});
let nextId = 1;
const waiting = new Map();
const listeners = new Set();
ws.addEventListener("message", (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && waiting.has(msg.id)) {
    const { resolve, reject } = waiting.get(msg.id);
    waiting.delete(msg.id);
    return msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
  }
  for (const fn of listeners) fn(msg);
});
const send = (method, params = {}, sessionId) =>
  new Promise((resolve, reject) => {
    const id = nextId++;
    waiting.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
const once = (sessionId, method) =>
  new Promise((resolve) => {
    const fn = (msg) => {
      if (msg.sessionId !== sessionId || msg.method !== method) return;
      listeners.delete(fn);
      resolve(msg.params);
    };
    listeners.add(fn);
  });

/* ── One film ───────────────────────────────────────────────────────────── */

const film = async (job) => {
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const call = (method, params) => send(method, params, sessionId);
  const evaluate = async (expression) => {
    const r = await call("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  try {
    await call("Emulation.setDeviceMetricsOverride", { width: job.width, height: job.height, deviceScaleFactor: 1, mobile: false });
    await call("Page.enable");
    await call("Page.addScriptToEvaluateOnNewDocument", { source: CLOCK });
    const loaded = once(sessionId, "Page.loadEventFired");
    await call("Page.navigate", { url: `${base}${job.path}` });
    await loaded;
    await evaluate("document.fonts.ready.then(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {})))).then(() => true)");
    /* Let it run a moment in real time so it has hydrated and started playing. */
    await sleep(800);
    await evaluate("window.__film.hold()");

    const step = () => evaluate(`window.__film.step(${STEP}).then(() => window.__film.beat())`);
    /* Run on to the start of a loop. */
    let beat = await evaluate("window.__film.beat()");
    if (beat < 0) throw new Error("the advert is not playing");
    for (let i = 0; ; i += 1) {
      const next = await step();
      const wrapped = next < beat;
      beat = next;
      if (wrapped) break;
      if (i > MOST_FRAMES) throw new Error("it never started a loop");
    }

    /* Filmed to a ".part" file and renamed when whole, so a run that is
       stopped never leaves half a film looking finished. */
    const partial = path.join(out, `${job.file}.part.mp4`);
    /* Screenshots are full-range JPEGs; video players expect the narrower
       "TV" range, or blacks and the brand blue come out washed. */
    const enc = spawn(
      ffmpeg.bin,
      ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-vf", "scale=in_range=full:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-color_range", "tv", "-movflags", "+faststart", "-r", String(FPS), partial],
      { env: ffmpeg.env, stdio: ["pipe", "ignore", "pipe"] },
    );
    let complaint = "";
    enc.stderr.on("data", (d) => (complaint += d));
    const finished = new Promise((resolve, reject) => enc.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg: ${complaint}`)))));

    let frames = 0;
    for (; ; frames += 1) {
      const { data } = await call("Page.captureScreenshot", { format: "jpeg", quality: 95, optimizeForSpeed: true });
      if (!enc.stdin.write(Buffer.from(data, "base64"))) await new Promise((r) => enc.stdin.once("drain", r));
      const next = await step();
      const wrapped = next < beat;
      beat = next;
      if (wrapped) break;
      if (frames > MOST_FRAMES) throw new Error("it never finished its loop");
    }
    enc.stdin.end();
    await finished;
    await rename(partial, path.join(out, job.file));
    return frames + 1;
  } finally {
    await send("Target.closeTarget", { targetId }).catch(() => {});
  }
};

/* ── All of them ────────────────────────────────────────────────────────── */

try {
  const res = await fetch(`${base}/api/creative`);
  if (!res.ok) throw new Error(`${base}/api/creative answered ${res.status}. Is the site running?`);
  const { data } = await res.json();
  /* A film that is already there is left alone, so a long run can be done
     in parts and picked up again. FORCE=1 films everything afresh (do that
     after changing an advert's words or motion). */
  const have = new Set(process.env.FORCE ? [] : (await readdir(out).catch(() => [])).filter((f) => f.endsWith(".mp4")));
  const jobs = data.videos.filter((v) => v.file.startsWith(only) && v.file.includes(shape) && !have.has(v.file));
  await mkdir(out, { recursive: true });
  console.log(`Filming ${jobs.length} of ${data.videos.length} with ${ffmpeg.bin}`);

  let done = 0;
  const failed = [];
  const queue = [...jobs];
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      for (let job = queue.shift(); job; job = queue.shift()) {
        try {
          const frames = await film(job);
          done += 1;
          console.log(`  ${done} / ${jobs.length}  ${job.file}  ${(frames / FPS).toFixed(1)}s`);
        } catch (error) {
          failed.push(job.file);
          await rm(path.join(out, `${job.file}.part.mp4`), { force: true });
          console.log(`  FAILED ${job.file}: ${error.message}`);
        }
      }
    }),
  );

  /* Add the films to the list the page reads, beside what is already there. */
  const listed = JSON.parse(await readFile(manifest, "utf8")).files.filter((f) => !f.endsWith(".mp4"));
  const wanted = new Set(data.videos.map((v) => v.file));
  const films = (await readdir(out)).filter((f) => wanted.has(f));
  await writeFile(manifest, `${JSON.stringify({ files: [...listed, ...films].sort() }, null, 2)}\n`);
  console.log(`Done. ${films.length} films listed.${failed.length ? ` ${failed.length} failed: ${failed.join(", ")}` : ""}`);
} finally {
  ws.close();
  browser.kill();
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
