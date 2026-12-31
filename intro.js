// Play on home entry only. Direct links to portfolio sections stay immediate.
(() => {
  const dialog = document.querySelector("#editor-intro");
  const logo = dialog.querySelector("img");
  const brand = document.querySelector(".brand img");
  const replay = document.querySelector("#intro-replay");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  const sound = dialog.querySelector("audio");
  const soundButton = dialog.querySelector(".intro-audio");
  let fallback, startedAt;

  function soundState(audible) {
    soundButton.classList.toggle("audible", audible);
    soundButton.setAttribute("aria-label", audible ? "Mute sound" : "Enable sound");
  }

  function elapsed() {
    const motion = logo.getAnimations().find(a => a.animationName === "logo-arrival");
    return Math.min(4, (motion?.currentTime ?? performance.now() - startedAt) / 1000);
  }

  function playSound() {
    sound.currentTime = elapsed();
    sound.play().catch(() => soundState(false));
  }

  sound.addEventListener("playing", () => {
    if (!dialog.open) return sound.pause();
    const time = elapsed();
    if (Math.abs(time - sound.currentTime) > .09) sound.currentTime = time;
    soundState(true);
  });
  sound.addEventListener("pause", () => soundState(false));
  soundButton.addEventListener("click", () => {
    if (sound.paused) playSound();
    else sound.pause();
  });

  function alignLogo() {
    const target = brand.getBoundingClientRect();
    dialog.style.setProperty("--ink-level", 1);
    dialog.style.setProperty("--dest-x", (target.left + target.width / 2 - dialog.clientWidth / 2) + "px");
    dialog.style.setProperty("--dest-y", (target.top + target.height / 2 - dialog.clientHeight / 2) + "px");
    dialog.style.setProperty("--dest-scale", target.width / logo.offsetWidth);
  }

  function finish() {
    clearTimeout(fallback);
    sound.pause();
    root.classList.remove("intro-open");
    if (dialog.open) dialog.close();
    if (location.hash === "#intro") {
      history.replaceState(history.state, "", location.pathname + location.search);
    }
  }

  function play() {
    if (dialog.open || (logo.complete && !logo.naturalWidth)) return;
    root.classList.add("intro-open");
    dialog.showModal();
    alignLogo();
    startedAt = performance.now();
    playSound();
    fallback = setTimeout(finish, reduced.matches ? 4000 : 5000);
  }

  root.classList.remove("intro-pending");
  if (typeof dialog.showModal !== "function") return;
  replay.hidden = false;
  replay.addEventListener("click", play);
  dialog.querySelector(".intro-stage").addEventListener("click", finish);
  dialog.addEventListener("cancel", finish);
  logo.addEventListener("error", finish);
  logo.addEventListener("animationend", event => {
    if (event.animationName === "logo-arrival") finish();
  });
  window.addEventListener("resize", () => { if (dialog.open) alignLogo(); });
  window.addEventListener("pagehide", finish);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && dialog.open) finish();
  });
  window.addEventListener("hashchange", () => {
    if (location.hash === "#intro" && !reduced.matches) play();
    else if (dialog.open) finish();
  });
  reduced.addEventListener("change", () => { if (dialog.open) finish(); });
  let seen = false;
  try {
    seen = localStorage.getItem("nart-intro") === "seen";
    if (!location.hash || location.hash === "#intro") localStorage.setItem("nart-intro","seen");
  } catch {}
  if ((!location.hash && !seen || location.hash === "#intro") && !reduced.matches && scrollY === 0) play();
})();
