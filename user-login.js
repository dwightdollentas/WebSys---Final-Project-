const users = [
  { email: 'alex.ramos@example.com',   password: 'Pass@001', id: 'U001' },
  { email: 'bianca.lopez@example.com', password: 'Pass@002', id: 'U002' },
  { email: 'carlo.diaz@example.com',   password: 'Pass@003', id: 'U003' },
  { email: 'diana.cruz@example.com',   password: 'Pass@004', id: 'U004' },
  // demo user
  { email: 'demo@lifeflow.com', password: 'demo123', id: 'U001' },
];

function togglePass() {
  const inp = document.getElementById('password');
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

function handleLogin() {
  const email    = document.getElementById('email').value.trim();
  const pass     = document.getElementById('password').value;
  const errorMsg   = document.getElementById('errorMsg');
  const successMsg = document.getElementById('successMsg');

  errorMsg.classList.remove('show');
  successMsg.classList.remove('show');

  if (!email || !pass) {
    errorMsg.textContent = '❌ Please fill in all fields.';
    errorMsg.classList.add('show');
    return;
  }

  const user = users.find(u => u.email === email && u.password === pass);
  if (user) {
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    successMsg.classList.add('show');
    setTimeout(() => { window.location.href = 'user-dashboard.html'; }, 1200);
  } else {
    errorMsg.textContent = '❌ Invalid email or password. Please try again.';
    errorMsg.classList.add('show');
  }
}

document.addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
