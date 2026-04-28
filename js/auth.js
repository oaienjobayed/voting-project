// ═══════════════════════════════════════════════════════
//  auth.js — Registration, Login, Logout, Nav updates
//  Digital Voting System · PUCian Teammates
// ═══════════════════════════════════════════════════════

function doRegister() {
  const name  = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass  = document.getElementById('regPass').value;
  const ward  = document.getElementById('regWard').value;
  const nid   = document.getElementById('regNid').value.trim();

  if (!name || !email || !pass || !ward) {
    setAlert('regAlert', 'danger', 'Please fill all required fields and select your ward.');
    return;
  }
  if (pass.length < 6) {
    setAlert('regAlert', 'danger', 'Password must be at least 6 characters.');
    return;
  }

  let users = db_getUsers();
  if (users.find(u => u.email === email)) {
    setAlert('regAlert', 'danger', 'This email is already registered.');
    return;
  }
  if (nid && users.find(u => u.nid === nid)) {
    setAlert('regAlert', 'danger', 'This NID is already registered.');
    return;
  }

  const newUser = { name, email, pass, ward, nid, registeredAt: new Date().toLocaleString() };
  users.push(newUser);
  db_saveUsers(users);
  setAlert('regAlert', 'success', '✅ Registration successful! Redirecting to login...');
  setTimeout(() => showPage('login'), 1300);
}

function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPass').value;
  const users = db_getUsers();
  const user  = users.find(u => u.email === email && u.pass === pass);
  if (!user) { setAlert('loginAlert', 'danger', 'Invalid email or password.'); return; }
  currentUser = user;
  isAdmin = false;
  updateNav();
  showPage('dashboard');
}

function showAdminLoginForm() {
  const a = document.getElementById('adminLoginArea');
  a.style.display = a.style.display === 'none' ? 'block' : 'none';
}

function doAdminLogin() {
  const email = document.getElementById('adminEmail').value.trim();
  const pass  = document.getElementById('adminPass').value;
  if (email === 'PUCteam@gmail.com' && pass === 'PUC@#12') {
    currentUser = { name: 'Rahatul Aman Nakib', email: 'PUCteam@gmail.com', ward: null };
    isAdmin = true;
    updateNav();
    showPage('admin');
  } else {
    setAlert('loginAlert', 'danger', 'Invalid admin credentials.');
  }
}

function doLogout() {
  currentUser = null;
  isAdmin = false;
  updateNav();
  showPage('home');
}

function updateNav() {
  const li = !!currentUser;
  document.getElementById('navLogin').style.display    = li ? 'none' : '';
  document.getElementById('navRegister').style.display = li ? 'none' : '';
  document.getElementById('navDash').style.display     = li ? '' : 'none';
  document.getElementById('navVote').style.display     = li ? '' : 'none';
  document.getElementById('navResult').style.display   = li ? '' : 'none';
  document.getElementById('logoutBtn').style.display   = li ? '' : 'none';
}
