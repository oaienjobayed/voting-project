// ═══════════════════════════════════════════════════════
//  candidates.js — Public candidate listing & profile modal
//  Digital Voting System · PUCian Teammates
// ═══════════════════════════════════════════════════════

function renderCandidatesPublic() {
  const cands = db_getCandidates();
  let html = '';
  Object.entries(WARDS).forEach(([wk, wv]) => {
    const wc = cands.filter(c => c.ward === wk);
    html += `
      <div class="ward-section-header">
        <span class="ward-badge ${wv.badgeClass}">📍 ${wv.label}</span>
      </div>
      <div class="ward-section-body" style="margin-bottom:2rem;">
        <div class="card-grid">
          ${wc.map((c, i) => renderCandCard(c, i, false, false)).join('')}
        </div>
      </div>`;
  });
  document.getElementById('candidatePublicList').innerHTML = html;
}

function renderCandCard(c, i, showVoteBtn, hasVoted) {
  const grad = avatarGradients[c.id % avatarGradients.length];
  const w = WARDS[c.ward] || {};
  let actionHtml = '';
  if (showVoteBtn) {
    actionHtml = hasVoted
      ? `<div class="voted-badge">Voted ✓</div>`
      : `<button class="vote-btn" onclick="castVote(${c.id}, '${c.name.replace(/'/g, "\\'")}')">Vote for ${c.name}</button>`;
  }
  return `
    <div class="cand-card" style="--cand-color:${w.color || 'var(--orange)'}">
      <div class="cand-avatar" style="background:${grad}">${c.name[0]}</div>
      <div class="cand-name">${c.name}</div>
      <div class="cand-party">🏛 ${c.party}</div>
      <div><span class="ward-badge ${w.badgeClass || ''}" style="margin-bottom:1rem">📍 ${w.label || c.ward}</span></div>
      <div class="cand-stats-row">
        <div class="cand-stat">Age: <strong>${c.age || '—'}</strong></div>
      </div>
      <button class="profile-btn" onclick="openProfile(${c.id})">View Full Profile</button>
      ${actionHtml}
    </div>`;
}

// ── PROFILE MODAL ──
function openProfile(id) {
  const c = db_getCandidates().find(x => x.id === id);
  if (!c) return;
  const grad = avatarGradients[c.id % avatarGradients.length];
  const w = WARDS[c.ward] || {};
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-avatar" style="background:${grad}">${c.name[0]}</div>
    <div class="modal-name">${c.name}</div>
    <div class="modal-party">🏛 ${c.party}</div>
    <div class="modal-info-row">
      <span class="ward-badge ${w.badgeClass || ''}">📍 ${w.label || c.ward}</span>
      <span class="modal-tag">Age: ${c.age || '—'}</span>
    </div>
    <div class="modal-section">
      <h4>Biography</h4>
      <p>${c.bio || 'No biography available.'}</p>
    </div>
    ${(c.promises && c.promises.length) ? `
    <div class="modal-section">
      <h4>Campaign Promises</h4>
      <ul class="modal-promises" style="padding-left:1.2rem">
        ${c.promises.map(p => `<li>✅ ${p}</li>`).join('')}
      </ul>
    </div>` : ''}`;
  document.getElementById('profileModal').classList.add('open');
}

function closeModal() {
  document.getElementById('profileModal').classList.remove('open');
}

// Close modal on backdrop click — runs after DOM is ready
document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('profileModal').addEventListener('click', function (e) {
    if (e.target === this) closeModal();
  });
});
