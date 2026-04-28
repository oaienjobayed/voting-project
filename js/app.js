// ═══════════════════════════════════════════════════════
//  app.js — State, Navigation, Helpers, Init
//  Digital Voting System · PUCian Teammates
// ═══════════════════════════════════════════════════════

// ── GLOBAL STATE ──
let currentUser = null;
let isAdmin = false;
let resultTimer = null;

// Avatar gradients per candidate index
const avatarGradients = [
  'linear-gradient(135deg,#FF8C42,#FFB347)',
  'linear-gradient(135deg,#F7C948,#FF8C42)',
  'linear-gradient(135deg,#60a5fa,#3b82f6)',
  'linear-gradient(135deg,#4ade80,#22c55e)',
  'linear-gradient(135deg,#c084fc,#a855f7)',
  'linear-gradient(135deg,#fb7185,#f43f5e)',
  'linear-gradient(135deg,#34d399,#059669)',
  'linear-gradient(135deg,#fbbf24,#d97706)',
  'linear-gradient(135deg,#a78bfa,#7c3aed)',
];

// ── NAVIGATION ──
function showPage(page) {
  const authPages = ['vote', 'result', 'dashboard', 'admin'];
  if (authPages.includes(page) && !currentUser) { showPage('login'); return; }
  if (page === 'admin' && !isAdmin) { showPage('dashboard'); return; }

  if (resultTimer) { clearInterval(resultTimer); resultTimer = null; }

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (el) el.classList.add('active');

  document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('active'));
  const nb = document.getElementById('nav' + page.charAt(0).toUpperCase() + page.slice(1));
  if (nb) nb.classList.add('active');

  if (page === 'notice')     renderNotices();
  if (page === 'candidates') renderCandidatesPublic();
  if (page === 'vote')       renderVote();
  if (page === 'result')     renderResult();
  if (page === 'dashboard')  renderDashboard();
  if (page === 'admin')      renderAdmin();

  window.scrollTo(0, 0);
}

// ── TABS ──
function switchTab(id, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (btn) btn.classList.add('active');
  if (id === 'tabManage')  renderAdminManage();
  if (id === 'tabVoters')  renderAdminVoters();
  if (id === 'tabStats')   renderAdminStats();
}

// ── HELPERS ──
function setAlert(id, type, msg) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = `<div class="alert alert-${type}">${msg}</div>`;
}

// ── INIT ──
(function init() {
  if (!localStorage.getItem('dvCands_v3'))   db_saveCandidates(DEFAULT_CANDIDATES);
  if (!localStorage.getItem('dvNotices_v3')) db_saveNotices(DEFAULT_NOTICES);
  showPage('home');
})();
