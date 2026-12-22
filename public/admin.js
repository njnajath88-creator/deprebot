import {
  SECTION_B_QUESTIONS,
  SECTION_B_SCORE_RANGES,
  SECTION_C_OPTIONS,
  SECTION_C_QUESTIONS,
  getSectionBSeverityBand,
} from './questions-data.js';

const STORAGE_KEY = 'deprebot_admin_password';

const loginScreen = document.getElementById('admin-login-screen');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const loginSubmitBtn = document.getElementById('login-submit-btn');
const passwordInput = document.getElementById('admin-password-input');

const dashboard = document.getElementById('admin-dashboard');
const dashboardError = document.getElementById('dashboard-error');
const refreshBtn = document.getElementById('refresh-btn');
const exportCsvBtn = document.getElementById('export-csv-btn');
const logoutBtn = document.getElementById('logout-btn');
const qrBtn = document.getElementById('qr-btn');
const adminQrModal = document.getElementById('admin-qr-modal');
const adminQrCloseBtn = document.getElementById('admin-qr-close-btn');
const adminQrCopyBtn = document.getElementById('admin-qr-copy-btn');

const statTotal = document.getElementById('stat-total');
const statAvgB = document.getElementById('stat-avg-b');
const statAvgC = document.getElementById('stat-avg-c');
const statAvgCSub = document.getElementById('stat-avg-c-sub');
const statFlagged = document.getElementById('stat-flagged');
const levelBreakdown = document.getElementById('level-breakdown');
const lastUpdatedLabel = document.getElementById('last-updated-label');

const searchInput = document.getElementById('search-input');
const levelFilter = document.getElementById('level-filter');
const filteredCount = document.getElementById('filtered-count');
const submissionsTbody = document.getElementById('submissions-tbody');
const emptyState = document.getElementById('empty-state');

const detailModal = document.getElementById('detail-modal');
const detailModalTitle = document.getElementById('detail-modal-title');
const detailModalBody = document.getElementById('detail-modal-body');
const detailCloseBtn = document.getElementById('detail-close-btn');

let adminPassword = sessionStorage.getItem(STORAGE_KEY) || '';
let allSubmissions = [];

function escapeHtml(value) {
  const div = document.createElement('div');
  div.textContent = value == null ? '' : String(value);
  return div.innerHTML;
}

function showError(el, message) {
  if (!message) {
    el.classList.add('hidden');
    el.textContent = '';
    return;
  }
  el.textContent = message;
  el.classList.remove('hidden');
}

function formatDateTime(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

function isFlagged(row) {
  return Number(row.section_b_answers?.q9 || 0) > 0 || Number(row.section_b_score || 0) >= 43;
}

function csvCell(value) {
  let str = value == null ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function exportCsv() {
  const rows = getFilteredSubmissions();
  if (rows.length === 0) {
    showError(dashboardError, 'No submissions available to export.');
    return;
  }
  showError(dashboardError, '');

  const headers = [
    'ID',
    'Submitted At',
    'Participant Code / Name',
    'Assessment Date',
    'Age',
    'Sex',
    'Marital Status',
    'Educational Qualification',
    'Occupation',
    'Residence',
    'Prior Diagnosis',
    'Diagnosis Duration',
    'Current Treatment',
    'Treatment Types',
    'Section B Score (0-63)',
    'Depression Level',
    ...SECTION_B_QUESTIONS.map((q, i) => `B_Q${i + 1}`),
    'Section C Score (5-25)',
    'Section C Avg (1-5)',
    ...SECTION_C_QUESTIONS.map((_, i) => `C_Q${i + 1}`),
  ];

  const lines = [
    headers.map(csvCell).join(','),
    ...rows.map((row) => {
      const bAns = row.section_b_answers || {};
      const cAns = row.section_c_answers || {};
      return [
        row.id,
        formatDateTime(row.created_at),
        row.participant_code,
        row.assessment_date,
        row.age,
        row.sex,
        row.marital_status,
        row.education,
        row.occupation,
        row.residence,
        row.prior_diagnosis,
        row.diagnosis_duration || '',
        row.current_treatment,
        row.treatment_types || '',
        row.section_b_score,
        row.section_b_level,
        ...SECTION_B_QUESTIONS.map((q) => {
          const val = bAns[q.key];
          if (val == null) return '';
          return `${val} - ${q.options[String(val)] || ''}`;
        }),
        row.section_c_score,
        row.section_c_avg,
        ...SECTION_C_QUESTIONS.map((q) => {
          const val = cAns[q.key];
          if (val == null) return '';
          return `${val} - ${SECTION_C_OPTIONS[String(val)] || ''}`;
        }),
      ]
        .map(csvCell)
        .join(',');
    }),
  ];

  const csvContent = `\uFEFF${lines.join('\r\n')}`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `deprebot-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function getFilteredSubmissions() {
  const query = searchInput.value.trim().toLowerCase();
  const level = levelFilter.value;

  return allSubmissions.filter((row) => {
    if (level === 'flagged') {
      if (!isFlagged(row)) return false;
    } else if (level !== 'all' && row.section_b_level !== level) {
      return false;
    }

    if (!query) return true;
    const haystack = [
      row.participant_code,
      row.assessment_date,
      row.sex,
      row.marital_status,
      row.education,
      row.occupation,
      row.residence,
      row.section_b_level,
      row.prior_diagnosis,
      row.treatment_types,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });
}

function renderStats() {
  const total = allSubmissions.length;
  statTotal.textContent = String(total);

  if (total === 0) {
    statAvgB.textContent = '0.0';
    statAvgC.textContent = '0.0';
    statAvgCSub.textContent = 'out of 25 · 0.0 / 5';
    statFlagged.textContent = '0';
  } else {
    const sumB = allSubmissions.reduce((s, r) => s + Number(r.section_b_score || 0), 0);
    const sumC = allSubmissions.reduce((s, r) => s + Number(r.section_c_score || 0), 0);
    const avgB = sumB / total;
    const avgC = sumC / total;
    const avgC5 = avgC / 5;
    const flaggedCount = allSubmissions.filter(isFlagged).length;

    statAvgB.textContent = avgB.toFixed(1);
    statAvgC.textContent = avgC.toFixed(1);
    statAvgCSub.textContent = `out of 25 · ${avgC5.toFixed(1)} / 5`;
    statFlagged.textContent = String(flaggedCount);
  }

  levelBreakdown.innerHTML = SECTION_B_SCORE_RANGES.map((band) => {
    const count = allSubmissions.filter((r) => r.section_b_level === band.label).length;
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    return `
      <div class="breakdown-row">
        <div class="breakdown-label">
          ${escapeHtml(band.label)} <span>(${escapeHtml(band.rangeLabel)})</span>
        </div>
        <div class="breakdown-track">
          <div class="breakdown-fill" style="width: ${pct}%; background: ${band.color};"></div>
        </div>
        <div class="breakdown-count">${count} (${pct}%)</div>
      </div>
    `;
  }).join('');
}

function openDetailModal(row) {
  const band = getSectionBSeverityBand(Number(row.section_b_score || 0));
  const bAns = row.section_b_answers || {};
  const cAns = row.section_c_answers || {};

  detailModalTitle.textContent = `${row.participant_code} — Submitted ${formatDateTime(row.created_at)}`;

  detailModalBody.innerHTML = `
    <div>
      <h3 class="detail-section-title">Section A: Demographic Variable</h3>
      <div class="detail-grid">
        <div class="detail-item"><div class="detail-item-label">Participant Code / Name</div><div class="detail-item-value">${escapeHtml(row.participant_code)}</div></div>
        <div class="detail-item"><div class="detail-item-label">Assessment Date</div><div class="detail-item-value">${escapeHtml(row.assessment_date)}</div></div>
        <div class="detail-item"><div class="detail-item-label">Age</div><div class="detail-item-value">${escapeHtml(row.age)}</div></div>
        <div class="detail-item"><div class="detail-item-label">Sex</div><div class="detail-item-value">${escapeHtml(row.sex)}</div></div>
        <div class="detail-item"><div class="detail-item-label">Marital Status</div><div class="detail-item-value">${escapeHtml(row.marital_status)}</div></div>
        <div class="detail-item"><div class="detail-item-label">Educational Qualification</div><div class="detail-item-value">${escapeHtml(row.education)}</div></div>
        <div class="detail-item"><div class="detail-item-label">Occupation</div><div class="detail-item-value">${escapeHtml(row.occupation)}</div></div>
        <div class="detail-item"><div class="detail-item-label">Residence</div><div class="detail-item-value">${escapeHtml(row.residence)}</div></div>
      </div>
    </div>

    <div>
      <h3 class="detail-section-title">Clinical Characteristics</h3>
      <div class="detail-grid">
        <div class="detail-item"><div class="detail-item-label">1. Prior Depression Diagnosis</div><div class="detail-item-value">${escapeHtml(row.prior_diagnosis)}</div></div>
        <div class="detail-item"><div class="detail-item-label">2. Diagnosis Duration</div><div class="detail-item-value">${escapeHtml(row.diagnosis_duration || '—')}</div></div>
        <div class="detail-item"><div class="detail-item-label">3. Currently Receiving Treatment</div><div class="detail-item-value">${escapeHtml(row.current_treatment)}</div></div>
        <div class="detail-item"><div class="detail-item-label">4. Treatment Type(s)</div><div class="detail-item-value">${escapeHtml(row.treatment_types || '—')}</div></div>
      </div>
    </div>

    <div>
      <h3 class="detail-section-title">
        Section B: Depression Screening Using AI-Based Interactive Tool — ${escapeHtml(row.section_b_score)} / 63
        <span class="level-badge" style="background: ${band.color}; margin-left: 8px;">${escapeHtml(row.section_b_level)}</span>
      </h3>
      <div class="answer-list">
        ${SECTION_B_QUESTIONS.map((q) => {
          const val = bAns[q.key];
          const text = val == null ? 'Not recorded' : `${val} - ${q.options[String(val)] || ''}`;
          const highlight = q.key === 'q9' && Number(val || 0) > 0;
          return `
            <div class="answer-row ${highlight ? 'flag' : ''}">
              <div class="answer-q">${escapeHtml(q.label)}</div>
              <div class="answer-a">${escapeHtml(text)}${highlight ? ' (Safety Flag)' : ''}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div>
      <h3 class="detail-section-title">
        Section C: Usability &amp; Satisfaction — ${escapeHtml(row.section_c_score)} / 25 (Avg ${escapeHtml(row.section_c_avg)} / 5)
      </h3>
      <div class="answer-list">
        ${SECTION_C_QUESTIONS.map((q) => {
          const val = cAns[q.key];
          const text = val == null ? 'Not recorded' : `${val} - ${SECTION_C_OPTIONS[String(val)] || ''}`;
          return `
            <div class="answer-row">
              <div class="answer-q">${escapeHtml(q.label)}</div>
              <div class="answer-a">${escapeHtml(text)}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  detailModal.classList.remove('hidden');
}

function renderTable() {
  const rows = getFilteredSubmissions();
  filteredCount.textContent = String(rows.length);

  if (rows.length === 0) {
    submissionsTbody.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  submissionsTbody.innerHTML = rows
    .map((row, idx) => {
      const band = getSectionBSeverityBand(Number(row.section_b_score || 0));
      const q9Val = Number(row.section_b_answers?.q9 || 0);
      return `
        <tr data-id="${escapeHtml(row.id)}">
          <td>${idx + 1}</td>
          <td>${escapeHtml(formatDateTime(row.created_at))}</td>
          <td><strong>${escapeHtml(row.participant_code)}</strong></td>
          <td>${escapeHtml(row.age)} · ${escapeHtml(row.sex)}</td>
          <td><strong>${escapeHtml(row.section_b_score)}</strong> / 63</td>
          <td>
            <span class="level-badge" style="background: ${band.color};">${escapeHtml(row.section_b_level)}</span>
            ${q9Val > 0 ? `<span class="flag-tag">Q9: ${q9Val}</span>` : ''}
          </td>
          <td><strong>${escapeHtml(row.section_c_score)}</strong> / 25</td>
          <td>
            <div class="row-actions">
              <button type="button" class="btn btn-outline btn-sm view-btn" data-id="${escapeHtml(row.id)}">View</button>
              <button type="button" class="btn btn-danger btn-sm delete-btn" data-id="${escapeHtml(row.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');

  submissionsTbody.querySelectorAll('.view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = allSubmissions.find((r) => r.id === btn.dataset.id);
      if (row) openDetailModal(row);
    });
  });

  submissionsTbody.querySelectorAll('.delete-btn').forEach((btn) => {
    btn.addEventListener('click', () => handleDelete(btn.dataset.id));
  });
}

async function handleDelete(id) {
  const row = allSubmissions.find((r) => r.id === id);
  if (!row) return;
  const confirmed = window.confirm(
    `Delete submission for "${row.participant_code}"? This cannot be undone.`,
  );
  if (!confirmed) return;

  try {
    const res = await fetch(`/api/admin/submissions?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { 'x-admin-password': adminPassword },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Delete failed.');
    allSubmissions = allSubmissions.filter((r) => r.id !== id);
    renderStats();
    renderTable();
  } catch (err) {
    showError(dashboardError, err.message || 'Could not delete submission.');
  }
}

async function fetchSubmissions(password) {
  const res = await fetch('/api/admin/submissions', {
    headers: { 'x-admin-password': password },
  });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('Admin API endpoint unavailable. Deploy to Vercel to use /admin.');
  }
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status}).`);
    err.status = res.status;
    throw err;
  }
  return data.submissions || [];
}

async function loadDashboard() {
  refreshBtn.disabled = true;
  refreshBtn.textContent = 'Loading...';
  showError(dashboardError, '');

  try {
    allSubmissions = await fetchSubmissions(adminPassword);
    renderStats();
    renderTable();
    lastUpdatedLabel.textContent = `Updated ${new Date().toLocaleTimeString()}`;
    loginScreen.classList.add('hidden');
    dashboard.classList.remove('hidden');
  } catch (err) {
    if (err.status === 401) {
      sessionStorage.removeItem(STORAGE_KEY);
      adminPassword = '';
      dashboard.classList.add('hidden');
      loginScreen.classList.remove('hidden');
      showError(loginError, err.message);
    } else {
      showError(dashboardError, err.message);
      if (dashboard.classList.contains('hidden')) {
        showError(loginError, err.message);
      }
    }
  } finally {
    refreshBtn.disabled = false;
    refreshBtn.textContent = 'Refresh';
  }
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const pw = passwordInput.value;
  if (!pw) return;

  showError(loginError, '');
  loginSubmitBtn.disabled = true;
  loginSubmitBtn.textContent = 'Checking...';

  try {
    allSubmissions = await fetchSubmissions(pw);
    adminPassword = pw;
    sessionStorage.setItem(STORAGE_KEY, pw);
    passwordInput.value = '';
    renderStats();
    renderTable();
    lastUpdatedLabel.textContent = `Updated ${new Date().toLocaleTimeString()}`;
    loginScreen.classList.add('hidden');
    dashboard.classList.remove('hidden');
  } catch (err) {
    showError(loginError, err.message || 'Unable to sign in.');
  } finally {
    loginSubmitBtn.disabled = false;
    loginSubmitBtn.textContent = 'Unlock Dashboard';
  }
});

refreshBtn.addEventListener('click', loadDashboard);
exportCsvBtn.addEventListener('click', exportCsv);
searchInput.addEventListener('input', renderTable);
levelFilter.addEventListener('change', renderTable);

logoutBtn.addEventListener('click', () => {
  sessionStorage.removeItem(STORAGE_KEY);
  adminPassword = '';
  allSubmissions = [];
  dashboard.classList.add('hidden');
  loginScreen.classList.remove('hidden');
  showError(loginError, '');
  passwordInput.focus();
});

detailCloseBtn.addEventListener('click', () => detailModal.classList.add('hidden'));
detailModal.addEventListener('click', (event) => {
  if (event.target === detailModal) detailModal.classList.add('hidden');
});

qrBtn.addEventListener('click', () => adminQrModal.classList.remove('hidden'));
adminQrCloseBtn.addEventListener('click', () => adminQrModal.classList.add('hidden'));
adminQrModal.addEventListener('click', (event) => {
  if (event.target === adminQrModal) adminQrModal.classList.add('hidden');
});
adminQrCopyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('https://deprebot.vercel.app/');
    adminQrCopyBtn.textContent = 'Copied!';
    setTimeout(() => {
      adminQrCopyBtn.textContent = 'Copy Link';
    }, 1800);
  } catch {
    adminQrCopyBtn.textContent = 'Copy failed';
    setTimeout(() => {
      adminQrCopyBtn.textContent = 'Copy Link';
    }, 1800);
  }
});

if (adminPassword) {
  loadDashboard();
}
