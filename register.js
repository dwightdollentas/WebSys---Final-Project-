let selectedChapter  = 'db_01';
let selectedBloodType = '';
let roles = { donor: false, recipient: false };
let currentStep = 1;

function selectChapter(el, val) {
  document.querySelectorAll('.chapter-opt').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  selectedChapter = val;
}

function toggleRole(role) {
  roles[role] = !roles[role];
  const card = document.getElementById('role-' + role);
  card.classList.toggle('selected', roles[role]);
  if (role === 'donor') {
    document.getElementById('donor-fields').classList.toggle('show', roles[role]);
  }
}

function selectBlood(el, type) {
  document.querySelectorAll('.blood-opt').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  selectedBloodType = type;
}

function updateProgress(step) {
  for (let i = 1; i <= 4; i++) {
    const circle = document.getElementById('pc' + i);
    const label  = document.getElementById('pl' + i);
    circle.classList.remove('active', 'done');
    label.classList.remove('active');
    if (i < step)       { circle.classList.add('done'); circle.innerHTML = '✓'; }
    else if (i === step) { circle.classList.add('active'); circle.innerHTML = i; label.classList.add('active'); }
    else                 { circle.innerHTML = i; }
    if (i < 4) {
      const line = document.getElementById('line' + i);
      line.classList.toggle('done', i < step);
    }
  }
}

function goStep(n) {
  // Validate step 1
  if (n > 1 && currentStep === 1) {
    const e  = document.getElementById('reg-email').value;
    const p  = document.getElementById('reg-pass').value;
    const p2 = document.getElementById('reg-pass2').value;
    if (!e || !p || !p2) { alert('Please fill in all account fields.'); return; }
    if (p !== p2)         { alert('Passwords do not match.'); return; }
    if (p.length < 6)     { alert('Password must be at least 6 characters.'); return; }
  }
  // Validate step 2
  if (n > 2 && currentStep === 2) {
    const f = document.getElementById('reg-fname').value;
    const l = document.getElementById('reg-lname').value;
    if (!f || !l) { alert('First and last name are required.'); return; }
  }
  // Validate step 3
  if (n > 3 && currentStep === 3) {
    if (!roles.donor && !roles.recipient) { alert('Please select at least one role.'); return; }
    if (roles.donor && !selectedBloodType) { alert('Please select your blood type.'); return; }
  }
  if (n === 4) fillReview();
  document.getElementById('step' + currentStep).classList.remove('active');
  currentStep = n;
  document.getElementById('step' + n).classList.add('active');
  updateProgress(n === 5 ? 4 : n);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function fillReview() {
  const chapterNames = {
    db_01: 'Legazpi City (DB-01)',
    db_02: 'Albay (DB-02)',
    db_03: 'Daraga (DB-03)',
  };
  document.getElementById('rv-email').textContent   = document.getElementById('reg-email').value || '—';
  document.getElementById('rv-chapter').textContent = chapterNames[selectedChapter] || '—';
  const fn = document.getElementById('reg-fname').value;
  const mn = document.getElementById('reg-mname').value;
  const ln = document.getElementById('reg-lname').value;
  document.getElementById('rv-name').textContent    = [fn, mn, ln].filter(Boolean).join(' ') || '—';
  document.getElementById('rv-dob').textContent     = document.getElementById('reg-bdate').value || '—';
  const sexVal = document.getElementById('reg-sex').value;
  document.getElementById('rv-sex').textContent     = sexVal === 'M' ? 'Male' : sexVal === 'F' ? 'Female' : '—';
  document.getElementById('rv-mobile').textContent  = document.getElementById('reg-mobile').value || '—';
  document.getElementById('rv-address').textContent = document.getElementById('reg-address').value || '—';
  const roleArr = [];
  if (roles.donor)     roleArr.push('🩸 Donor');
  if (roles.recipient) roleArr.push('🏥 Recipient');
  document.getElementById('rv-roles').textContent = roleArr.join(', ') || '—';
  document.getElementById('rv-blood').textContent = roles.donor ? (selectedBloodType || '—') : 'N/A';
}

function submitReg() {
  const userId = 'U0' + (Math.floor(Math.random() * 900) + 100);
  document.getElementById('new-user-id').textContent = 'User ID: ' + userId;
  document.getElementById('step4').classList.remove('active');
  currentStep = 5;
  document.getElementById('step5').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Pre-select role from URL param
const params = new URLSearchParams(window.location.search);
if (params.get('role') === 'recipient') {
  toggleRole('recipient');
}
