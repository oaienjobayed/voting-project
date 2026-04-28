// ═══════════════════════════════════════════════════════
//  vote.js — Voting page render and cast vote logic
//  Digital Voting System · PUCian Teammates
// ═══════════════════════════════════════════════════════

function renderVote() {
  if (!currentUser) return;
  const cands     = db_getCandidates();
  const votedUsers = db_getVotedUsers();
  const hasVoted  = votedUsers[currentUser.email];
  const userWard  = currentUser.ward;
  const w         = WARDS[userWard];

  if (!userWard) {
    document.getElementById('voteAlert').innerHTML =
      `<div class="alert alert-danger">Your account has no ward assigned. Please re-register with a ward.</div>`;
    document.getElementById('voteList').innerHTML = '';
    return;
  }

  document.getElementById('voteSubtitle').textContent =
    `Voting for ${w ? w.label : userWard} — choose wisely, you can only vote once.`;

  if (hasVoted) {
    setAlert('voteAlert', 'success', '✅ You have already cast your vote! Check the results page.');
  } else {
    document.getElementById('voteAlert').innerHTML =
      `<div class="alert alert-info">📍 You are voting in <strong>${w ? w.label : userWard}</strong>. Only candidates from your ward are shown.</div>`;
  }

  const wardCands = cands.filter(c => c.ward === userWard);
  document.getElementById('voteList').innerHTML =
    `<div class="card-grid">${wardCands.map((c, i) => renderCandCard(c, i, true, !!hasVoted)).join('')}</div>`;
}

function castVote(id, name) {
  if (!currentUser) { showPage('login'); return; }

  const votedUsers = db_getVotedUsers();
  if (votedUsers[currentUser.email]) {
    setAlert('voteAlert', 'danger', 'You have already voted!');
    return;
  }

  const cands = db_getCandidates();
  const cand  = cands.find(c => c.id === id);
  if (!cand) return;
  if (cand.ward !== currentUser.ward) {
    setAlert('voteAlert', 'danger', 'You can only vote for candidates in your ward.');
    return;
  }

  if (!confirm(`Confirm vote for ${name}?`)) return;

  const votes = db_getVotes();
  votes[id] = (votes[id] || 0) + 1;
  votedUsers[currentUser.email] = {
    candidateId: id,
    candidateName: name,
    ward: currentUser.ward,
    time: new Date().toLocaleString()
  };
  db_saveVotes(votes);
  db_saveVotedUsers(votedUsers);
  localStorage.setItem('dvVoteTime_v3', Date.now());

  setAlert('voteAlert', 'success', '🎉 Vote cast successfully! Redirecting to results...');
  renderVote();
  setTimeout(() => showPage('result'), 1800);
}
