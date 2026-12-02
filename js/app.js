/* ==========================================================================
   FOSS — App Shell
   Icon library + card renderers shared by every page, plus homepage logic.
   ========================================================================== */

const ICONS = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z"/></svg>',
  monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16.5V20"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
  stamp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="10" r="7.2"/><path d="M8 20h8M9.5 17l-1 3M14.5 17l1 3"/></svg>',
  x_bad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 3v2.5M15 3v2.5M9 18.5V21M15 18.5V21M3 9h2.5M3 15h2.5M18.5 9H21M18.5 15H21"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 8l-4.5 4L9 16M15 8l4.5 4-4.5 4"/></svg>',
  palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 8 0 1 0 0 16c1.1 0 1.8-.9 1.4-1.9-.3-.7.2-1.5 1-1.5H16a4 4 0 0 0 4-4c0-5-3.6-8.6-8-8.6z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="8" r="1"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.5" width="14" height="9.5" rx="1.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/></svg>',
  film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="1.5"/><path d="M8 4.5v15M16 4.5v15M3 9.5h5M16 9.5h5M3 15h5M16 15h5"/></svg>',
  database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5.5" rx="7" ry="2.5"/><path d="M5 5.5V18c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5.5"/><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.4 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.4-3.6-8.5S9.6 5.9 12 3.5z"/></svg>',
  briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7.5" width="18" height="12" rx="1.5"/><path d="M8 7.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5M3 12.5h18"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 1-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 1 5.4-5.4l-3-3z"/></svg>',
  gauge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 13l3.5-3.5M12 5v1M5.5 13h-1M19.5 13h-1"/></svg>',
  arrow_right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4 0 6.5-2.6 6.5-6.2 0-3-1.8-4.6-2.8-6.6-.6 1.6-1.5 2.3-2.3 1.6.6-2.7-.3-5-2.4-6.8-.4 2.6-1.6 4-3.2 5.6C6.2 11.2 5.5 13 5.5 15.4 5.5 19.4 8 22 12 22z"/></svg>',
};

function icon(name, cls) {
  return `<span class="ic ${cls || ''}" aria-hidden="true">${ICONS[name] || ''}</span>`;
}

/* ---------------- Category metadata (icon + blurb) for real categories in data ---------------- */
const CATEGORY_META = {
  'Development':          { icon: 'code', desc: 'Frameworks, build tools, and libraries for building software.' },
  'Programming':          { icon: 'terminal_alias', desc: 'Language docs, standard libraries, and reference material.' },
  'Multimedia':           { icon: 'film', desc: 'Players, converters, and codecs for audio and video.' },
  'Graphics':             { icon: 'palette', desc: 'Image editing, illustration, and 3D creation suites.' },
  'Productivity':         { icon: 'layers', desc: 'Office suites, note-taking, and everyday workflow tools.' },
  'System Utilities':     { icon: 'gauge', desc: 'Disk, backup, and system-management utilities.' },
  'Database':             { icon: 'database', desc: 'Relational, document, and embedded database engines.' },
  'Security':             { icon: 'lock', desc: 'Password managers, encryption, and hardening tools.' },
  'Networking':           { icon: 'globe', desc: 'VPNs, proxies, monitoring, and network utilities.' },
  'Communication':        { icon: 'briefcase', desc: 'Chat, email, and video-call clients.' },
  'Design':               { icon: 'palette', desc: 'Interface design and prototyping tools.' },
  'Engineering':          { icon: 'wrench', desc: 'CAD, EDA, and simulation tooling for engineers.' },
  'AI & Machine Learning':{ icon: 'cpu', desc: 'Frameworks, libraries, and platforms for AI and ML.' },
  'Computer Science':     { icon: 'layers', desc: 'Core CS theory: algorithms, systems, and data structures.' },
  'Science':              { icon: 'globe', desc: 'Free resources across physics, chemistry, and biology.' },
  'Mathematics':          { icon: 'gauge', desc: 'Algebra through statistics, taught for free.' },
  'Business':             { icon: 'briefcase', desc: 'Free resources on business and economics.' },
  'Browsers':             { icon: 'globe', desc: 'Open-source web browsers.' },
  'Other':                { icon: 'layers', desc: 'Resources that don\u2019t fit neatly elsewhere.' },
};
// fix icon typo mapping (terminal not defined above) -> use 'code'
CATEGORY_META['Programming'].icon = 'code';

function badgeFor(access) {
  if (!access) return { cls: 'badge-free', label: 'FREE' };
  const a = access.toUpperCase();
  if (a.includes('PAID')) return { cls: 'badge-paid', label: a };
  if (a.includes('TIER') || a.includes('AUDIT')) return { cls: 'badge-tier', label: a };
  return { cls: 'badge-free', label: a };
}

function catalogCode(resource) {
  const prefix = { Software: 'SW', Education: 'ED', Course: 'CR', Book: 'BK', Documentation: 'DC' }[resource.type] || 'RS';
  const num = String(Math.abs(hashCode(resource.id)) % 900 + 100);
  return `${prefix}\u00B7${num}`;
}
function hashCode(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) { h = (h << 5) - h + str.charCodeAt(i); h |= 0; }
  return h;
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderCard(r) {
  const b = badgeFor(r.access);
  const tags = (r.tags || []).slice(0, 3).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('');
  return `
  <a class="rcard" href="resource.html?id=${encodeURIComponent(r.id)}">
    ${r.verified ? `<span class="stamp-badge" title="Official source verified">${ICONS.stamp}</span>` : ''}
    <div class="rcard-top">
      <span class="rcard-code">${catalogCode(r)}</span>
      <span class="rcard-badge ${b.cls}">${b.label}</span>
    </div>
    <h3>${escapeHtml(r.name)}</h3>
    <p class="desc">${escapeHtml(r.description)}</p>
    <div class="rcard-tags">${tags}</div>
    <div class="rcard-foot">
      <span class="rcard-type">${escapeHtml(r.type)} \u00B7 ${escapeHtml(r.category)}</span>
      <span class="rcard-link">View ${icon('external')}</span>
    </div>
  </a>`;
}

function renderCards(list, mountSelector, emptyMsg) {
  const mount = document.querySelector(mountSelector);
  if (!mount) return;
  if (!list.length) {
    mount.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <div class="glyph">&empty;</div>
      <h3>No resources found</h3>
      <p>${emptyMsg || 'Try a different search term or clear your filters.'}</p>
    </div>`;
    return;
  }
  mount.innerHTML = list.map(renderCard).join('');
}

function renderCategoryCard(key, count) {
  const meta = CATEGORY_META[key] || { icon: 'layers', desc: 'Free and open resources.' };
  return `
  <a class="cat-card" href="category.html?cat=${encodeURIComponent(key)}">
    <span class="icon">${icon(meta.icon)}</span>
    <h3>${escapeHtml(key)}</h3>
    <p>${meta.desc}</p>
    <div class="meta"><span>${count} resource${count === 1 ? '' : 's'}</span><span class="go">Explore \u2192</span></div>
  </a>`;
}

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

/* ---------------- Homepage ---------------- */
async function initHome() {
  await FOSSData.load();

  // stats
  const total = FOSSData.all().length;
  const statEl = document.querySelector('[data-stat="total"]');
  if (statEl) statEl.textContent = total.toLocaleString();

  // categories: top categories by count
  const counts = FOSSData.categoryCounts();
  const topCats = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 12);
  const catMount = document.querySelector('[data-mount="categories"]');
  if (catMount) catMount.innerHTML = topCats.map(c => renderCategoryCard(c, counts[c])).join('');

  // featured
  const featured = FOSSData.featured().slice(0, 8);
  renderCards(featured, '[data-mount="featured"]');

  // trending
  const trendMount = document.querySelector('[data-mount="trending"]');
  if (trendMount) {
    const t = FOSSData.trending(6);
    trendMount.innerHTML = t.map((r, i) => {
      const b = badgeFor(r.access);
      return `
      <a class="trend-row" href="resource.html?id=${encodeURIComponent(r.id)}">
        <span class="trend-rank">${String(i + 1).padStart(2, '0')}</span>
        <span>
          <span class="trend-name">${escapeHtml(r.name)}</span><br/>
          <span class="trend-cat">${escapeHtml(r.category)} \u00B7 ${escapeHtml(r.type)}</span>
        </span>
        <span class="trend-badge rcard-badge ${b.cls}">${b.label}</span>
        <span>${icon('arrow_right')}</span>
      </a>`;
    }).join('');
  }

  // latest
  renderCards(FOSSData.latest(8), '[data-mount="latest"]');

  // popular search chips -> live counts in hero not required, keep static chips wired to search
  document.querySelectorAll('.chip[data-query]').forEach(chip => {
    chip.addEventListener('click', () => {
      window.location.href = 'search.html?q=' + encodeURIComponent(chip.dataset.query);
    });
  });

  // hero search
  const heroForm = document.querySelector('#hero-search-form');
  if (heroForm) {
    heroForm.addEventListener('submit', e => {
      e.preventDefault();
      const q = heroForm.querySelector('input').value.trim();
      window.location.href = 'search.html?q=' + encodeURIComponent(q);
    });
  }
}

/* Populate any [data-icon="name"] placeholder with its SVG — used for
   header buttons (search, theme, hamburger, close) across every page. */
function injectIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach(el => {
    if (!el.innerHTML.trim()) el.innerHTML = ICONS[el.dataset.icon] || '';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  injectIcons();
  if (document.body.dataset.page === 'home') initHome();
});
