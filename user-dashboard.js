let currentPanel = 'dashboard';

function showPanel(id, btn) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById('panel-' + id).classList.add('active');
  if (btn) btn.classList.add('active');
  const titles = {
    dashboard:         'Dashboard',
    profile:           'My Profile',
    appointments:      'My Appointments',
    events:            'Blood Drive Events',
    'donation-history': 'Donation History',
    'blood-request':   'Request Blood',
    'my-requests':     'My Requests',
    feedback:          'Feedback',
  };
  document.getElementById('pageTitle').textContent = titles[id] || id;
  currentPanel = id;
}

function bookEvent(btn, name) {
  btn.textContent = '✓ Booked!';
  btn.style.background = 'var(--crimson)';
  btn.style.color = 'white';
  btn.disabled = true;
  document.getElementById('bookAlert').classList.add('show');
}

let reqCount = 1;
function submitRequest() {
  const blood    = document.getElementById('req-blood').value;
  const units    = document.getElementById('req-units').value;
  const hospital = document.getElementById('req-hospital').value || 'General Hospital';
  const date     = document.getElementById('req-date').value || '2025-06-01';
  reqCount++;
  const rqId = 'RQ' + String(reqCount + 22).padStart(2, '0');
  const tbody = document.querySelector('#reqTable');
  const row = document.createElement('tr');
  row.innerHTML = `<td>${rqId}</td><td>${blood}</td><td>${units}</td><td>${hospital}</td><td>${date}</td><td><span class="badge badge-pending">Pending</span></td>`;
  tbody.appendChild(row);
  const alert = document.getElementById('reqAlert');
  alert.classList.add('show');
  setTimeout(() => alert.classList.remove('show'), 3000);
}

let rating = 0;
function rateStar(n) {
  rating = n;
  document.querySelectorAll('.star').forEach((s, i) => s.classList.toggle('lit', i < n));
}

function submitFeedback() {
  const txt = document.getElementById('feedbackText').value;
  if (!txt) { alert('Please enter your feedback.'); return; }
  const alert = document.getElementById('feedbackAlert');
  alert.classList.add('show');
  document.getElementById('feedbackText').value = '';
  document.querySelectorAll('.star').forEach(s => s.classList.remove('lit'));
  setTimeout(() => alert.classList.remove('show'), 3000);
}

function showAlert(btn) {
  const a = document.querySelector('.alert-success');
  a.textContent = '✅ Profile updated successfully!';
  a.classList.add('show');
  setTimeout(() => a.classList.remove('show'), 2500);
}

function logout() { window.location.href = 'user-login.html'; }
