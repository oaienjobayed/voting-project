// ═══════════════════════════════════════════════════════
//  notices.js — Notice board & Contact form
//  Digital Voting System · PUCian Teammates
// ═══════════════════════════════════════════════════════

function renderNotices() {
  const ns = db_getNotices();
  document.getElementById('noticeList').innerHTML = ns.slice().reverse().map(n => `
    <div class="notice-item">
      <strong>${n.title}</strong>
      <div class="notice-date">📅 ${n.date}</div>
    </div>`).join('') || '<p style="color:var(--text-muted)">No notices yet.</p>';
}

function submitContact() {
  const n = document.getElementById('cName').value.trim();
  const e = document.getElementById('cEmail').value.trim();
  const m = document.getElementById('cMsg').value.trim();
  if (!n || !e || !m) { setAlert('contactAlert', 'danger', 'Please fill all fields.'); return; }
  setAlert('contactAlert', 'success', "✅ Message sent! We'll get back to you soon.");
  document.getElementById('cName').value  = '';
  document.getElementById('cEmail').value = '';
  document.getElementById('cMsg').value   = '';
}
