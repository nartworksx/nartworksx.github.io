(() => {
  const get = s => document.querySelector(s);
  const t = (en,ms) => bm ? ms : en;
  const project = title => projects.findIndex(p => p.title === title);
  function credit(button,title) {
    const index = project(title);
    button.addEventListener("click", () => openProject(index));
    button.title = title;
  }
  document.querySelectorAll("[data-credit]").forEach(b => credit(b,b.dataset.credit));

  // In points in seconds for the 48 fps master and its mobile rendition.
  const cuts = [
    [0,"Ngesot","Promo & teaser edit"],
    [1,"Satu Malam Di Pedajal","VTR / Camera / Promo edit"],
    [1.5,"Semua Perempuan Pandang Syahmie!","Video edit"],
    [3,"Bila Takdir Melarang Cinta","Trailer & highlights"],
    [4,"Weekend in Taipei","Promo edit"],
    [5,"Sepatu Merah Stileto","AI video & edit"],
    [6,"Semua Perempuan Pandang Syahmie!","Video edit"],
    [8,"Fakta Filem · EP 01–03",t("YouTube Shorts / Video edit","YouTube Shorts / Suntingan video")],
    [10,"Fakta Filem · EP 02–04",t("YouTube Shorts / Video edit","YouTube Shorts / Suntingan video")],
    [12,"Hanyut Dalam Rasa","Trailer edit"],
    [13,"Pejam","Trailer edit"],
    [13.5,"Ceraikan Aku Sekali Lagi","Teaser & highlights"],
    [14,"Saat Cinta Tergadai","AI video & edit"],
    [16,"Lakhus: Penghulu Jin","VTR"],
    [17,"Bila Raya Ibu Tiada","Sound / Trailer edit"],
    [18,"TVS: SITC","Episode edit"],
    [18.5,"Jangkar","VTR"],
    [19.5,"Nar’sata: Sekutu Setan","VTR"],
    [20,"J&S Surprise Video","AI video & edit"],
    [21.5,"Nar’sata: Sekutu Setan","VTR"],
    [22,"NARTWORKS 2.0",t("Explore archive","Buka arkib")]
  ];
  const cue = get("#cue");
  let current, locked = false;
  window.updateCue = time => {
    if (locked) return;
    const next = cuts.findLast(c => c[0] <= time);
    if (!next || current === next) return;
    current = next;
    cue.querySelector("small").textContent = translate(next[2]);
    cue.querySelector("b").textContent = next[1];
    if (!motion.matches) cue.querySelector("b").animate([{opacity:.5,transform:"translateY(4px)"},{opacity:1,transform:"none"}],150);
  };
  updateCue(reel.currentTime);
  // Keep the target stable while the visitor reaches for a fast cut.
  cue.onpointerdown = () => { locked = true; };
  cue.onpointercancel = () => { locked = false; };
  window.addEventListener("pointerup", () => {
    if (locked) setTimeout(() => { locked = false; }, 200);
  });
  cue.onclick = () => {
    const index = project(current[1]);
    locked = false;
    if (index >= 0) openProject(index);
    else {
      get(current[0] === 22 ? '[data-filter="all"]' : '[data-filter="shorts"]').click();
      get("#work").scrollIntoView({behavior:motion.matches?"instant":"smooth"});
    }
  };

  const featured = get(".notes small").textContent;
  const steps = [
    ["Idea","Idea","Through the portal","Merentas portal",
      "For this wedding surprise, I wanted a familiar face in an impossible situation. A ring of fire opens behind him. Where will he land?",
      "Untuk kejutan perkahwinan ini, saya letakkan wajah yang dikenali dalam dunia fantasi. Lingkaran api terbuka di belakangnya. Di mana dia akan mendarat?"],
    ["Script","Skrip","A change of place","Bertukar dunia",
      "Scene breakdown · He turns, reaches out and falls through a golden portal. The light fades from his face. Cut wide to a street lined with wooden shops.",
      "Pecahan babak · Dia berpaling, menghulurkan tangan lalu terjatuh ke dalam portal keemasan. Cahaya di wajahnya pudar. Potong ke syot luas deretan kedai kayu."],
    ["Board","Papan cerita","Six frames","Enam bingkai",
      "A storyboard reconstructed from the edit. Read left to right. Follow his outstretched hand as the sparks grow brighter, then look for the cut to the street.",
      "Papan cerita dibina semula daripada suntingan. Baca dari kiri ke kanan. Ikuti gerak tangannya ketika percikan api semakin terang hingga babak beralih ke jalan."],
    ["Prompt","Arahan","Light the portal","Cahaya portal",
      "Illustrative prompt · A man in a dark jacket reaches towards the camera. A golden portal spins behind him. Sparks light the edges of his sleeves. Keep his face in focus.",
      "Contoh arahan · Seorang lelaki berjaket gelap menghulurkan tangan ke arah kamera. Portal keemasan berputar di belakangnya. Percikan api menerangi lengan jaket. Kekalkan fokus pada wajahnya."],
    ["Edit","Sunting","Before & after","Sebelum & selepas",
      "Drag the divider to compare the earlier J&S cut with the final showreel. Notice how the wider frame draws your eye to his face and the arc of light.",
      "Seret garisan untuk membandingkan suntingan awal J&S dengan showreel akhir. Perhatikan bagaimana bingkai lebar menonjolkan wajahnya dan lengkungan cahaya."],
    ["Play","Tonton","Full film","Video penuh",
      "J&S Surprise Video · 02:26 · Stereo",
      "J&S Surprise Video · 02:26 · Stereo"]
  ];
  const scene = get("#scene"), wipe = get("#wipe"), rush = get("#rush"), graded = get("#graded");
  const advance = get("#advance"), stepsBar = get(".steps");
  const swap = get("#swap");
  const watch = get("#watch-js"), options = get("#film-options"), resolution = get("#film-quality");
  options.querySelector("span").textContent = t("Quality","Kualiti");
  const auto = resolution.options[0];
  function watchLabel() {
    const label = scene.paused
      ? (scene.currentTime && !scene.ended ? t("Resume film","Sambung video") : t("Watch full film","Tonton video penuh"))
      : t("Pause film","Jeda video");
    watch.textContent = (scene.paused ? "▶  " : "Ⅱ  ") + label + "  ·  02:26";
  }
  watchLabel();
  watch.onclick = () => {
    if (scene.paused) showStep(5);
    else scene.pause();
  };
  function playFilm() {
    scene.play().catch(error => {
      if (error.name === "NotAllowedError" && !scene.muted) {
        scene.muted = true;
        scene.play().catch(watchLabel);
      }
    });
  }
  function loadFilm(height) {
    const url = "assets/watch/js-" + height + ".mp4";
    auto.textContent = resolution.value === "auto" ? "Auto · " + height + "p" : "Auto";
    if (scene.getAttribute("src") === url && !scene.error) return;
    const at = scene.ended ? 0 : scene.currentTime;
    const playing = !scene.paused;
    scene.src = url;
    scene.preload = "metadata";
    if (at) scene.currentTime = at;
    if (playing) playFilm();
  }
  function chooseFilm() {
    const net = navigator.connection;
    const limited = net?.saveData || /2g|3g/.test(net?.effectiveType);
    loadFilm(resolution.value === "auto" ? (limited ? 720 : 1080) : resolution.value);
  }
  resolution.onchange = chooseFilm;
  let stall;
  scene.addEventListener("waiting", () => {
    clearTimeout(stall);
    stall = setTimeout(() => {
      if (resolution.value === "auto" && !scene.paused && scene.readyState < 3 && !scene.seeking)
        loadFilm(720);
    }, 2500);
  });
  for (const event of ["playing","pause","ended"]) scene.addEventListener(event, () => {
    clearTimeout(stall);
    watchLabel();
  });
  scene.addEventListener("error", () => {
    if (resolution.value === "auto" && scene.src.endsWith("js-1080.mp4") && !scene.hidden) {
      loadFilm(720);
      playFilm();
    } else if (!scene.hidden) {
      get(".notes p").textContent = t("Playback failed. Choose another quality or retry.","Video gagal dimainkan. Tukar kualiti atau cuba lagi.");
    }
  });
  let door = false;
  function compare() {
    rush.src = door ? "assets/edition/door.webp" : "assets/edition/js-source.webp";
    graded.src = door ? "assets/edition/door-cut.webp" : "assets/edition/js-cut.webp";
    swap.textContent = door ? "↔ " + featured : "↔ Syahmie";
    get(".notes small").textContent = door ? "Semua Perempuan Pandang Syahmie!" : featured;
    get(".notes p").textContent = door
      ? t("Drag to compare the Syahmie source clip and the final showreel crop. Notice the space above the doorway.","Seret untuk bandingkan klip sumber Syahmie dengan bingkai showreel. Perhatikan ruang di atas pintu.")
      : steps[4][bm?5:4];
  }
  swap.onclick=()=>{door=!door;compare()};
  let stage = 0;
  function showStep(i) {
    stage = i;
    swap.hidden = i!==4;
    get(".notes small").textContent = featured;
    const data = steps[i];
    get(".notes h3").textContent = data[bm?3:2];
    get(".notes p").textContent = data[bm?5:4];
    advance.textContent = i===5 ? t("Project details ↗","Butiran projek ↗") : t("Next","Seterusnya")+" / "+steps[i+1][bm?1:0]+" →";
    [...stepsBar.children].forEach((b,j)=>b.setAttribute("aria-pressed", String(i===j)));
    rush.hidden = i===5;
    rush.src = i < 3 ? "assets/edition/js-board.webp" : "assets/edition/js-source.webp";
    rush.dataset.stage = i;
    scene.hidden = i!==5;
    options.hidden = i!==5;
    graded.hidden = wipe.hidden = i!==4;
    if(i===4) {door=false;compare()}
    if (i===5) {
      const bounds = scene.getBoundingClientRect();
      if (bounds.top < header.offsetHeight || bounds.bottom > innerHeight)
        scene.scrollIntoView({block:"center",behavior:"instant"});
      if (!scene.hasAttribute("src") || scene.error) chooseFilm();
      playFilm();
    }
    else scene.pause();
  }
  steps.forEach((row,i)=>{
    const b=document.createElement("button");
    b.innerHTML="<small>0"+(i+1)+"</small>"+row[bm?1:0];
    b.onclick=()=>showStep(i);
    stepsBar.append(b);
  });
  showStep(0);
  advance.onclick=()=>stage===5 ? openProject(project(featured)) : showStep(stage+1);
  wipe.querySelector("input").oninput = e=>get(".monitor").style.setProperty("--split",e.target.value+"%");

  const studies = [
    ["Sepatu Merah Stileto",
      "Keep two characters recognisable as the story moves from a living room to a busy market.",
      "Kekalkan rupa dua watak dari ruang tamu ke pasar yang sibuk.",
      "I planned the shots on a storyboard and checked the generated characters across locations. Look for the green top and white jacket in both scenes.",
      "Saya susun syot pada papan cerita dan semak rupa watak di lokasi berbeza. Perhatikan baju hijau dan jaket putih dalam kedua-dua babak.",
      "Episodes and promotional clips for MetroWealth Pictures.","Episod dan klip promosi untuk MetroWealth Pictures."],
    ["Jangan Pandang Belakang 2",
      "Support the camera team on set and carry the film into its release campaign.","Bantu kru kamera di set dan teruskan kerja untuk kempen tayangan.",
      "I handled video playback and assisted the camera team as third assistant camera. In post, I cut material for both the film and its soundtrack.",
      "Saya mengendalikan main balik video dan bertugas sebagai pembantu kamera ketiga. Dalam pascaproduksi saya menyunting bahan promosi filem dan lagu tema.",
      "Promotional and soundtrack edits for the November 2024 release.","Suntingan promosi dan lagu tema untuk tayangan November 2024."],
    ["Saat Cinta Tergadai",
      "Reveal that the courtroom scene is a nightmare.","Dedahkan bahawa babak mahkamah itu mimpi ngeri.",
      "I used AI to develop the script, storyboard and shots. I cut from the laughing judge to a close-up of a woman waking up.",
      "Saya menggunakan AI untuk membina skrip, papan cerita dan syot. Saya potong daripada hakim yang ketawa ke syot dekat wajah wanita yang tersedar.",
      "An AI drama for YouTube.","Drama AI untuk YouTube."]
  ];
  for (const data of studies) {
    const details = document.createElement("details");
    details.name = "study";
    const summary = document.createElement("summary");
    summary.textContent = data[0];
    details.append(summary);
    const body = document.createElement("div");
    const video = document.createElement("video");
    video.src = "assets/previews/"+projects[project(data[0])].image.split("/").pop().split(".")[0]+".mp4";
    video.controls = video.playsInline = video.muted = true;
    video.preload = "none";
    video.poster = projects[project(data[0])].image;
    details.ontoggle = () => { if (!details.open) video.pause(); };
    body.append(video);
    const notes = document.createElement("div");
    [t("Brief","Matlamat"),t("Process","Proses"),t("Delivery","Hasil")].forEach((s,i)=>{
      const p=document.createElement("p");
      p.innerHTML="<small>"+s+"</small>"+data[1+2*i+Number(bm)];
      notes.append(p);
    });
    const button=document.createElement("button");
    button.textContent=t("View credits ↗","Lihat kredit ↗");
    credit(button,data[0]);
    notes.append(button);
    body.append(notes);
    details.append(body);
    get(".studies").append(details);
  }
  const films = document.querySelectorAll("#lab video");
  const stopFilms = new IntersectionObserver(entries => {
    for(const e of entries) {
      if(e.isIntersecting || e.target.paused) continue;
      const bounds=e.target.getBoundingClientRect();
      if(!bounds.height || bounds.bottom<=0 || bounds.top>=innerHeight) e.target.pause();
    }
  });
  films.forEach(v=>{
    stopFilms.observe(v);
    v.addEventListener("play",()=>films.forEach(other=>{if(v!==other)other.pause()}));
    document.addEventListener("project-view",()=>v.pause());
  });

  for (const [year,title,role] of [
    ["2024","Jangan Pandang Belakang 2",t("Camera crew to campaign edits","Dari kru kamera ke suntingan kempen")],
    ["2025","Pejam",t("Trailer and audience reactions","Treler dan reaksi penonton")],
    ["2026","Jangkar",t("On-set video playback","Main balik video di set")]
  ]) {
    const b=document.createElement("button");
    b.className="reveal";
    b.innerHTML="<small>"+year+"</small><b>"+title+" ↗</b><span>"+role+"</span>";
    credit(b,title);
    get(".milestones").append(b);
  }
  observeReveals(get(".milestones"));

  // The showreel speaker also controls the short interface tones.
  let context;
  document.addEventListener("click", event=>{
    if (reel.muted || !reel.volume || !event.target.closest(".steps button,summary,.filters button,.milestones button,#cue")) return;
    if (!window.AudioContext) return;
    context ??= new AudioContext();
    if(context.state==="suspended") context.resume().catch(()=>{});
    const at=context.currentTime, note=context.createOscillator(), gain=context.createGain();
    note.frequency.setValueAtTime(430,at);
    note.frequency.exponentialRampToValueAtTime(86,at+.095);
    gain.gain.setValueAtTime(.0001,at);
    gain.gain.exponentialRampToValueAtTime(.055*reel.volume,at+.006);
    gain.gain.exponentialRampToValueAtTime(.0001,at+.12);
    note.connect(gain).connect(context.destination);
    note.start(at); note.stop(at+.13);
  });
  // Optional analytics adapter. No third-party requests by default.
  document.addEventListener("project-view", e => {
    window.dataLayer ??= [];
    window.dataLayer.push({event:"project_view", project_title:e.detail});
  });
})();
