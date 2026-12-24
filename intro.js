// Play on home entry only. Direct links to portfolio sections stay immediate.
(() => {
  const dialog = document.querySelector("#editor-intro");
  const logo = dialog.querySelector("img");
  const brand = document.querySelector(".brand img");
  const replay = document.querySelector("#intro-replay");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  let fallback;

  function alignLogo() {
    const target = brand.getBoundingClientRect();
    dialog.style.setProperty("--ink-level", brand.closest(".is-scrolled") ? 1 : 0);
    dialog.style.setProperty("--dest-x", (target.left + target.width / 2 - dialog.clientWidth / 2) + "px");
    dialog.style.setProperty("--dest-y", (target.top + target.height / 2 - dialog.clientHeight / 2) + "px");
    dialog.style.setProperty("--dest-scale", target.width / logo.offsetWidth);
  }

  function finish() {
    clearTimeout(fallback);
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
    fallback = setTimeout(finish, reduced.matches ? 4000 : 5000);
  }

  root.classList.remove("intro-pending");
  if (typeof dialog.showModal !== "function") return;
  replay.hidden = false;
  replay.addEventListener("click", play);
  dialog.addEventListener("click", finish);
  dialog.addEventListener("cancel", finish);
  logo.addEventListener("error", finish);
  logo.addEventListener("animationend", event => {
    if (event.animationName === "logo-arrival") finish();
  });
  window.addEventListener("resize", () => { if (dialog.open) alignLogo(); });
  window.addEventListener("pagehide", finish);
  window.addEventListener("hashchange", () => {
    if (location.hash === "#intro" && !reduced.matches) play();
    else if (dialog.open) finish();
  });
  reduced.addEventListener("change", () => { if (dialog.open) finish(); });
  if ((!location.hash || location.hash === "#intro") && !reduced.matches && scrollY === 0) play();
})();
