const admins = [
  { username: 'Mark',   password: 'adminpass1', id: 'ADM1', chapter: 'Legazpi City' },
  { username: 'Kiro',   password: 'adminpass2', id: 'ADM2', chapter: 'Albay' },
  { username: 'Cydrex', password: 'adminpass3', id: 'ADM3', chapter: 'Daraga' },
];

function togglePass() {
  const i = document.getElementById('adminPass');
  i.type = i.type === 'password' ? 'text' : 'password';
}

function adminLogin() {
  const u = document.getElementById('adminUser').value.trim();
  const p = document.getElementById('adminPass').value;
  const errMsg  = document.getElementById('errMsg');
  const succMsg = document.getElementById('succMsg');

  errMsg.classList.remove('show');
  succMsg.classList.remove('show');

  if (!u || !p) {
    errMsg.textContent = '❌ Please fill in all fields.';
    errMsg.classList.add('show');
    return;
  }

  const admin = admins.find(a => a.username === u && a.password === p);
  if (admin) {
    sessionStorage.setItem('currentAdmin', JSON.stringify(admin));
    succMsg.classList.add('show');
    setTimeout(() => { window.location.href = 'admin-dashboard.html'; }, 1200);
  } else {
    errMsg.textContent = '❌ Invalid username or password.';
    errMsg.classList.add('show');
  }
}

document.addEventListener('keydown', e => { if (e.key === 'Enter') adminLogin(); });
