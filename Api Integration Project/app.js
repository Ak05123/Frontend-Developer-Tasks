// ── Config ──────────────────────────────────────────────
const API_BASE  = 'https://pokeapi.co/api/v2';
const LIMIT     = 150;

// ── State ────────────────────────────────────────────────
let allPokemon  = [];   // full detail objects
let query       = '';
let activeType  = '';

// ── DOM refs ─────────────────────────────────────────────
const grid        = document.getElementById('grid');
const loader      = document.getElementById('loader');
const errorBox    = document.getElementById('errorBox');
const errorMsg    = document.getElementById('errorMsg');
const retryBtn    = document.getElementById('retryBtn');
const emptyState  = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const typeFilter  = document.getElementById('typeFilter');
const resultsInfo = document.getElementById('resultsInfo');
const modal       = document.getElementById('modal');
const modalContent= document.getElementById('modalContent');
const closeModal  = document.getElementById('closeModal');

// ── Type → bg color map (for card bg tint) ───────────────
const TYPE_COLORS = {
  normal:'#9fa19f', fire:'#e62829', water:'#2980ef', electric:'#fac000',
  grass:'#3fa129', ice:'#3dcef3', fighting:'#ff8000', poison:'#9141cb',
  ground:'#915121', flying:'#81b9f1', psychic:'#ef4179', bug:'#91a119',
  rock:'#afa981', ghost:'#704170', dragon:'#5060e1', dark:'#624d4e',
  steel:'#60a1b8', fairy:'#ef70ef'
};

const STAT_COLORS = { hp:'#e63946', attack:'#f4a261', defense:'#2a9d8f',
  'special-attack':'#9b5de5', 'special-defense':'#0077b6', speed:'#f72585' };

// ── Fetch helpers ─────────────────────────────────────────
async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// ── Load all Pokémon ──────────────────────────────────────
async function loadPokemon() {
  showLoader(true);
  hideError();
  try {
    const list = await fetchJSON(`${API_BASE}/pokemon?limit=${LIMIT}`);
    // Fetch all detail pages in parallel
    allPokemon = await Promise.all(
      list.results.map(p => fetchJSON(p.url))
    );
    populateTypeFilter();
    render();
  } catch (err) {
    showError(err.message || 'Failed to fetch Pokémon. Check your connection.');
  } finally {
    showLoader(false);
  }
}

// ── Populate type dropdown ────────────────────────────────
function populateTypeFilter() {
  const types = [...new Set(
    allPokemon.flatMap(p => p.types.map(t => t.type.name))
  )].sort();
  types.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t;
    opt.textContent = capitalize(t);
    typeFilter.appendChild(opt);
  });
}

// ── Render filtered grid ──────────────────────────────────
function render() {
  const filtered = allPokemon.filter(p => {
    const matchSearch = p.name.includes(query.toLowerCase().trim()) ||
                        String(p.id).includes(query.trim());
    const matchType   = !activeType || p.types.some(t => t.type.name === activeType);
    return matchSearch && matchType;
  });

  grid.innerHTML = '';
  emptyState.hidden = filtered.length > 0;
  resultsInfo.textContent = filtered.length
    ? `Showing ${filtered.length} Pokémon`
    : '';

  filtered.forEach((p, i) => {
    const primaryType = p.types[0].type.name;
    const color = TYPE_COLORS[primaryType] || '#888';
    const card = document.createElement('div');
    card.className = 'card';
    card.style.animationDelay = `${Math.min(i * 0.03, 0.5)}s`;
    card.innerHTML = `
      <div class="card-bg" style="background:${color}"></div>
      <p class="card-id">#${String(p.id).padStart(3,'0')}</p>
      <img src="${p.sprites.other['official-artwork'].front_default || p.sprites.front_default}"
           alt="${p.name}" loading="lazy" />
      <p class="card-name">${p.name}</p>
      <div class="types">
        ${p.types.map(t => `<span class="type-badge type-${t.type.name}">${t.type.name}</span>`).join('')}
      </div>`;
    card.addEventListener('click', () => openModal(p));
    grid.appendChild(card);
  });
}

// ── Modal ─────────────────────────────────────────────────
function openModal(p) {
  const sprite = p.sprites.other['official-artwork'].front_default || p.sprites.front_default;
  const maxStat = 255;
  const statsHTML = p.stats.map(s => `
    <div class="stat-row">
      <span class="stat-label">${s.stat.name}</span>
      <div class="stat-bar-wrap">
        <div class="stat-bar" style="width:${(s.base_stat/maxStat)*100}%;background:${STAT_COLORS[s.stat.name]||'#888'}"></div>
      </div>
      <span class="stat-val">${s.base_stat}</span>
    </div>`).join('');

  modalContent.innerHTML = `
    <div class="modal-header">
      <img src="${sprite}" alt="${p.name}" />
      <p class="modal-id">#${String(p.id).padStart(3,'0')}</p>
      <h2>${p.name}</h2>
    </div>
    <div class="modal-types">
      ${p.types.map(t => `<span class="type-badge type-${t.type.name}">${t.type.name}</span>`).join('')}
    </div>
    <div class="modal-meta">
      <div class="meta-box"><div class="val">${(p.height/10).toFixed(1)}m</div><div class="lbl">Height</div></div>
      <div class="meta-box"><div class="val">${(p.weight/10).toFixed(1)}kg</div><div class="lbl">Weight</div></div>
      <div class="meta-box"><div class="val">${p.base_experience ?? '—'}</div><div class="lbl">Base XP</div></div>
    </div>
    <p class="section-label">Base Stats</p>
    ${statsHTML}
    <p class="section-label" style="margin-top:16px">Abilities</p>
    <div class="abilities">
      ${p.abilities.map(a => `<span class="ability-tag">${a.ability.name}</span>`).join('')}
    </div>`;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModalFn() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

// ── UI state helpers ──────────────────────────────────────
function showLoader(on) { loader.hidden = !on; }
function showError(msg) { errorMsg.textContent = msg; errorBox.hidden = false; }
function hideError()    { errorBox.hidden = true; }

// ── Events ────────────────────────────────────────────────
searchInput.addEventListener('input', () => {
  query = searchInput.value;
  clearSearch.classList.toggle('visible', query.length > 0);
  render();
});

clearSearch.addEventListener('click', () => {
  searchInput.value = '';
  query = '';
  clearSearch.classList.remove('visible');
  render();
  searchInput.focus();
});

typeFilter.addEventListener('change', () => {
  activeType = typeFilter.value;
  render();
});

retryBtn.addEventListener('click', () => { hideError(); loadPokemon(); });
closeModal.addEventListener('click', closeModalFn);
modal.addEventListener('click', e => { if (e.target === modal) closeModalFn(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModalFn(); });

// ── Utility ───────────────────────────────────────────────
function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

// ── Init ──────────────────────────────────────────────────
loadPokemon();
