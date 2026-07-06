const state = {
  episodes: [],
  activeId: "",
  view: "novel",
};

const elements = {
  episodeList: document.querySelector("#episodeList"),
  eyebrow: document.querySelector("#eyebrow"),
  title: document.querySelector("#title"),
  deck: document.querySelector("#deck"),
  heroImage: document.querySelector("#heroImage"),
  content: document.querySelector("#content"),
};

function imageUrl(file) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=1200`;
}

function activeEpisode() {
  return state.episodes.find((episode) => episode.id === state.activeId) || state.episodes[0];
}

function renderEpisodeList() {
  elements.episodeList.innerHTML = "";
  state.episodes.forEach((episode) => {
    const button = document.createElement("button");
    button.className = "episode-card";
    if (episode.id === state.activeId) button.classList.add("active");
    button.innerHTML = `
      <strong>${episode.canticle} · ${episode.canto}</strong>
      <span>${episode.title}</span>
    `;
    button.addEventListener("click", () => {
      state.activeId = episode.id;
      localStorage.setItem("dream-novel-active", state.activeId);
      render();
    });
    elements.episodeList.append(button);
  });
}

function renderNovel(episode) {
  elements.content.className = "content novel";
  elements.content.innerHTML = episode.novel.map((paragraph) => `<p>${paragraph}</p>`).join("");
}

function renderCast(episode) {
  elements.content.className = "content";
  const cards = episode.cast.map((person) => `
    <section class="person">
      <header>
        <h3>${person.name}</h3>
        <span class="rank">${person.rank}</span>
      </header>
      <p>${person.description}${person.link ? ` <a href="${person.link}" target="_blank" rel="noreferrer">更多</a>` : ""}</p>
    </section>
  `).join("");
  elements.content.innerHTML = `<h3 class="section-title">Cast by importance</h3><div class="cast-grid">${cards}</div>`;
}

function renderSource(episode) {
  elements.content.className = "content";
  const compare = episode.translationCompare ? `
    <div class="compare-list">
      <h3 class="section-title">Longfellow / 中文试译对照</h3>
      ${episode.translationCompare.map((item) => `
        <section class="compare-block">
          <h4>${item.label}</h4>
          <div class="compare-grid">
            <div>
              <span>Longfellow</span>
              <pre>${item.longfellow}</pre>
            </div>
            <div>
              <span>中文试译</span>
              <pre>${item.chinese}</pre>
            </div>
          </div>
        </section>
      `).join("")}
    </div>
  ` : `
    <div class="compare-list">
      <h3 class="section-title">Longfellow / 中文试译对照</h3>
      <p class="source-hint">这组对照目前只放在第一歌。请在左侧选择 Inferno · Canto I。</p>
    </div>
  `;
  elements.content.innerHTML = `
    <section class="source">
      <p>Public-domain base text: Henry Wadsworth Longfellow. This view keeps the source nearby without making the main experience feel like a classroom edition.</p>
      <pre>${episode.sourceExcerpt}</pre>
      ${compare}
    </section>
  `;
}

function renderNotes(episode) {
  elements.content.className = "content";
  elements.content.innerHTML = `
    <section class="notes">
      <h3 class="section-title">Adaptation Rules</h3>
      <ul>${episode.designNotes.map((note) => `<li>${note}</li>`).join("")}</ul>
    </section>
  `;
}

function renderContent(episode) {
  if (state.view === "cast") renderCast(episode);
  else if (state.view === "source") renderSource(episode);
  else if (state.view === "notes") renderNotes(episode);
  else renderNovel(episode);
}

function render() {
  const episode = activeEpisode();
  elements.eyebrow.textContent = `${episode.canticle} · ${episode.canto}`;
  elements.title.textContent = episode.title;
  elements.deck.textContent = episode.deck;
  elements.heroImage.src = imageUrl(episode.image.file);
  elements.heroImage.alt = episode.image.alt;
  renderEpisodeList();
  renderContent(episode);
}

function bindTabs() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.view = button.dataset.view;
      document.querySelectorAll("[data-view]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderContent(activeEpisode());
    });
  });
}

async function init() {
  const response = await fetch("./content/episodes.json?v=20260706-2", { cache: "no-store" });
  const data = await response.json();
  state.episodes = data.episodes;
  state.activeId = localStorage.getItem("dream-novel-active") || state.episodes[0].id;
  bindTabs();
  render();
}

init();
