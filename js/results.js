// ═══════════════════════════════════════════════════════
//  results.js — Election results rendering
//  Digital Voting System · PUCian Teammates
// ═══════════════════════════════════════════════════════

function renderResult() {
  if (resultTimer) { clearInterval(resultTimer); resultTimer = null; }

  const votedUsers = db_getVotedUsers();
  const hasVoted   = currentUser && votedUsers[currentUser.email];

  if (!hasVoted && !db_isResultPublished()) {
    document.getElementById('resultArea').innerHTML = `
      <div class="countdown-box">
        <div style="font-size:2.5rem; margin-bottom:0.75rem">🗳</div>
        <h3 style="font-family:var(--font-head); margin-bottom:0.5rem; font-size:1.3rem">You haven't voted yet</h3>
        <p style="color:var(--text-muted); margin-bottom:1.5rem">Cast your vote first to see live results.</p>
        <button class="btn-primary" onclick="showPage('vote')">Go Vote Now</button>
      </div>`;
    return;
  }

  if (!db_isResultPublished()) {
    const voteTime = parseInt(localStorage.getItem('dvVoteTime_v3') || '0');
    const delay    = 60 * 1000;
    const update   = () => {
      const diff = Date.now() - voteTime;
      if (diff >= delay) {
        clearInterval(resultTimer);
        resultTimer = null;
        showActualResults();
      } else {
        const rem = Math.ceil((delay - diff) / 1000);
        document.getElementById('resultArea').innerHTML = `
          <div class="countdown-box">
            <div style="color:var(--text-muted);font-size:0.85rem;margin-bottom:1rem;text-transform:uppercase;letter-spacing:1px">Results revealed in</div>
            <div class="countdown-num">${rem}</div>
            <div class="countdown-lbl">seconds</div>
          </div>`;
      }
    };
    update();
    resultTimer = setInterval(update, 1000);
  } else {
    showActualResults();
  }
}

function showActualResults() {
  const cands  = db_getCandidates();
  const votes  = db_getVotes();
  let html     = '';
  let globalWinner = null;
  let globalMax    = -1;

  Object.entries(WARDS).forEach(([wk, wv]) => {
    const wCands = cands
      .filter(c => c.ward === wk)
      .map(c => ({ ...c, v: votes[c.id] || 0 }))
      .sort((a, b) => b.v - a.v);
    const wTotal     = wCands.reduce((s, c) => s + c.v, 0) || 1;
    const wMax       = wCands[0]?.v || 0;
    const wardWinner = wCands[0];

    if (wardWinner && wardWinner.v > globalMax) { globalMax = wardWinner.v; globalWinner = wardWinner; }

    html += `
      <div class="ward-result-section">
        <div class="ward-result-header">
          <span class="ward-badge ${wv.badgeClass}">📍 ${wv.label}</span>
          <span style="color:var(--text-muted);font-size:0.82rem;margin-left:auto">${wCands.reduce((s, c) => s + c.v, 0)} vote${wCands.reduce((s, c) => s + c.v, 0) !== 1 ? 's' : ''}</span>
        </div>
        ${wCands.map((c, i) => `
          <div class="result-row ${i === 0 && wMax > 0 ? 'result-winner' : ''}">
            <div class="result-name">${i === 0 && wMax > 0 ? '<span class="winner-crown">👑</span>' : ''}${c.name}</div>
            <div class="result-bar-wrap"><div class="result-bar ${wv.barClass}" style="width:${wMax > 0 ? (c.v / wMax * 100).toFixed(1) : 0}%"></div></div>
            <div class="result-votes">${c.v} vote${c.v !== 1 ? 's' : ''} (${wTotal > 1 ? (c.v / wTotal * 100).toFixed(1) : 0}%)</div>
          </div>`).join('')}
      </div>`;
  });

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  let finalHtml = '';
  if (globalWinner && globalMax > 0) {
    finalHtml += `
      <div class="global-winner-box">
        <span class="big-crown">🏆</span>
        <div style="font-size:0.8rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:0.3rem">Overall Global Winner</div>
        <div class="global-winner-name">${globalWinner.name}</div>
        <div class="global-winner-sub">${globalWinner.party} · ${WARDS[globalWinner.ward]?.label} · ${globalWinner.v} vote${globalWinner.v !== 1 ? 's' : ''}</div>
      </div>`;
  }

  finalHtml += `<div style="margin-bottom:1.25rem;color:var(--text-muted);font-size:0.85rem">Total votes cast across all wards: <strong style="color:var(--orange)">${totalVotes}</strong></div>`;
  finalHtml += html;
  document.getElementById('resultArea').innerHTML = finalHtml;

  // Animate bars
  setTimeout(() => {
    document.querySelectorAll('.result-bar').forEach(b => {
      const w = b.style.width;
      b.style.width = '0';
      setTimeout(() => b.style.width = w, 50);
    });
  }, 100);
}
