function showPanel(id, btn) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById('panel-' + id).classList.add('active');
  if (btn) btn.classList.add('active');
  const titles = {
    overview:     'Dashboard Overview',
    users:        'User Management',
    donors:       'Donor Management',
    recipients:   'Recipient Management',
    'blood-units': 'Blood Inventory',
    requests:     'Blood Requests',
    events:       'Events Management',
    appointments: 'Appointments',
    releases:     'Blood Releases',
    feedback:     'User Feedback',
  };
  document.getElementById('pageTitle').textContent = titles[id] || id;
}

function showModal(id)  { document.getElementById(id).classList.add('show'); }
function closeModal(id) { document.getElementById(id).classList.remove('show'); }

function approveReq(btn, id) {
  const row = document.getElementById('rq-' + id);
  if (row) {
    const statusCell = row.querySelector('.badge');
    if (statusCell) {
      statusCell.className = 'badge badge-completed';
      statusCell.textContent = 'Completed';
    }
    const actCell = row.cells[row.cells.length - 1];
    actCell.innerHTML = '<button class="action-btn ab-view">View</button>';
  }
  const msg = document.getElementById('reqSuccessMsg');
  if (msg) {
    msg.classList.add('show');
    setTimeout(() => msg.classList.remove('show'), 3000);
  }
  if (btn && btn.closest) {
    const td = btn.closest('td');
    if (td) td.innerHTML = '<button class="action-btn ab-view">View</button>';
  }
}

function logout() { window.location.href = 'admin-login.html'; }

// Load admin info from session
const admin = JSON.parse(
  sessionStorage.getItem('currentAdmin') ||
  '{"username":"Mark","id":"ADM1","chapter":"Legazpi City"}'
);
document.getElementById('adminName').textContent    = admin.username;
document.getElementById('adminChapter').textContent = admin.chapter + ' · ' + admin.id;
document.getElementById('adminAv').textContent      = admin.username[0];
