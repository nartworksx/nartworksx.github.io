function shortEpisode(number, title, topic, link) {
  const episode = String(number).padStart(2, "0");
  const slug = "fakta-filem-" + episode;
  return {
    title, category: "shorts", categoryLabel: "YouTube Shorts · EditorLabMY",
    meta: "Fakta Filem · EP " + episode,
    image: "assets/images/" + slug + ".webp",
    imageAlt: "Fakta Filem " + episode + " cover — " + title,
    video: "assets/watch/" + slug + ".mp4",
    roles: [topic], link, linkLabel: "Open episode on Drive"
  };
}

const projects = [
  {
    title: "Ceraikan Aku Sekali Lagi",
    category: "content",
    categoryLabel: "Drama · iQIYI",
    meta: "Teaser & highlight editing",
    image: "assets/images/ceraikan-aku-sekali-lagi.webp",
    imageAlt: "Rose-gold title artwork for Ceraikan Aku Sekali Lagi",
    landscapeArtwork: true,
    roles: ["Edited the series teaser", "Cut episodic highlights for the promotional campaign"],
    link: "https://drive.google.com/file/d/1L7cW5mY8dPAwIEedLo9PcW0_mny5ZAx7/view?usp=drivesdk",
    linkLabel: "Watch Teaser 1"
  },
  {
    title: "Sepatu Merah Stileto",
    category: "ai",
    categoryLabel: "AI drama · MetroWealth Pictures",
    meta: "AI production & video editing",
    image: "assets/images/sepatu-merah-stileto.webp",
    imageAlt: "Leto and Stila react to a flying catfish in the Episode 1 artwork",
    landscapeArtwork: true,
    roles: ["Planned shots and storyboards", "Generated AI video and maintained character continuity", "Edited episodes and promotional clips"],
    link: "https://drive.google.com/drive/folders/1xfvUK9_s5NnjOc8kc-8mI-Iz7E8_iVb3",
    linkLabel: "View episodes on Google Drive"
  },
  {
    title: "Semua Perempuan Pandang Syahmie!",
    category: "content", categoryLabel: "AI Team · Alief Irfan",
    meta: "Syahmie · Video editing",
    image: "assets/images/syahmie.webp",
    imageAlt: "Syahmie surrounded by the AI Team cast",
    landscapeArtwork: true,
    video: "assets/watch/syahmie.mp4",
    roles: ["Watch the 50-second preview here or open the full video on Google Drive."],
    link: "https://drive.google.com/file/d/1Ihem18WjXxHRPgQoYj80nwRWNlJklMGp/view?usp=drivesdk",
    linkLabel: "Watch full video"
  },
  {
    title: "Jangan Pandang Belakang 2",
    category: "film",
    categoryLabel: "Film",
    meta: "Released 21 November 2024",
    image: "assets/images/jangan-pandang-belakang-2.jpg",
    imageAlt: "Official poster for Jangan Pandang Belakang 2",
    roles: ["VTR technical crew", "3rd assistant camera", "Edited promotional and OST content"],
    director: "Directed by Pierre Andre",
    link: "https://drive.google.com/drive/folders/1RM4dKGMk0e_vhGbLyf4Jf1x93c4dyEWb?usp=sharing"
  },
  {
    title: "Ngesot",
    category: "film",
    categoryLabel: "Film",
    meta: "Released 9 May 2024",
    image: "assets/images/ngesot.jpg",
    imageAlt: "Official poster for Ngesot",
    roles: ["Edited social media promos", "Edited a TMO teaser"],
    director: "Directed by Ayez Shaukat",
    link: "https://drive.google.com/drive/folders/1zLjmy0KZ9Z-CmXHDtelpR46m0f_F35C9?usp=sharing"
  },
  shortEpisode(1, "Mana Pergi Mic Ni?!", "How boom operators capture dialogue while keeping the microphone out of frame.", "https://drive.google.com/file/d/1yHPvd_-EPKzMyIvsa82Oxiyi6pKhESwl/view?usp=drivesdk"),
  shortEpisode(2, "Kenapa Tepuk Papan Ni?!", "How a clapperboard helps editors sync sound with picture.", "https://drive.google.com/file/d/1fXjrTZtbSOd3dxMoowx0e3ocFxxtqjGi/view?usp=drivesdk"),
  shortEpisode(3, "Siapa Tambah Air Ni?!", "How a changing drink level gives away a continuity error.", "https://drive.google.com/file/d/14pJNyusuiiKJlE99hfslvuhtKsAT1O7U/view?usp=drivesdk"),
  shortEpisode(4, "Mana Pergi Bola Ni?!", "How chroma key makes a green ball disappear on screen.", "https://drive.google.com/file/d/1hoT1eOFIVncNKKoVHTpxWNuZsXXqkBMr/view?usp=drivesdk"),
  {
    title: "Satu Malam Di Pedajal",
    category: "film",
    categoryLabel: "Film",
    meta: "Released 2025",
    image: "assets/images/satu-malam-di-pedajal.jpg",
    imageAlt: "Official poster for Satu Malam Di Pedajal",
    roles: ["VTR technical crew", "3rd assistant camera", "Edited social media promos"],
    director: "Directed by Pierre Andre",
    link: "https://drive.google.com/drive/folders/13zSuDSIwRVtpRIFz1-p8Z2dZDAt30d0s?usp=sharing"
  },
  {
    title: "Lakhus: Penghulu Jin",
    category: "film",
    categoryLabel: "Film",
    meta: "Coming soon",
    image: "assets/images/lakhus-penghulu-jin.png",
    imageAlt: "Official poster for Lakhus: Penghulu Jin",
    roles: ["VTR technical crew"],
    director: "Directed by Azmir Affandi",
    link: "https://drive.google.com/drive/folders/1zjNylIZDcgIfa5Z7bVD76RsIUE9mEJnF?usp=sharing"
  },
  {
    title: "Nar’sata: Sekutu Setan",
    category: "film",
    categoryLabel: "Film",
    meta: "Coming soon",
    image: "assets/images/narsata-sekutu-setan.jpg",
    imageAlt: "Official poster for Nar’sata: Sekutu Setan",
    roles: ["VTR technical crew"],
    director: "Directed by Pierre Andre",
    link: "https://drive.google.com/drive/folders/1JbypsxhEhh0VaDUfaKG8JnJh4sFbmbx9?usp=sharing"
  },
  {
    title: "Malam Gala Pontianak 200KG",
    category: "film",
    categoryLabel: "Film",
    meta: "Released 5 September 2024",
    image: "assets/images/pontianak-200kg.jpg",
    imageAlt: "Official poster for Pontianak 200KG",
    roles: ["Media photographer at the gala premiere"],
    link: "https://drive.google.com/drive/folders/1i4_yC5GKtoJCPj2trxjMtbaMA7G-V53D?usp=sharing"
  },
  {
    title: "Weekend in Taipei",
    category: "film",
    categoryLabel: "Film",
    meta: "Released 7 November 2024",
    image: "assets/images/weekend-in-taipei.jpg",
    imageAlt: "Official poster for Weekend in Taipei",
    roles: ["Edited a promotional video", "Edited an audience feedback video"],
    link: "https://drive.google.com/drive/folders/1M7nkfv09VQwkRWLnJQGRa2bGstRY5-ba?usp=sharing"
  },
  {
    title: "Pejam",
    category: "film",
    categoryLabel: "Film",
    meta: "Released 4 September 2025",
    image: "assets/images/pejam.jpg",
    imageAlt: "Official poster for Pejam",
    roles: ["Edited the trailer", "Edited an audience feedback video"]
  },
  {
    title: "Jangkar",
    category: "film",
    categoryLabel: "Film",
    meta: "In cinemas 3 December 2026",
    image: "assets/images/jangkar.jpg",
    imageAlt: "Official poster for Jangkar: Forgotten Heroes",
    roles: ["VTR technical crew"]
  },
  {
    title: "Saat Cinta Tergadai",
    category: "ai",
    categoryLabel: "AI content",
    meta: "AI drama · YouTube",
    image: "assets/images/saat-cinta-tergadai.jpg",
    imageAlt: "Scene artwork for Saat Cinta Tergadai",
    roles: [
      "AI script and storyboard",
      "Generated props, locations and wardrobe",
      "Prompt and AI video generation",
      "Final edit and delivery"
    ]
  },
  {
    title: "J&S Surprise Video",
    category: "ai",
    categoryLabel: "AI content",
    meta: "Wedding surprise",
    image: "assets/images/j-s-surprise-video.jpg",
    video: "assets/watch/js-1080.mp4",
    playFromArchive: true,
    imageAlt: "Scene artwork for J&S Surprise Video",
    roles: [
      "AI script and storyboard",
      "Generated props, locations and wardrobe",
      "Prompt and AI video generation",
      "Final edit and delivery"
    ]
  },
  {
    title: "Belahan Iblis",
    category: "content",
    categoryLabel: "Short film",
    meta: "Post-production",
    image: "assets/images/belahan-iblis.jpg",
    imageAlt: "Artwork for Belahan Iblis",
    roles: ["Offline and online edit", "Subtitles", "SFX and music", "Graphics"],
    link: "https://drive.google.com/drive/folders/1eEhHBecEXWgc4NQyFqIWh3-NKBlqujXM?usp=sharing"
  },
  {
    title: "Bunga Salju",
    category: "content",
    categoryLabel: "Drama · Astro Ria",
    meta: "Promo editing",
    image: "assets/images/bunga-salju.jpg",
    imageAlt: "Official artwork for Bunga Salju",
    roles: ["Edited daily promo clips", "Edited weekly TV promos for Astro"],
    link: "https://drive.google.com/drive/folders/1oNMVrDyGASDphP2S0zUGs_2YVRCrr7qV?usp=sharing"
  },
  {
    title: "Sayangku Cikgu Hania",
    category: "content",
    categoryLabel: "Drama · RTM",
    meta: "Promo editing",
    image: "assets/images/sayangku-cikgu-hania.jpg",
    imageAlt: "Official artwork for Sayangku Cikgu Hania",
    roles: ["Edited episodic promotional videos"],
    link: "https://drive.google.com/drive/folders/1mxMM1S7QFa8eTTHXRkDTR_J-l8RpLqZm?usp=sharing"
  },
  {
    title: "Bila Takdir Melarang Cinta",
    category: "content",
    categoryLabel: "Drama · iQIYI",
    meta: "Promo & trailer editing",
    image: "assets/images/bila-takdir-melarang-cinta.jpg",
    imageAlt: "Official poster for Bila Takdir Melarang Cinta",
    roles: ["Edited episodic highlights", "Edited the trailer"],
    link: "https://drive.google.com/drive/folders/1bvvrgm4TbyeiCsn-rWwVJn6lV1bcHMuz?usp=sharing"
  },
  {
    title: "Dendam Seorang Madu",
    category: "content",
    categoryLabel: "Drama · Astro",
    meta: "Campaign editing",
    image: "assets/images/dendam-seorang-madu.jpg",
    imageAlt: "Official artwork for Dendam Seorang Madu",
    roles: ["Edited the trailer", "Edited character teasers", "Edited weekly trailers and daily clips"],
    link: "https://drive.google.com/drive/folders/1nMuUqhi490vyLJSnhVtpyOTxoYep3awQ?usp=sharing"
  },
  {
    title: "Thariq Ridzwan",
    category: "content",
    categoryLabel: "Drama · Astro",
    meta: "Weekly trailer editing",
    image: "assets/images/thariq-ridzwan.jpg",
    imageAlt: "Official artwork for Thariq Ridzwan",
    roles: ["Edited weekly trailers"],
    link: "https://drive.google.com/drive/folders/1crUZEc_zl6nYFNhREmBsUBFdASP3gJ8Z?usp=sharing"
  },
  {
    title: "Safira",
    category: "content",
    categoryLabel: "Drama · iQIYI",
    meta: "Episodic & branded editing",
    image: "assets/images/safira.jpg",
    imageAlt: "Official poster for Safira",
    roles: ["Edited episodic content", "Edited Mentos and Safi product-placement videos"],
    link: "https://drive.google.com/drive/folders/1K3phpWcARPmFmnuoie7QQjR7fGNWJlN1?usp=sharing"
  },
  {
    title: "TVS: SITC",
    category: "content",
    categoryLabel: "Drama · TV Sarawak",
    meta: "Episodes 5 & 7",
    image: "assets/images/tvs-sitc.jpg",
    imageAlt: "Official poster for SITC",
    roles: ["Edited episodes 5 and 7", "Offline and online edit", "Trailer and teaser editing"]
  },
  {
    title: "Stesen Cinta: BHPetrol",
    category: "content",
    categoryLabel: "Television commercial",
    meta: "Drama-format TVC",
    image: "assets/images/stesen-cinta-bhpetrol.jpg",
    imageAlt: "Official poster for Stesen Cinta: BHPetrol",
    roles: ["Production sound / audioman"]
  },
  {
    title: "Secebis Kasih Ayah",
    category: "content",
    categoryLabel: "Drama Lit · YouTube",
    meta: "Production & post",
    image: "assets/images/secebis-kasih-ayah.jpg",
    imageAlt: "Official poster for Secebis Kasih Ayah",
    roles: ["Production sound / audioman", "Edited the trailer"]
  },
  {
    title: "Bila Raya Ibu Tiada",
    category: "content",
    categoryLabel: "Drama Lit · YouTube",
    meta: "Production & post",
    image: "assets/images/bila-raya-ibu-tiada.jpg",
    imageAlt: "Official artwork for Bila Raya Ibu Tiada",
    roles: ["Production sound / audioman", "Edited the trailer"]
  },
  {
    title: "Hanyut Dalam Rasa",
    category: "content",
    categoryLabel: "Drama Lit · YouTube",
    meta: "Trailer editing",
    image: "assets/images/hanyut-dalam-rasa.jpg",
    imageAlt: "Official poster for Hanyut Dalam Rasa",
    roles: ["Edited the trailer"]
  },
  {
    title: "Top50",
    category: "content",
    categoryLabel: "Gameshow · YouTube",
    meta: "Production & editing",
    image: "assets/images/top50.jpg",
    imageAlt: "Artwork for the Top50 gameshow",
    roles: ["Production sound / audioman", "Edited the content"],
    link: "https://drive.google.com/drive/folders/11pGSmZkNHcPz3EA9YnOPB5hu5DTJA2qO?usp=sharing"
  },
  {
    title: "10 Hari Cinta",
    category: "content",
    categoryLabel: "Reality show · YouTube",
    meta: "Production & offline edit",
    image: "assets/images/10-hari-cinta.jpg",
    imageAlt: "Official artwork for 10 Hari Cinta",
    roles: ["Production sound and technical crew", "Offline content edit"],
    link: "https://drive.google.com/drive/folders/1JuFf69M72mSocCQ6NoHF2BCGz7lGqdpX?usp=sharing"
  },
  {
    title: "Jaecoo",
    category: "content",
    categoryLabel: "Branded social media",
    meta: "Automotive content",
    image: "assets/images/jaecoo.jpg",
    imageAlt: "Jaecoo social media campaign artwork",
    roles: ["Edited branded social media content"],
    link: "https://drive.google.com/drive/folders/1hukBd-7PMNMZZQSzZdNrvqxhLKY-F-MF?usp=sharing"
  }
];

if (bm) for (const project of projects) {
  project.categoryLabel = translate(project.categoryLabel);
  project.meta = translate(project.meta);
}
const grid = document.querySelector("#project-grid");
const filters = [...document.querySelectorAll("[data-filter]")];
const projectCount = document.querySelector("#project-count");
const modal = document.querySelector("#project-modal");
const modalVisual = document.querySelector("#modal-visual");
const modalCategory = document.querySelector("#modal-category");
const modalTitle = document.querySelector("#modal-title");
const modalMeta = document.querySelector("#modal-meta");
const modalRoles = document.querySelector("#modal-roles");
const modalDirector = document.querySelector("#modal-director");
const modalLink = document.querySelector("#modal-link");
const modalClose = modal.querySelector(".modal-close");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const header = document.querySelector(".site-header");

const escapeHTML = (value) =>
  String(value).replace(/[&<>'"]/g, (character) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" };
    return entities[character];
  });

function projectArtwork(project, thumbnail = false) {
  const src = thumbnail ? project.image.replace("images/", "posters/").replace(/\.[^.]+$/, ".webp") : project.image;
  const image = `<img class="project-image" src="${src}" alt="${escapeHTML(project.imageAlt)}" decoding="async" loading="lazy">`;
  if (!project.landscapeArtwork) return image;
  return `<div class="landscape-artwork" style="background-image: url('${src}')">${image}</div>`;
}

function cardMarkup(project, index) {
  const action = project.playFromArchive
    ? (bm ? "Tonton video penuh" : "Watch full film")
    : (bm ? "Lihat butiran" : "View details for");
  const visual = project.image
    ? projectArtwork(project, true)
    : `<div class="project-placeholder" aria-hidden="true"><span>${escapeHTML(project.title)}</span></div>`;

  return `
    <article class="project-card reveal" data-category="${project.category}" data-index="${index}">
      ${visual}
      <div class="project-shade" aria-hidden="true"></div>
      ${project.playFromArchive ? '<span class="film-badge" aria-hidden="true">▶ 1080p · 02:26</span>' : ""}
      <span class="project-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
      <div class="project-info">
        <p class="project-category">${escapeHTML(project.categoryLabel)}</p>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.meta)}</p>
      </div>
      <button class="project-open" type="button" aria-label="${action} ${escapeHTML(project.title)}"></button>
    </article>`;
}

const archiveMotion = matchMedia("(prefers-reduced-motion: reduce)");
let currentFilter = "all";
function renderProjects(filter = currentFilter) {
  currentFilter = filter;
  const selected = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => filter === "all" || project.category === filter);

  if (filter === "all") {
    selected.sort((a,b) => Number(b.project.category === "film") - Number(a.project.category === "film"));
  }
  grid.classList.toggle("shorts-grid", filter === "shorts");
  const moving = !grid.classList.contains("listing") && !archiveMotion.matches &&
    !navigator.connection?.saveData && selected.length > 1;
  grid.classList.toggle("moving", moving);
  grid.removeAttribute("data-held");
  grid.closest("#work").classList.toggle("has-tracks", moving);
  const cards = selected.map(({ project, index }) => cardMarkup(project, index));
  if (moving) {
    const split = cards.length > 11 ? Math.ceil(cards.length / 2) : cards.length;
    const rows = [cards.slice(0, split), cards.slice(split)].filter(row => row.length);
    grid.replaceChildren(...rows.map(row => {
      const track = document.createElement("div");
      track.className = "poster-track";
      track.style.setProperty("--count", row.length);
      track.innerHTML = row.join("");
      // The second run is visual only, keeping each film in the tab order once.
      for (const card of [...track.children]) {
        card.classList.remove("reveal");
        const copy = card.cloneNode(true);
        copy.setAttribute("aria-hidden", "true");
        copy.querySelector("button").tabIndex = -1;
        track.append(copy);
      }
      return track;
    }));
  } else {
    grid.innerHTML = cards.join("");
  }
  projectCount.textContent = String(selected.length).padStart(2, "0");

  observeReveals(grid);
}

function openProject(index, play = false) {
  const project = projects[index];
  document.dispatchEvent(new CustomEvent("project-view", {detail:project.title}));
  modalCategory.textContent = project.categoryLabel;
  modalTitle.textContent = project.title;
  modalMeta.textContent = project.meta;
  modalRoles.innerHTML = project.roles.map((role) => `<li>${escapeHTML(role)}</li>`).join("");
  modalDirector.textContent = project.director || "";
  modalDirector.hidden = !project.director;

  modalVisual.classList.toggle("is-placeholder", !project.image);
  modal.classList.toggle("wide-player", Boolean(project.video && (project.landscapeArtwork || project.playFromArchive)));
  modalVisual.style.backgroundImage = project.image ? `url("${project.image}")` : "";
  modalVisual.innerHTML = project.landscapeArtwork ? projectArtwork(project) : "";
  if (project.video) {
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "none";
    video.poster = project.image;
    video.src = project.video;
    video.setAttribute("aria-label", project.title);
    modalVisual.replaceChildren(video);
  }
  if (!project.image) modalVisual.innerHTML = `<span>${escapeHTML(project.title)}</span>`;

  if (project.link) {
    modalLink.href = project.link;
    modalLink.textContent = project.linkLabel || "View project files";
    modalLink.hidden = false;
  } else {
    modalLink.removeAttribute("href");
    modalLink.hidden = true;
  }

  modal.scrollTop = 0;
  localise(modal);
  document.body.classList.add("modal-open");
  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
  if (play && project.video) {
    // Keep native controls available if the browser requires a second gesture.
    modalVisual.querySelector("video").play().catch(() => {});
  }
}

document.querySelectorAll("[data-ai-project]").forEach(button => {
  const index = projects.findIndex(project => project.title === button.dataset.aiProject);
  button.addEventListener("click", () => openProject(index));
});

function closeProject() {
  document.body.classList.remove("modal-open");
  if (typeof modal.close === "function") modal.close();
  else modal.removeAttribute("open");
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderProjects(button.dataset.filter);
  });
});

modalClose.addEventListener("click", closeProject);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeProject();
});
modal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  const video = modalVisual.querySelector("video");
  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.load();
    video.remove();
  }
});

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  siteNav.classList.toggle("is-open", open);
  document.body.classList.toggle("modal-open", open || modal.open);
}

menuToggle.addEventListener("click", () => setMenu(!siteNav.classList.contains("is-open")));
siteNav.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
window.matchMedia("(max-width: 720px)").addEventListener("change", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -35px" }
);

function observeReveals(root = document) {
  root.querySelectorAll(".reveal:not(.is-visible)").forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    revealObserver.observe(element);
  });
}

document.documentElement.classList.add("motion-ready");
const viewMode = document.querySelector(".view-mode");
viewMode.addEventListener("click", () => {
  const listing = grid.classList.toggle("listing");
  viewMode.setAttribute("aria-pressed", String(listing));
  viewMode.innerHTML = listing ? "▦ &nbsp; Grid view" : "☰ &nbsp; List view";
  localise(viewMode);
  renderProjects();
});
archiveMotion.addEventListener("change", () => renderProjects());
renderProjects();
observeReveals();

const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

document.querySelector("#current-year").textContent = new Date().getFullYear();

const frames = document.querySelectorAll(".frames img");
const captions = ["On set", "Edit suite", "Location sound", "Camera crew"];
let scene = 0;
function stepScene(delta) {
  frames[scene].classList.remove("current");
  scene = (scene + delta + frames.length) % frames.length;
  frames[scene].classList.add("current");
  document.querySelector(".take b").textContent = String(scene + 1).padStart(2, "0");
  document.querySelector(".take span").textContent = translate(captions[scene]);
}
document.querySelectorAll(".stills button").forEach((button, index) => {
  button.addEventListener("click", () => stepScene(index ? 1 : -1));
});
const photos = document.querySelector(".frames");
let touchStart;
photos.addEventListener("touchstart", e => { touchStart = e.touches[0]; }, {passive:true});
photos.addEventListener("touchend", e => {
  if (!touchStart) return;
  const dx = e.changedTouches[0].clientX - touchStart.clientX;
  const dy = e.changedTouches[0].clientY - touchStart.clientY;
  if (Math.abs(dx) > Math.max(40, Math.abs(dy))) stepScene(dx < 0 ? 1 : -1);
  touchStart = null;
});

const strip = document.querySelector(".filmstrip");
for (const title of ["Ceraikan Aku Sekali Lagi", "Bunga Salju", "Dendam Seorang Madu"]) {
  const index = projects.findIndex(project => project.title === title);
  if (index < 0) continue;
  const project = projects[index];
  if (!project.image) continue;
  const button = document.createElement("button");
  button.type = "button";
  const image = new Image();
  image.alt = "";
  image.loading = "lazy";
  image.src = project.image;
  button.append(image);
  button.setAttribute("aria-label", "View " + project.title);
  button.addEventListener("click", () => openProject(index));
  button.dataset.index = index;
  const credit = document.createElement("span");
  credit.innerHTML = `<strong>${escapeHTML(project.title)}</strong>${escapeHTML(project.categoryLabel)}`;
  button.append(credit);
  strip.append(button);
}
strip.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") event.target.nextElementSibling?.focus();
  if (event.key === "ArrowLeft") event.target.previousElementSibling?.focus();
});
const navLinks = [...siteNav.querySelectorAll("a")];
const navSections = navLinks.map(link => document.querySelector(link.hash));
let currentLink;
function trackSection() {
  const index = navSections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .4);
  const current = navLinks[index];
  if (current === currentLink) return;
  currentLink?.removeAttribute("aria-current");
  current?.setAttribute("aria-current", "location");
  currentLink = current;
}
window.addEventListener("scroll", trackSection, { passive: true });
trackSection();

// Play one silent preview while the nearest clips load in the background.
function installPreviews() {
  const toggle = document.querySelector(".preview-toggle");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const selector = ".project-card, .filmstrip button";
  const nearby = new Set();
  const players = new Map();
  let active, hovered, focused, touched, frame;
  let gesture, ignoreClick = false, releasedAt;
  let enabled = !reduced.matches && !navigator.connection?.saveData;

  // Keep a small window of decoded media instead of loading the whole gallery.
  function prepare(card) {
    if (players.has(card)) return players.get(card);
    const player = document.createElement("video");
    player.className = "clip-preview";
    player.defaultMuted = player.muted = player.playsInline = true;
    player.preload = "auto";
    player.setAttribute("aria-hidden", "true");
    player.disablePictureInPicture = true;
    player.addEventListener("playing", () => {
      if (active === card && player.parentElement === card) card.classList.add("previewing");
    });
    player.addEventListener("ended", () => {
      if (touched === card) touched = null;
      if (active === card) choose(true);
    });
    player.addEventListener("error", () => {
      if (players.get(card) === player && active === card) {
        if (touched === card) touched = null;
        stop();
        grid.removeAttribute("data-held");
      }
    });
    const poster = projects[Number(card.dataset.index)].image;
    player.src = poster.replace("images/", "previews/").replace(/\.[^.]+$/, ".mp4");
    players.set(card, player);
    return player;
  }

  function stop() {
    if (!active) return;
    const player = players.get(active);
    active.classList.remove("previewing");
    active = null;
    player.pause();
    player.remove();
  }

  function retain(cards) {
    for (const [card, player] of players) {
      if (cards.includes(card)) continue;
      players.delete(card);
      player.removeAttribute("src");
      player.load();
    }
    for (const card of cards) prepare(card);
  }

  function start(card, loop) {
    if (active !== card) stop();
    const player = prepare(card);
    player.loop = loop;
    if (active === card && !player.ended) return;
    active = card;
    if (player.parentElement !== card) card.append(player);
    player.play().catch(error => {
      if (active === card && players.get(card) === player && error.name !== "AbortError") stop();
    });
  }

  function choose(advance = false) {
    const blocked = document.hidden || !!document.querySelector("dialog[open], .site-nav.is-open");
    const explicit = touched || hovered || focused;
    const poster = explicit?.closest(".poster-track") ? explicit : null;
    grid.toggleAttribute("data-held", !enabled || blocked || !!poster || !!gesture?.dragging);
    if (!enabled || blocked || gesture?.dragging) {
      stop();
      retain([]);
      return;
    }

    const top = header.offsetHeight;
    if (poster) {
      const box = poster.getBoundingClientRect();
      if (box.bottom > top && box.top < innerHeight) {
        start(poster, touched !== poster);
        retain([poster]);
        return;
      }
      if (touched) {
        touched = null;
        grid.removeAttribute("data-held");
      }
    }
    const mid = (innerHeight + top) / 2;
    const stripBox = strip.getBoundingClientRect();
    const candidates = [];
    const pool = new Set(nearby);
    if (explicit && !poster) pool.add(explicit);
    for (const el of pool) {
      const r = el.getBoundingClientRect();
      if (!r.height || r.right <= 0 || r.left >= innerWidth) continue;
      const height = Math.min(innerHeight, r.bottom) - Math.max(top, r.top);
      const inStrip = el.parentElement === strip;
      const width = Math.min(inStrip ? stripBox.right : innerWidth, r.right) -
        Math.max(inStrip ? stripBox.left : 0, r.left);
      if (width <= 0) continue;
      candidates.push({
        el, y: Math.abs(r.top + r.height / 2 - mid),
        x: Math.abs(r.left + r.width / 2 - innerWidth / 2),
        visible: height > 0 && (el === explicit || height * width >= .35 * r.height * r.width)
      });
    }
    candidates.sort((a,b) => a.y - b.y || a.x - b.x);
    const visible = candidates.filter(c => c.visible);
    const row = visible.filter(c => c.y <= visible[0].y + 2).map(c => c.el);
    const current = row.indexOf(active);
    const picked = visible.find(c => c.el === explicit)?.el;
    const next = picked || (current < 0 ? row[0] : row[(current + Number(advance)) % row.length]);
    if (next) start(next, !!picked || row.length === 1);
    else stop();

    // Prioritise the closest neighbours, including the next row just off screen.
    const keep = next ? [next] : [];
    const limit = navigator.connection?.saveData ? 1 : next ? 3 : 1;
    for (const {el} of candidates) {
      if (keep.length >= limit) break;
      if (el !== next) keep.push(el);
    }
    retain(keep);
  }

  function schedule() {
    if (frame || !enabled) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      choose();
    });
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) nearby.add(entry.target);
      else nearby.delete(entry.target);
    }
    schedule();
  }, {rootMargin: "320px 0px"});

  function observeCards() {
    gesture = releasedAt = null;
    grid.removeAttribute("data-dragging");
    observer.disconnect();
    nearby.clear();
    hovered = focused = touched = null;
    stop();
    retain([]);
    document.querySelectorAll(selector).forEach(el => {
      if (!el.closest(".poster-track")) observer.observe(el);
    });
    choose();
  }
  new MutationObserver(observeCards).observe(grid, { childList:true, attributes:true, attributeFilter:["class"] });
  new IntersectionObserver(([entry]) => {
    grid.toggleAttribute("data-away", !entry.isIntersecting);
  }, { rootMargin:"160px 0px" }).observe(grid);
  new MutationObserver(() => choose()).observe(document.body, {
    subtree:true, attributes:true, attributeFilter:["open", "aria-expanded"]
  });
  // Scrub the existing CSS timeline so release continues from the same pixel.
  grid.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    ignoreClick = false;
    releasedAt = null;
    const track = event.target.closest(".poster-track");
    const animation = track?.getAnimations()[0];
    if (!animation) return;
    gesture = { id:event.pointerId, x:event.clientX, y:event.clientY, track, animation };
  });
  window.addEventListener("pointermove", event => {
    const g = gesture;
    if (!g || event.pointerId !== g.id) return;
    const dx = event.clientX - g.x;
    if (!g.dragging) {
      const dy = event.clientY - g.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 7) return;
      if (Math.abs(dy) > Math.abs(dx)) { gesture = null; return; }
      grid.setPointerCapture(g.id);
      g.dragging = true;
      grid.setAttribute("data-dragging", "");
      hovered = touched = focused = null;
      choose();
      const timing = g.animation.effect.getTiming();
      g.duration = timing.duration;
      g.start = g.animation.currentTime;
      g.rate = (timing.direction === "reverse" ? 2 : -2) * g.duration / g.track.getBoundingClientRect().width;
    }
    const time = g.start + dx * g.rate;
    g.animation.currentTime = ((time % g.duration) + g.duration) % g.duration;
  }, { passive:true });
  function endGesture(event) {
    if (!gesture || event.pointerId !== gesture.id) return;
    const dragged = gesture.dragging;
    gesture = null;
    if (!dragged) return;
    grid.removeAttribute("data-dragging");
    ignoreClick = true;
    if (event.pointerType === "mouse") releasedAt = [event.clientX, event.clientY];
    choose();
  }
  window.addEventListener("pointerup", endGesture);
  window.addEventListener("pointercancel", endGesture);
  grid.addEventListener("lostpointercapture", event => {
    if (event.target === grid) endGesture(event);
  });
  // Moving cards underneath a stationary cursor can trigger pointerover on release.
  grid.addEventListener("pointermove", event => {
    if (!releasedAt || event.pointerType !== "mouse") return;
    if (Math.hypot(event.clientX - releasedAt[0], event.clientY - releasedAt[1]) < 5) return;
    releasedAt = null;
    hovered = event.target.closest(selector);
    choose();
  });
  grid.addEventListener("pointerleave", () => { releasedAt = null; });
  for (const area of [strip, grid]) {
    area.addEventListener("pointerover", event => {
      if (event.pointerType !== "mouse" || gesture || (area === grid && releasedAt)) return;
      const card = event.target.closest(selector);
      if (card && card !== hovered) { touched = null; hovered = card; choose(); }
    });
    area.addEventListener("pointerout", event => {
      if (hovered && !hovered.contains(event.relatedTarget)) { hovered = null; schedule(); }
    });
    area.addEventListener("focusin", event => {
      if (!event.target.matches(":focus-visible")) return;
      focused = event.target.closest(selector);
      const track = focused?.closest(".poster-track");
      if (track) {
        const bounds = grid.getBoundingClientRect();
        const rect = focused.getBoundingClientRect();
        const animation = track.getAnimations()[0];
        if (animation && (rect.left < bounds.left || rect.right > bounds.right)) {
          const i = Array.prototype.indexOf.call(track.children, focused);
          const phase = i / (track.children.length / 2);
          animation.currentTime = animation.effect.getTiming().duration *
            (track === grid.firstElementChild ? phase : 1 - phase);
        }
      }
      choose();
    });
    area.addEventListener("focusout", () => { focused = null; schedule(); });
  }
  grid.addEventListener("click", event => {
    if (ignoreClick && event.detail) return;
    const card = event.target.closest(".project-card");
    if (!card) return;
    const touch = event.pointerType === "touch" || event.pointerType === "pen" ||
      (!event.pointerType && event.detail && matchMedia("(hover: none)").matches);
    const index = Number(card.dataset.index);
    const direct = projects[index].playFromArchive;
    if (!direct && touch && enabled && card.closest(".poster-track") && touched !== card) {
      touched = card;
      hovered = focused = null;
      choose();
      return;
    }
    touched = null;
    openProject(index, direct);
  });
  document.addEventListener("pointerdown", event => {
    if (touched && !touched.contains(event.target)) {
      touched = null;
      choose();
    }
  });
  function setEnabled(value) {
    enabled = value;
    if (!value) touched = null;
    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.title = enabled ? "Pause posters and previews" : "Play posters and previews";
    choose();
  }
  toggle.addEventListener("click", () => setEnabled(!enabled));
  reduced.addEventListener("change", () => setEnabled(!reduced.matches));
  document.addEventListener("visibilitychange", () => choose());
  window.addEventListener("resize", schedule);
  window.addEventListener("scroll", schedule, {passive:true});
  strip.addEventListener("scroll", schedule, {passive:true});
  observeCards();
  setEnabled(enabled);
}
installPreviews();

// One inline decoder for the whole reel. Buffer during the logo, play only after it closes.
const reel = document.querySelector("#home-reel");
const reelToggle = document.querySelector("#reel-toggle");
const seekReel = document.querySelector("#reel-seek");
const reelProgress = document.querySelector(".reel-progress div");
const elapsed = document.querySelector("#elapsed");
const fullScreen = document.querySelector("#reel-full");
let progressFrame;
function drawReelTime() {
  const seconds = reel.currentTime;
  window.updateCue?.(seconds);
  const label = "00:" + String(Math.floor(seconds)).padStart(2, "0");
  if (elapsed.textContent !== label) {
    elapsed.textContent = label;
    seekReel.setAttribute("aria-valuetext", label + " of 00:24");
  }
  if (Math.abs(Number(seekReel.value) - seconds) > .12) seekReel.value = seconds;
  reelProgress.style.transform = "scaleX(" + seconds / 24 + ")";
}
function animateTime() {
  drawReelTime();
  if (!reel.paused && !document.hidden) progressFrame = requestAnimationFrame(animateTime);
}
function updateTransport() {
  cancelAnimationFrame(progressFrame);
  reelToggle.textContent = reel.paused ? "▶" : "Ⅱ";
  reelToggle.setAttribute("aria-label", reel.paused ? "Play showreel" : "Pause showreel");
  animateTime();
}
reelToggle.onclick = () => reel.paused ? playReel() : reel.pause();
seekReel.oninput = () => { reel.currentTime = Number(seekReel.value); drawReelTime(); };
reel.addEventListener("play", updateTransport);
reel.addEventListener("pause", updateTransport);
reel.addEventListener("seeked", drawReelTime);
fullScreen.onclick = async () => {
  reel.controls = true;
  try {
    if (reel.requestFullscreen && document.fullscreenEnabled) await reel.requestFullscreen();
    else if (reel.webkitEnterFullscreen) reel.webkitEnterFullscreen();
    else throw new Error("Full screen unavailable");
  } catch {
    reel.controls = false;
    window.open(reel.currentSrc || reel.src, "_blank", "noopener");
  }
};
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) reel.controls = false;
});
reel.addEventListener("webkitendfullscreen", () => { reel.controls = false; });
const quality = document.querySelector("#reel-quality");
const soundToggle = document.querySelector("#reel-sound");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let visibleReel = false;
let wantsPlayback = !motion.matches && !navigator.connection?.saveData;
let suspended = false;

const connection = navigator.connection;
function preferredSource() {
  const limited = connection?.saveData || /2g|3g/.test(connection?.effectiveType) ||
    (connection?.downlink > 0 && connection.downlink < 5);
  return quality.value === "auto" ? quality.options[limited ? 2 : 1].value : quality.value;
}
reel.src = preferredSource();

function playReel() {
  reel.play().catch(error => {
    if (error.name !== "NotAllowedError") return;
    // Returning to an audible video can require a new gesture on mobile.
    if (!reel.muted) {
      reel.muted = true;
      reel.play().catch(() => {});
    }
  });
}

function syncReel() {
  const blocked = document.hidden || !visibleReel || document.querySelector("dialog[open], .site-nav.is-open");
  if (blocked) {
    if (!reel.paused) {
      suspended = true;
      reel.pause();
    }
    return;
  }
  if (wantsPlayback && reel.paused) playReel();
}

reel.addEventListener("play", () => {
  suspended = false;
  wantsPlayback = true;
});
reel.addEventListener("pause", () => {
  if (!suspended && reel.paused) wantsPlayback = false;
  suspended = false;
});
function switchReel(source) {
  if (reel.getAttribute("src") === source) return;
  const position = reel.currentTime;
  const resume = !reel.paused;
  reel.src = source;
  reel.currentTime = position;
  if (resume) playReel();
}
quality.addEventListener("change", () => switchReel(preferredSource()));
connection?.addEventListener("change", () => {
  if (quality.value === "auto" && preferredSource() === quality.options[2].value) switchReel(preferredSource());
});
let buffering;
reel.addEventListener("waiting", () => {
  clearTimeout(buffering);
  buffering = setTimeout(() => {
    if (quality.value === "auto" && !reel.paused && !reel.seeking && reel.readyState < 3)
      switchReel(quality.options[2].value);
  }, 1600);
});
reel.addEventListener("playing", () => clearTimeout(buffering));

function showSoundState() {
  const muted = reel.muted || reel.volume === 0;
  soundToggle.querySelector("span").textContent = bm ? (muted ? "Bunyi" : "Senyap") : (muted ? "Unmute" : "Mute");
  soundToggle.setAttribute("aria-label", muted ? "Unmute showreel" : "Mute showreel");
  soundToggle.classList.toggle("muted", muted);
}
soundToggle.addEventListener("click", () => {
  const enable = reel.muted || reel.volume === 0;
  if (enable && !reel.volume) reel.volume = 1;
  reel.muted = !enable;
  if (enable && reel.paused) playReel();
});
reel.addEventListener("volumechange", showSoundState);
showSoundState();

new IntersectionObserver(([entry]) => {
  visibleReel = entry.isIntersecting && entry.intersectionRatio >= .1;
  if (visibleReel && wantsPlayback) reel.preload = "auto";
  syncReel();
}, {threshold:[0, .1]}).observe(reel);
new MutationObserver(syncReel).observe(document.body, {
  subtree:true, attributes:true, attributeFilter:["open", "aria-expanded"]
});
motion.addEventListener("change", () => {
  wantsPlayback = !motion.matches && !navigator.connection?.saveData;
  if (!wantsPlayback) reel.pause();
  else syncReel();
});
document.addEventListener("visibilitychange", syncReel);
window.addEventListener("pageshow", syncReel);

// The image alt text names the button and also supplies its visible label.
const toolList = document.querySelector(".tool-list");
const toolsWrap = toolList.closest(".tools-wrap");
const toolsMotion = document.querySelector("#tools-motion");
const tools = [...toolList.children];
// Two identical runs make the halfway point visually identical to the start.
for (const item of tools) {
  const copy = item.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  copy.querySelector("button").tabIndex = -1;
  toolList.append(copy);
}
toolList.classList.add("looping");
toolsMotion.hidden = motion.matches;
toolsMotion.addEventListener("click", () => {
  const paused = toolList.classList.toggle("paused");
  toolsMotion.textContent = paused ? "▶" : "Ⅱ";
  toolsMotion.setAttribute("aria-label", paused ? "Resume scrolling icons" : "Pause scrolling icons");
});
motion.addEventListener("change", () => {
  hideToolName();
  toolsMotion.hidden = motion.matches;
});
const toolName = document.createElement("span");
toolName.className = "tool-name";
toolName.setAttribute("aria-hidden", "true");
let activeTool, toolTimer;

function hideToolName() {
  clearTimeout(toolTimer);
  toolList.classList.remove("held");
  activeTool?.classList.remove("is-active");
  activeTool = null;
  toolName.remove();
}

function showToolName(button, keyboard = false) {
  if (activeTool === button) return;
  hideToolName();
  activeTool = button;
  toolList.classList.add("held");
  const group = toolsWrap.getBoundingClientRect();
  if (keyboard && !motion.matches) {
    const animation = toolList.getAnimations()[0];
    const rect = button.getBoundingClientRect();
    if (animation && (rect.left < group.left || rect.right > group.right)) {
      const index = tools.indexOf(button.parentElement);
      if (index >= 0) animation.currentTime = animation.effect.getTiming().duration * index / tools.length;
    }
  }
  toolName.textContent = button.querySelector("img").alt;
  toolsWrap.append(toolName);
  const box = button.getBoundingClientRect();
  const half = toolName.offsetWidth / 2;
  const center = box.left + box.width / 2;
  const left = Math.max(half, Math.min(group.width - half, center - group.left));
  toolName.style.setProperty("--label-left", left + "px");
  const top = group.bottom + 40 <= innerHeight ? group.height : -toolName.offsetHeight;
  toolName.style.setProperty("--label-top", top + "px");
  button.classList.add("is-active");
}

for (const button of toolList.querySelectorAll("button")) {
  button.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") showToolName(button);
  });
  button.addEventListener("pointerleave", event => {
    if (event.pointerType === "mouse" && activeTool === button) hideToolName();
  });
  button.addEventListener("focus", () => {
    if (button.matches(":focus-visible")) showToolName(button, true);
  });
  button.addEventListener("blur", () => {
    if (activeTool === button) hideToolName();
  });
  button.addEventListener("click", event => {
    if (event.pointerType !== "mouse" && activeTool === button) return hideToolName();
    showToolName(button);
    if (event.detail && event.pointerType !== "mouse") {
      toolTimer = setTimeout(hideToolName, 2500);
    }
  });
}
document.addEventListener("pointerdown", event => {
  if (activeTool && !activeTool.contains(event.target)) hideToolName();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") hideToolName();
});
window.addEventListener("resize", hideToolName);
