// ── COMIC IMAGE PATHS ────────────────────────────────
// Images live in assets/ folder next to index.html
const IMGS = {
  entertainment: 'assets/entertainment.png',
  war:           'assets/war.jpg',
  environment:   'assets/environment.jpg',
  politics:      'assets/politics.jpg',
  sports:        'assets/sports.jpg',
  economy:       'assets/economy.png',
};

// ── TOPIC METADATA ───────────────────────────────────
const META = {
  entertainment: { cat: 'Entertainment', num: '01' },
  war:           { cat: 'War & Geopolitics', num: '02' },
  environment:   { cat: 'Environment', num: '03' },
  politics:      { cat: 'Politics', num: '04' },
  sports:        { cat: 'Sports', num: '05' },
  economy:       { cat: 'Economy', num: '06' },
};

// ── NAVIGATION ───────────────────────────────────────
/**
 * Navigate to a page. Optionally pass a topic key for the comic page.
 * @param {'home'|'dashboard'|'comic'} page
 * @param {string} [topic]
 */
function go(page, topic) {
  // hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  const el = document.getElementById(page + '-page');
  el.classList.add('active', 'page-enter');
  setTimeout(() => el.classList.remove('page-enter'), 400);

  // update dashboard date pill
  if (page === 'dashboard') {
    const d = new Date();
    document.getElementById('dash-date-pill').textContent =
      d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // load comic
  if (page === 'comic' && topic) {
    const m = META[topic];
    document.getElementById('comic-img').src = IMGS[topic];
    document.getElementById('comic-cat').textContent = m.cat;
    document.getElementById('comic-date-lbl').textContent =
      new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    // reset reactions
    document.querySelectorAll('.rxn').forEach(r => r.classList.remove('on'));
    document.querySelector('.comic-stage').scrollTop = 0;
  }

  window.scrollTo(0, 0);
}

// ── REACTIONS ────────────────────────────────────────
function rxn(btn) {
  document.querySelectorAll('.rxn').forEach(r => r.classList.remove('on'));
  btn.classList.add('on');
}

// ── INIT ─────────────────────────────────────────────
// Show home page after splash animation completes (~2.7s)
setTimeout(() => go('home'), 100);
