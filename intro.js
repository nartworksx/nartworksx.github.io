import { createEditorFilm, duration } from "./intro-film.js";

// Mount only after the stylesheet is available, keeping the portfolio usable on a failed fetch.
const heroActions = document.querySelector(".hero-actions");
if (heroActions && typeof HTMLDialogElement !== "undefined" && HTMLDialogElement.prototype.showModal) {
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("./intro.css", import.meta.url).href;
  stylesheet.addEventListener("load", mount, { once: true });
  document.head.append(stylesheet);
}

function mount() {
  const template = document.createElement("template");
  template.innerHTML = `
    <button type="button" class="intro-replay" id="intro-replay" hidden>
      <span class="intro-replay-icon" aria-hidden="true">▶</span> Play intro
    </button>
    <dialog class="cut-dialog" id="editor-intro" aria-labelledby="cut-title" aria-describedby="cut-description">
      <h2 id="cut-title" class="sr-only">The Editor’s Cut by Muhammad Muhaimin</h2>
      <p id="cut-description" class="sr-only">
        An eight-second opening with on-set photography, an editing timeline, and selected projects.
        Play with sound to hear the original score and edit effects.
      </p>
      <div class="cut-transport-head" aria-hidden="true">
        <span class="cut-brand"><i></i>NARTWORKS</span>
        <span class="cut-time"><i></i><span id="cut-timecode">00:00:00:00</span></span>
      </div>
      <div class="cut-stage"><canvas id="cut-film" aria-hidden="true"></canvas></div>
      <div class="cut-transport-foot">
        <div class="cut-ruler" aria-hidden="true"><i></i><i></i><i></i><i></i><span id="cut-progress"></span></div>
        <div class="cut-controls">
          <button type="button" class="cut-sound" id="cut-sound" autofocus>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 9h4l5-4v14l-5-4H3z"/><path class="cut-sound-waves" d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/><path class="cut-sound-cross" d="m16 9 5 6m0-6-5 6"/>
            </svg>
            <span>Play with sound</span>
          </button>
          <button type="button" class="cut-skip" id="cut-skip">
            Skip intro <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h13m-5-5 5 5-5 5"/></svg>
          </button>
        </div>
      </div>
    </dialog>`;
  const replay = template.content.querySelector("#intro-replay");
  const dialog = template.content.querySelector("dialog");
  const canvas = dialog.querySelector("canvas");
  const film = createEditorFilm(canvas);
  if (!film) return;
  heroActions.append(replay);
  document.body.append(dialog);
  installIntro(film, dialog, replay, canvas);
}

function installIntro(film, dialog, replay, canvas) {
  const soundButton = document.getElementById("cut-sound");
  const soundText = soundButton.querySelector("span");
  const skipButton = document.getElementById("cut-skip");
  const timecode = document.getElementById("cut-timecode");
  const progress = document.getElementById("cut-progress");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const seenKey = "nartworks.editors-cut.v1";
  let audio, animation = 0, origin = 0, lastFrame = -1, audioRequest = 0;
  let mediaClock = false, soundPending = false, requestedAt = 0, shownThisPage = false;
  let lastMediaTime = 0, mediaAdvancedAt = 0;

  function hasSeen() {
    try { return shownThisPage || sessionStorage.getItem(seenKey) === "1"; }
    catch { return shownThisPage; }
  }

  function updateSoundLabel(label, audible = false) {
    soundText.textContent = label;
    soundButton.dataset.audible = String(audible);
  }

  function stopSound() {
    audioRequest++;
    mediaClock = false;
    soundPending = false;
    if (audio) audio.pause();
    updateSoundLabel("Play with sound");
  }

  function paint(t) {
    const frame = Math.min(duration*25-1, Math.max(0, Math.floor(t*25)));
    if (frame !== lastFrame) {
      lastFrame = frame;
      film.draw(frame / 25);
      const sec = String(Math.floor(frame / 25)).padStart(2, "0");
      const ff = String(frame % 25).padStart(2, "0");
      timecode.textContent = "00:00:" + sec + ":" + ff;
      progress.style.transform = "scaleX(" + Math.min(1,t/duration) + ")";
      dialog.style.opacity = String(Math.min(1,(duration-t)/.19));
    }
  }

  function closeIntro() {
    cancelAnimationFrame(animation);
    stopSound();
    document.documentElement.classList.remove("cut-open");
    if (dialog.open) dialog.close();
    if (location.hash === "#intro") {
      try { history.replaceState(history.state, "", location.pathname + location.search); }
      catch { /* A restricted file preview can still close the dialog. */ }
    }
  }

  function tick(now) {
    if (!dialog.open) return;
    let t = (now-origin) / 1000;
    if (soundPending) {
      // Allow a cold media fetch to land on the first frame. A slow connection can always continue.
      t = 0;
      if (now-requestedAt > 2400) {
        stopSound();
        origin = now;
      }
    } else if (mediaClock) {
      t = audio.currentTime;
      if (audio.ended) { closeIntro(); return; }
      if (t !== lastMediaTime) {
        lastMediaTime = t;
        mediaAdvancedAt = now;
      } else if (now-mediaAdvancedAt > 850) {
        // If the device interrupts audio, finish the film from its current frame.
        stopSound();
        origin = now-t*1000;
      }
    }
    if (t >= duration) { closeIntro(); return; }
    paint(t);
    animation = requestAnimationFrame(tick);
  }

  function playFromFirstBeat() {
    const request = ++audioRequest;
    mediaClock = false;
    soundPending = true;
    requestedAt = origin = performance.now();
    lastFrame = -1;
    paint(0);
    updateSoundLabel("Starting sound…");
    audio.muted = false;
    audio.currentTime = 0;
    audio.play().then(() => {
      if (request !== audioRequest || !dialog.open) return;
      soundPending = false;
      mediaClock = true;
      lastMediaTime = audio.currentTime;
      mediaAdvancedAt = performance.now();
      updateSoundLabel("Mute sound", true);
    }).catch(() => {
      if (request !== audioRequest) return;
      stopSound();
      origin = performance.now();
    });
  }

  function resize() {
    if (!dialog.open) return;
    const time = Math.max(0, lastFrame/25);
    film.resize();
    lastFrame = -1;
    paint(time);
  }

  function openIntro(withSound) {
    if (dialog.open || document.hidden) return;
    if (!audio) {
      audio = new Audio();
      audio.preload = "auto";
      audio.volume = .86;
      audio.src = new URL("assets/audio/editors-cut.m4a", document.baseURI).href;
    }
    film.prepare();
    dialog.showModal();
    shownThisPage = true;
    try { sessionStorage.setItem(seenKey,"1"); } catch { /* Storage is optional. */ }
    document.documentElement.classList.add("cut-open");
    film.resize();
    lastFrame = -1;
    origin = performance.now();
    paint(0);
    if (withSound) playFromFirstBeat();
    else updateSoundLabel("Play with sound");
    soundButton.focus({ preventScroll: true });
    animation = requestAnimationFrame(tick);
  }

  function maybeOpen() {
    if (reducedMotion.matches || document.hidden) return;
    if (location.hash === "#intro" || (!location.hash && !hasSeen())) openIntro(false);
  }

  soundButton.addEventListener("click", () => {
    if (soundPending) {
      stopSound();
      origin = performance.now();
    } else if (mediaClock) {
      audio.muted = !audio.muted;
      updateSoundLabel(audio.muted ? "Unmute sound" : "Mute sound", !audio.muted);
    } else playFromFirstBeat();
  });
  replay.hidden = false;
  replay.addEventListener("click", () => openIntro(true));
  skipButton.addEventListener("click", closeIntro);
  dialog.addEventListener("cancel", event => { event.preventDefault(); closeIntro(); });
  window.addEventListener("pagehide", () => { if (dialog.open) closeIntro(); });
  window.addEventListener("hashchange", () => {
    if (location.hash === "#intro") maybeOpen();
    else if (dialog.open) closeIntro();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && dialog.open) closeIntro();
    else if (!document.hidden) maybeOpen();
  });
  reducedMotion.addEventListener?.("change", () => { if (reducedMotion.matches && dialog.open) closeIntro(); });
  if (typeof ResizeObserver === "function") new ResizeObserver(resize).observe(canvas.parentElement);
  else window.addEventListener("resize", resize);
  maybeOpen();
}
