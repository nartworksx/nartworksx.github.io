(() => {
  const studio = document.querySelector("#studio");
  const get = selector => studio.querySelector(selector);
  const screen = get(".studio-screen img");
  const viewer = get("#studio-viewer");
  const film = viewer.querySelector("video");
  const full = viewer.querySelector("img");
  const captions = {
    Polished: "Mix dialogue, music and effects on separate tracks.",
    TimelineReady: "Arrange audio for edits up to two hours long.",
    Inspector: "Check loudness and peak levels before exporting.",
    Report: "Review the noise and room reflections removed from a take."
  };
  function select(button) {
    for (const peer of button.parentElement.children) {
      peer.setAttribute("aria-pressed", String(peer === button));
    }
  }
  for (const button of studio.querySelectorAll("[data-shot]")) {
    button.addEventListener("click", () => {
      select(button);
      const id = button.dataset.shot;
      screen.src = "assets/studio/" + id + ".png";
      screen.alt = "EditorLab MY Studio — " + button.textContent;
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        screen.animate([{ opacity:.55, transform:"scale(1.02)" }, { opacity:1, transform:"scale(1)" }], {duration:240});
      }
      get(".studio-caption").textContent = translate(captions[id]);
    });
  }
  function openViewer(video) {
    stop();
    full.hidden = video;
    film.hidden = !video;
    if (video) film.src = "assets/studio/showcase.mp4";
    else {
      full.src = screen.src;
      full.alt = screen.alt;
    }
    viewer.showModal();
    document.body.classList.add("modal-open");
    if (video) film.play().catch(() => {});
  }
  get(".studio-watch").onclick = () => openViewer(true);
  get(".studio-screen").onclick = () => openViewer(false);
  full.onclick = event => {
    const rect = full.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    if (viewer.classList.toggle("zoomed")) {
      viewer.scrollLeft = x * full.width - viewer.clientWidth / 2;
      viewer.scrollTop = y * full.height - viewer.clientHeight / 2;
    }
  };
  viewer.querySelector("button").onclick = () => viewer.close();
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  viewer.addEventListener("close", () => {
    viewer.classList.remove("zoomed");
    film.pause();
    film.removeAttribute("src");
    film.load();
    document.body.classList.remove("modal-open");
  });

  const hints = {
    Noise: "Listen for the hiss between words.",
    Room: "Listen for the echo at the end of each phrase.",
    Repair: "Compare the quietest words with the loudest ones."
  };
  const button = get(".lab-play");
  const note = get(".lab-note");
  const canvas = get(".lab-wave canvas");
  const paint = canvas.getContext("2d");
  const seek = get(".lab-wave input");
  const time = get(".lab-time");
  const meter = document.createElement("span");
  meter.className = "lab-meter";
  meter.setAttribute("aria-hidden", "true");
  const bars = [.22,.45,.73,.38,1,.65,.3,.52,.18].map(level => {
    const bar = document.createElement("i");
    bar.style.setProperty("--level", level);
    meter.append(bar);
    return bar;
  });
  get("#lab-title").append(meter);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const buffers = new Map();
  let audio, pair, nodes, frame, offset = 0, start = 0, version = 0;
  let sample = "Noise", pending = false, generation = 0;
  let peaks = [];
  const clock = seconds => "0:" + String(Math.floor(seconds)).padStart(2, "0");
  const position = () => nodes ? Math.min(+seek.max, audio.currentTime - start) : offset;

  function measure() {
    const scale = Math.min(2, devicePixelRatio);
    canvas.width = canvas.clientWidth * scale;
    canvas.height = canvas.clientHeight * scale;
    const data = pair?.[version].getChannelData(0);
    const bars = Math.max(1, Math.floor(canvas.clientWidth / 4));
    peaks = Array.from({length:bars}, (_, i) => {
      if (!data) return 0;
      const step = data.length / bars;
      let peak = 0;
      for (let j = Math.floor(i * step); j < (i + 1) * step; j += 4) peak = Math.max(peak, Math.abs(data[j]));
      return Math.min(1, Math.sqrt(peak * 1.45));
    });
    draw();
  }
  function draw() {
    const t = position();
    const ratio = t / +seek.max;
    if (nodes && !reduced.matches) {
      const index = Math.floor(ratio * peaks.length);
      bars.forEach((bar, i) => {
        bar.style.transform = "scaleY(" + Math.max(.12, peaks[index+i-4] || 0) + ")";
      });
    }
    const w = canvas.width, h = canvas.height, dx = w / peaks.length;
    paint.clearRect(0, 0, w, h);
    peaks.forEach((peak, i) => {
      const height = Math.max(3, h * peak);
      paint.fillStyle = i / peaks.length < ratio ? "#ff754e" : version ? "#ffad7d" : "#918782";
      paint.fillRect(i * dx, (h-height)/2, dx*.63, height);
    });
    paint.fillStyle = "#fff";
    paint.fillRect(ratio*w, 0, 2, h);
    seek.value = t;
    const display = clock(t) + " / " + clock(+seek.max);
    if (time.textContent !== display) {
      time.textContent = display;
      seek.setAttribute("aria-valuetext", display);
    }
  }
  function tick() {
    draw();
    frame = requestAnimationFrame(tick);
  }
  function controls() {
    button.textContent = nodes ? "Ⅱ" : pending ? "…" : "▶";
    button.setAttribute("aria-label", nodes ? "Pause audio sample" : pending ? "Cancel audio loading" : "Play audio sample");
  }
  function stop(reset = false) {
    generation++;
    pending = false;
    offset = reset ? 0 : position();
    if (nodes) {
      for (const {source, gain} of nodes) {
        source.onended = null;
        source.stop();
        source.disconnect();
        gain.disconnect();
      }
      nodes = null;
    }
    cancelAnimationFrame(frame);
    bars.forEach(bar => bar.style.removeProperty("transform"));
    controls();
    draw();
  }

  // Each recording holds two level-matched takes with one second of silence between them.
  async function decode(id) {
    const response = await fetch("assets/studio/" + id + ".flac");
    if (!response.ok) throw Error("Sample unavailable");
    const decoder = new OfflineAudioContext(2, 1, 48000);
    const data = await decoder.decodeAudioData(await response.arrayBuffer());
    const length = Math.floor((data.length - data.sampleRate) / 2);
    return [0, length + data.sampleRate].map(from => {
      const part = decoder.createBuffer(data.numberOfChannels, length, data.sampleRate);
      for (let i = 0; i < data.numberOfChannels; i++) {
        part.copyToChannel(data.getChannelData(i).subarray(from, from + length), i);
      }
      return part;
    });
  }
  async function load() {
    const id = sample;
    if (!buffers.has(id)) buffers.set(id, decode(id));
    try {
      const result = await buffers.get(id);
      if (id !== sample) return;
      pair = result;
      seek.max = pair[0].duration;
      note.textContent = (bm ? "Tukar antara Sebelum dan Selepas. " : "Switch between Before and After as you listen. ") + translate(hints[id]);
      measure();
    } catch {
      buffers.delete(id);
      if (id === sample) note.textContent = "Sample unavailable. Press play to retry.";
    }
  }
  async function play() {
    const token = ++generation;
    pending = true;
    controls();
    try {
      audio ??= new AudioContext();
      await audio.resume();
      if (!pair) await load();
      if (token !== generation) return;
      pending = false;
      if (!pair) return controls();
      if (offset >= +seek.max) offset = 0;
      const now = audio.currentTime;
      start = now - offset;
      nodes = pair.map((buffer, i) => {
        const source = audio.createBufferSource();
        const gain = audio.createGain();
        gain.gain.value = Number(i === version);
        source.buffer = buffer;
        source.connect(gain).connect(audio.destination);
        source.start(now, offset);
        return {source, gain};
      });
      nodes[0].source.onended = () => stop(true);
      controls();
      tick();
    } catch {
      stop();
      note.textContent = "Audio could not start. Press play to retry.";
    }
  }
  button.onclick = () => nodes || pending ? stop() : play();
  for (const option of studio.querySelectorAll("[data-sample]")) {
    option.onclick = () => {
      if (sample === option.dataset.sample) return;
      const resume = nodes || pending;
      stop(true);
      sample = option.dataset.sample;
      select(option);
      pair = null;
      measure();
      note.textContent = "Loading sample…";
      if (resume) play();
      else load();
    };
  }
  studio.querySelectorAll(".lab-ab button").forEach((option, i) => {
    option.onclick = () => {
      version = i;
      select(option);
      nodes?.forEach(({gain}, index) => {
        gain.gain.setTargetAtTime(Number(index === i), audio.currentTime, .008);
      });
      measure();
    };
  });
  seek.oninput = () => {
    const resume = nodes || pending;
    const next = +seek.value;
    stop();
    offset = next;
    draw();
    if (resume) play();
  };
  new ResizeObserver(measure).observe(canvas);
  const preload = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !navigator.connection?.saveData) {
      preload.disconnect();
      load();
    }
  }, {rootMargin:"220px"});
  preload.observe(get(".studio-lab"));
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && (nodes || pending)) stop();
  }).observe(get(".studio-lab"));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
      film.pause();
    }
  });
  document.addEventListener("play", event => {
    if (event.target instanceof HTMLMediaElement && !event.target.muted && (nodes || pending)) stop();
  }, true);
})();
