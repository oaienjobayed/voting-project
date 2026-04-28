// ═══════════════════════════════════════════════════════
//  dashboard.js — User dashboard rendering
//  Digital Voting System · PUCian Teammates
// ═══════════════════════════════════════════════════════

function renderDashboard() {
  if (!currentUser) return;
  const u = currentUser;

  document.getElementById('dashAva').textContent  = u.name[0].toUpperCase();
  document.getElementById('dashName').textContent = u.name;
  document.getElementById('dashRole').textContent = isAdmin ? '⚙️ Administrator' : '🗳 Voter';
  document.getElementById('dashWard').textContent = isAdmin ? 'All Wards Access' : (WARDS[u.ward]?.label || '—');

  const users      = db_getUsers();
  const votedUsers = db_getVotedUsers();
  const hasVoted   = votedUsers[u.email];

  document.getElementById('dashVotersCount').textContent = users.length;
  document.getElementById('dashVotedCount').textContent  = Object.keys(votedUsers).length;
  document.getElementById('dashCandCount').textContent   = db_getCandidates().length;
  document.getElementById('dashVoteStatus').textContent  = hasVoted ? '✓ Voted' : 'Pending';
  document.getElementById('adminBtn').style.display      = isAdmin ? '' : 'none';
}
