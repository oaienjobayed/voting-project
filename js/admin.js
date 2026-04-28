// ═══════════════════════════════════════════════════════
//  admin.js — Admin panel: manage candidates, voters,
//             notices, publish result, statistics
//  Digital Voting System · PUCian Teammates
// ═══════════════════════════════════════════════════════

function renderAdmin() {
  renderAdminManage();
  renderAdminVoters();
  renderAdminStats();
}

function renderAdminManage() {
  const cands = db_getCandidates();
  ['ward03', 'ward32', 'ward21'].forEach(wk => {
    const id = 'manageList' + wk.replace('ward', '');
    const wc = cands.filter(c => c.ward === wk);
    document.getElementById(id).innerHTML = wc.length
      ? wc.map(c => `
          <div class="admin-cand-row">
            <div>
              <strong style="font-family:var(--font-head)">${c.name}</strong>
              <span style="color:var(--text-muted);font-size:0.82rem"> — ${c.party}</span>
              <div style="font-size:0.75rem;color:var(--text-muted);margin-top:0.2rem">Votes: <strong style="color:var(--orange)">${(db_getVotes()[c.id] || 0)}</strong></div>
            </div>
            <button class="del-btn" onclick="adminDel(${c.id})">Delete</button>
          </div>`).join('')
      : '<p style="color:var(--text-muted);font-size:0.88rem">No candidates in this ward.</p>';
  });
}

function adminAddCandidate() {
  const name  = document.getElementById('addName').value.trim();
  const party = document.getElementById('addParty').value.trim();
  const ward  = document.getElementById('addWard').value;
  const age   = document.getElementById('addAge').value.trim();
  const bio   = document.getElementById('addBio').value.trim();

  if (!name || !party || !ward) {
    setAlert('addAlert', 'danger', 'Please fill name, party, and ward.');
    return;
  }

  let cands = db_getCandidates();
  const newId = Math.max(...cands.map(c => c.id), 0) + 1;
  cands.push({ id: newId, name, party, ward, age: age || '—', bio: bio || '', promises: [] });
  db_saveCandidates(cands);

  document.getElementById('addName').value  = '';
  document.getElementById('addParty').value = '';
  document.getElementById('addWard').value  = '';
  document.getElementById('addAge').value   = '';
  document.getElementById('addBio').value   = '';

  setAlert('addAlert', 'success', '✅ Candidate added successfully!');
  renderAdminManage();
}

function adminDel(id) {
  if (!confirm('Delete this candidate and their votes?')) return;
  let cands = db_getCandidates().filter(c => c.id !== id);
  db_saveCandidates(cands);
  let votes = db_getVotes();
  delete votes[id];
  db_saveVotes(votes);
  renderAdminManage();
}

function renderAdminVoters() {
  const users      = db_getUsers();
  const votedUsers = db_getVotedUsers();

  if (!users.length) {
    document.getElementById('adminVoterTable').innerHTML =
      '<p style="color:var(--text-muted)">No voters registered yet.</p>';
    return;
  }

  document.getElementById('adminVoterTable').innerHTML = `
    <div style="overflow-x:auto">
    <table class="voters-table">
      <thead><tr>
        <th>#</th><th>Name</th><th>Email</th><th>Ward</th><th>NID</th><th>Status</th><th>Voted For</th><th>Time</th>
      </tr></thead>
      <tbody>
        ${users.map((u, i) => {
          const vr = votedUsers[u.email];
          return `<tr>
            <td>${i + 1}</td>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${WARDS[u.ward]?.label || u.ward || '—'}</td>
            <td>${u.nid || '—'}</td>
            <td>${vr ? '<span class="status-voted">✓ Voted</span>' : '<span class="status-pending">Pending</span>'}</td>
            <td>${vr ? vr.candidateName : '—'}</td>
            <td style="font-size:0.78rem;color:var(--text-muted)">${vr ? vr.time : '—'}</td>
          </tr>`;
        }).join('')}
      </tbody>
    </table></div>
    <p style="color:var(--text-muted);font-size:0.8rem;margin-top:0.75rem">
      Total registered voters: <strong style="color:var(--orange)">${users.length}</strong> · 
      Votes cast: <strong style="color:var(--green)">${Object.keys(votedUsers).length}</strong>
    </p>`;
}

function renderAdminStats() {
  const cands      = db_getCandidates();
  const votes      = db_getVotes();
  const users      = db_getUsers();
  const votedUsers = db_getVotedUsers();
  let html = '';

  Object.entries(WARDS).forEach(([wk, wv]) => {
    const wUsers = users.filter(u => u.ward === wk);
    const wVoted = wUsers.filter(u => votedUsers[u.email]).length;
    const wCands = cands.filter(c => c.ward === wk);
    const wVotes = wCands.reduce((s, c) => s + (votes[c.id] || 0), 0);
    html += `
      <div class="dash-card" style="text-align:left;margin-bottom:1rem;padding:1.25rem 1.5rem;">
        <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem">
          <span class="ward-badge ${wv.badgeClass}">${wv.label}</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:0.75rem;text-align:center">
          <div><div class="dash-num" style="font-size:1.5rem">${wUsers.length}</div><div class="dash-lbl">Registered</div></div>
          <div><div class="dash-num" style="font-size:1.5rem;color:var(--green)">${wVoted}</div><div class="dash-lbl">Voted</div></div>
          <div><div class="dash-num" style="font-size:1.5rem">${wVotes}</div><div class="dash-lbl">Votes Cast</div></div>
        </div>
      </div>`;
  });

  document.getElementById('adminStats').innerHTML = `
    <div style="margin-bottom:2rem">${html}</div>
    <div class="dash-card" style="text-align:center">
      <div class="dash-num">${users.length}</div><div class="dash-lbl">Total Registered Voters</div>
    </div>`;
}

function adminAddNotice() {
  const title = document.getElementById('noticeTitle').value.trim();
  const date  = document.getElementById('noticeDate').value.trim();
  if (!title || !date) { setAlert('noticeAddAlert', 'danger', 'Fill in both fields.'); return; }
  let ns = db_getNotices();
  ns.push({ title, date });
  db_saveNotices(ns);
  document.getElementById('noticeTitle').value = '';
  document.getElementById('noticeDate').value  = '';
  setAlert('noticeAddAlert', 'success', '✅ Notice posted!');
}

function publishResult() {
  db_publishResult();
  setAlert('publishAlert', 'success', '✅ Results are now public to all users!');
}

function adminResetElection() {
  if (!confirm('⚠️ This will DELETE all votes and voting records. Are you absolutely sure?')) return;
  if (!confirm('Second confirmation: ALL votes will be permanently deleted. Continue?')) return;
  localStorage.removeItem('dvVotes_v3');
  localStorage.removeItem('dvVotedUsers_v3');
  localStorage.removeItem('dvResultPublished_v3');
  localStorage.removeItem('dvVoteTime_v3');
  setAlert('publishAlert', 'success', '✅ Election has been reset. All votes cleared.');
  renderAdmin();
}
