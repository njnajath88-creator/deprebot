import {
  RESPONSE_OPTIONS,
  SCREENING_QUESTIONS,
  evaluateScreening,
  parseScaleInput,
} from './scoring.js';

const introScreen = document.getElementById('intro-screen');
const introContinueBtn = document.getElementById('intro-continue-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const welcomeStartBtn = document.getElementById('welcome-start-btn');
const sectionAScreen = document.getElementById('section-a-screen');
const sectionAForm = document.getElementById('section-a-form');
const sectionABackBtn = document.getElementById('section-a-back-btn');
const sectionAError = document.getElementById('section-a-error');
const clinicalScreen = document.getElementById('clinical-screen');
const clinicalForm = document.getElementById('clinical-form');
const clinicalBackBtn = document.getElementById('clinical-back-btn');
const clinicalError = document.getElementById('clinical-error');
const sectionBIntroScreen = document.getElementById('section-b-intro-screen');
const sectionBIntroNextBtn = document.getElementById('section-b-intro-next-btn');
const sectionBBackBtn = document.getElementById('section-b-back-btn');
const sectionBQuestionsScreen = document.getElementById('section-b-questions-screen');
const sectionBQuestionsBackBtn = document.getElementById('section-b-questions-back-btn');
const sectionBForm = document.getElementById('section-b-form');
const sectionBError = document.getElementById('section-b-error');
const treatmentOtherCheckbox = document.getElementById('treatment-other-checkbox');
const treatmentOtherInput = document.getElementById('treatment-other-input');
const participantCodeInput = document.getElementById('participant-code-input');
const participantAgeInput = document.getElementById('participant-age-input');
const participantDateInput = document.getElementById('participant-date-input');
const sexOtherRadio = document.getElementById('sex-other-radio');
const sexOtherInput = document.getElementById('sex-other-input');
const occupationOtherRadio = document.getElementById('occupation-other-radio');
const occupationOtherInput = document.getElementById('occupation-other-input');
const appShell = document.getElementById('app-shell');
const participantBadge = document.getElementById('participant-badge');
const editInfoBtn = document.getElementById('edit-info-btn');
const chatMessages = document.getElementById('chat-messages');
const quickReplies = document.getElementById('quick-replies');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const backBtn = document.getElementById('back-btn');
const restartBtn = document.getElementById('restart-btn');
const progressLabel = document.getElementById('progress-label');
const progressPercent = document.getElementById('progress-percent');
const progressFill = document.getElementById('progress-fill');
const progressRole = document.getElementById('progress-bar-role');

const state = {
  introDismissed: false,
  demographics: {
    participantCode: '',
    age: '',
    date: '',
    sex: '',
    maritalStatus: '',
    education: '',
    occupation: '',
    residence: '',
    priorDiagnosis: '',
    diagnosisDuration: '',
    currentTreatment: '',
    treatmentTypes: '',
  },
  sectionB: {
    q1: '',
    q2: '',
    q3: '',
  },
  currentIndex: 0,
  answers: [],
  completed: false,
  busy: false,
};

let autoIntroTimer = null;

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function showWelcomeCard() {
  if (state.introDismissed) return;
  state.introDismissed = true;
  if (autoIntroTimer) clearTimeout(autoIntroTimer);

  introScreen.classList.add('fade-out');
  setTimeout(() => {
    introScreen.classList.add('hidden');
    welcomeScreen.classList.remove('hidden');
  }, 880);
}

function showSectionA() {
  sectionAError.classList.add('hidden');
  sectionAError.textContent = '';
  if (!participantDateInput.value) {
    participantDateInput.value = state.demographics.date || getTodayDateString();
  }
  if (state.demographics.participantCode) {
    participantCodeInput.value = state.demographics.participantCode;
  }
  if (state.demographics.age) {
    participantAgeInput.value = state.demographics.age;
  }

  const fromScreen = !welcomeScreen.classList.contains('hidden') ? welcomeScreen : appShell;
  fromScreen.classList.add('fade-out');
  setTimeout(() => {
    fromScreen.classList.add('hidden');
    fromScreen.classList.remove('fade-out');
    sectionAScreen.classList.remove('hidden');
    participantCodeInput.focus();
  }, 380);
}

function backToWelcome() {
  sectionAScreen.classList.add('fade-out');
  setTimeout(() => {
    sectionAScreen.classList.add('hidden');
    sectionAScreen.classList.remove('fade-out');
    welcomeScreen.classList.remove('hidden');
  }, 380);
}

function showClinicalScreen() {
  clinicalError.classList.add('hidden');
  clinicalError.textContent = '';

  sectionAScreen.classList.add('fade-out');
  setTimeout(() => {
    sectionAScreen.classList.add('hidden');
    sectionAScreen.classList.remove('fade-out');
    clinicalScreen.classList.remove('hidden');
  }, 380);
}

function backToSectionA() {
  clinicalScreen.classList.add('fade-out');
  setTimeout(() => {
    clinicalScreen.classList.add('hidden');
    clinicalScreen.classList.remove('fade-out');
    sectionAScreen.classList.remove('hidden');
  }, 380);
}

function showSectionBIntro() {
  clinicalScreen.classList.add('fade-out');
  setTimeout(() => {
    clinicalScreen.classList.add('hidden');
    clinicalScreen.classList.remove('fade-out');
    sectionBIntroScreen.classList.remove('hidden');
  }, 380);
}

function backToClinicalFromSectionB() {
  sectionBIntroScreen.classList.add('fade-out');
  setTimeout(() => {
    sectionBIntroScreen.classList.add('hidden');
    sectionBIntroScreen.classList.remove('fade-out');
    clinicalScreen.classList.remove('hidden');
  }, 380);
}

function showSectionBQuestions() {
  sectionBError.classList.add('hidden');
  sectionBError.textContent = '';

  sectionBIntroScreen.classList.add('fade-out');
  setTimeout(() => {
    sectionBIntroScreen.classList.add('hidden');
    sectionBIntroScreen.classList.remove('fade-out');
    sectionBQuestionsScreen.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 380);
}

function backToSectionBIntro() {
  sectionBQuestionsScreen.classList.add('fade-out');
  setTimeout(() => {
    sectionBQuestionsScreen.classList.add('hidden');
    sectionBQuestionsScreen.classList.remove('fade-out');
    sectionBIntroScreen.classList.remove('hidden');
  }, 380);
}

function openChatbot() {
  if (state.demographics.participantCode) {
    participantBadge.textContent = `ID: ${state.demographics.participantCode}`;
    participantBadge.classList.remove('hidden');
  } else {
    participantBadge.classList.add('hidden');
  }

  sectionBQuestionsScreen.classList.add('fade-out');
  setTimeout(() => {
    sectionBQuestionsScreen.classList.add('hidden');
    sectionBQuestionsScreen.classList.remove('fade-out');
    appShell.classList.remove('hidden');
    startScreening();
  }, 380);
}

function updateProgress() {
  const answeredCount = state.answers.length;
  const total = SCREENING_QUESTIONS.length;
  const pct = Math.round((answeredCount / total) * 100);

  if (state.completed) {
    progressLabel.textContent = `Completed (${total} of ${total})`;
  } else {
    progressLabel.textContent = `Question ${Math.min(state.currentIndex + 1, total)} of ${total}`;
  }
  progressPercent.textContent = `${pct}%`;
  progressFill.style.width = `${pct}%`;
  progressRole.setAttribute('aria-valuenow', String(answeredCount));
  backBtn.disabled = state.answers.length === 0 || state.busy;
}

function scrollToBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendMessage(role, contentHtml) {
  const row = document.createElement('div');
  row.className = `msg-row ${role}`;

  if (role === 'bot') {
    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = 'DB';
    row.appendChild(avatar);
  }

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.innerHTML = contentHtml;
  row.appendChild(bubble);

  chatMessages.appendChild(row);
  scrollToBottom();
  return row;
}

function showTypingIndicator() {
  return appendMessage(
    'bot',
    '<div class="typing-dots" aria-label="DepreBot is typing"><span></span><span></span><span></span></div>',
  );
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderQuickReplies() {
  quickReplies.innerHTML = '';
  if (state.completed) {
    const retake = document.createElement('button');
    retake.type = 'button';
    retake.className = 'quick-btn';
    retake.textContent = 'Retake Screening';
    retake.addEventListener('click', startScreening);
    quickReplies.appendChild(retake);
    return;
  }

  RESPONSE_OPTIONS.forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quick-btn';
    btn.textContent = opt.shortLabel;
    btn.disabled = state.busy;
    btn.addEventListener('click', () => handleScaleAnswer(opt.value, opt.label));
    quickReplies.appendChild(btn);
  });
}

async function askCurrentQuestion() {
  const q = SCREENING_QUESTIONS[state.currentIndex];
  if (!q) return;

  state.busy = true;
  renderQuickReplies();
  updateProgress();

  const typingRow = showTypingIndicator();
  await delay(460);
  typingRow.remove();

  appendMessage(
    'bot',
    `<span class="question-tag">Question ${q.number} of ${SCREENING_QUESTIONS.length}</span><br>${escapeHtml(q.prompt)}`,
  );

  state.busy = false;
  renderQuickReplies();
  updateProgress();
}

async function startScreening() {
  state.currentIndex = 0;
  state.answers = [];
  state.completed = false;
  state.busy = true;
  chatMessages.innerHTML = '';
  renderQuickReplies();
  updateProgress();

  const typingRow = showTypingIndicator();
  await delay(400);
  typingRow.remove();

  const infoLine = state.demographics.participantCode
    ? ` (Participant Code: <strong>${escapeHtml(state.demographics.participantCode)}</strong> · Date: <strong>${escapeHtml(state.demographics.date)}</strong> · Age: <strong>${escapeHtml(state.demographics.age)}</strong> · Sex: <strong>${escapeHtml(state.demographics.sex)}</strong>)`
    : '';

  appendMessage(
    'bot',
    `Hello, I am <strong>DepreBot</strong>${infoLine}. Let us begin <strong>Section B</strong>: I will ask you <strong>9 brief questions</strong> about how you have been feeling over the past <strong>2 weeks</strong> to calculate a depression screening scale (PHQ-9).`,
  );

  await askCurrentQuestion();
}

async function handleScaleAnswer(value, displayLabel) {
  if (state.busy || state.completed) return;

  const currentQuestion = SCREENING_QUESTIONS[state.currentIndex];
  state.busy = true;
  renderQuickReplies();

  appendMessage('user', escapeHtml(displayLabel));
  state.answers.push(value);
  updateProgress();

  const typingRow = showTypingIndicator();
  await delay(420);
  typingRow.remove();

  const empathyText = currentQuestion.empathy[value];
  appendMessage('bot', escapeHtml(empathyText));

  state.currentIndex += 1;

  if (state.currentIndex < SCREENING_QUESTIONS.length) {
    await askCurrentQuestion();
  } else {
    await showResults();
  }
}

function buildReportText(result) {
  const lines = [
    'DepreBot — Depression Screening Summary (PHQ-9 Based)',
    ...(state.demographics.participantCode
      ? [
          `Participant Code: ${state.demographics.participantCode}`,
          `Assessment Date: ${state.demographics.date}`,
          `Age: ${state.demographics.age}`,
          `Sex: ${state.demographics.sex}`,
          `Marital Status: ${state.demographics.maritalStatus}`,
          `Educational Qualification: ${state.demographics.education}`,
          `Occupation: ${state.demographics.occupation}`,
          `Residence: ${state.demographics.residence}`,
          `Prior Depression Diagnosis: ${state.demographics.priorDiagnosis}`,
          ...(state.demographics.diagnosisDuration
            ? [`Diagnosis Duration: ${state.demographics.diagnosisDuration}`]
            : []),
          `Currently Receiving Treatment: ${state.demographics.currentTreatment}`,
          ...(state.demographics.treatmentTypes
            ? [`Treatment Type(s): ${state.demographics.treatmentTypes}`]
            : []),
        ]
      : []),
    `Generated: ${new Date().toLocaleString()}`,
    `Total Score: ${result.totalScore} / ${result.maxScore}`,
    `Severity Scale: ${result.band.label}`,
    '',
    'Domain Breakdown:',
    `- ${result.domains.mood.label}: ${result.domains.mood.score} / ${result.domains.mood.max}`,
    `- ${result.domains.energy.label}: ${result.domains.energy.score} / ${result.domains.energy.max}`,
    `- ${result.domains.cognition.label}: ${result.domains.cognition.score} / ${result.domains.cognition.max}`,
    `- ${result.domains.safety.label}: ${result.domains.safety.score} / ${result.domains.safety.max}`,
    '',
    'Individual Responses:',
    ...SCREENING_QUESTIONS.map((q, idx) => {
      const val = result.answers[idx];
      const opt = RESPONSE_OPTIONS.find((o) => o.value === val);
      return `${q.number}. ${q.prompt} -> ${opt ? opt.label : val} (${val})`;
    }),
    '',
    'Note: DepreBot is an informational screening tool, not a clinical diagnosis.',
  ];
  return lines.join('\n');
}

function downloadSummary(result) {
  const text = buildReportText(result);
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `deprebot-screening-${new Date().toISOString().slice(0, 10)}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

async function showResults() {
  state.completed = true;
  state.busy = true;
  updateProgress();

  const typingRow = showTypingIndicator();
  await delay(550);
  typingRow.remove();

  const result = evaluateScreening(state.answers);
  const pointerPercent = Math.min(98, Math.max(2, (result.totalScore / result.maxScore) * 100));

  const card = document.createElement('div');
  card.className = 'result-card';
  card.innerHTML = `
    <div class="result-header">
      <div class="result-score-pill">Scale Score: ${result.totalScore} / ${result.maxScore}</div>
      <span class="result-band-badge" style="background: ${result.band.color};">${escapeHtml(result.band.label)}</span>
    </div>

    ${
      state.demographics.participantCode
        ? `<p style="margin: 0 0 10px; font-size: 0.84rem; font-weight: 600; color: #0d545e;">
            Section A — Participant Code: ${escapeHtml(state.demographics.participantCode)} &nbsp;|&nbsp; Date: ${escapeHtml(state.demographics.date)} &nbsp;|&nbsp; Age: ${escapeHtml(state.demographics.age)} &nbsp;|&nbsp; Sex: ${escapeHtml(state.demographics.sex)}<br>
            Marital Status: ${escapeHtml(state.demographics.maritalStatus)} &nbsp;|&nbsp; Education: ${escapeHtml(state.demographics.education)} &nbsp;|&nbsp; Occupation: ${escapeHtml(state.demographics.occupation)} &nbsp;|&nbsp; Residence: ${escapeHtml(state.demographics.residence)}<br>
            Prior Diagnosis: ${escapeHtml(state.demographics.priorDiagnosis)}${state.demographics.diagnosisDuration ? ` (${escapeHtml(state.demographics.diagnosisDuration)})` : ''} &nbsp;|&nbsp; Current Treatment: ${escapeHtml(state.demographics.currentTreatment)}${state.demographics.treatmentTypes ? ` (${escapeHtml(state.demographics.treatmentTypes)})` : ''}
          </p>`
        : ''
    }

    <p style="margin: 0; font-size: 0.94rem; line-height: 1.5; color: #1e293b;">
      ${escapeHtml(result.band.summary)}
    </p>

    <div class="scale-meter" aria-label="Depression severity scale meter">
      <div class="scale-segments">
        <div class="seg-minimal" title="Minimal (0-4)"></div>
        <div class="seg-mild" title="Mild (5-9)"></div>
        <div class="seg-moderate" title="Moderate (10-14)"></div>
        <div class="seg-mod-severe" title="Moderately Severe (15-19)"></div>
        <div class="seg-severe" title="Severe (20-27)"></div>
      </div>
      <div class="scale-pointer-track">
        <div class="scale-pointer" style="left: ${pointerPercent}%;"></div>
      </div>
      <div class="scale-labels">
        <span>0 Minimal</span>
        <span>5 Mild</span>
        <span>10 Moderate</span>
        <span>15 Mod. Severe</span>
        <span>20–27 Severe</span>
      </div>
    </div>

    <div class="domain-grid">
      <div class="domain-item">
        <div class="domain-name">${escapeHtml(result.domains.mood.label)}</div>
        <div class="domain-val">${result.domains.mood.score} / ${result.domains.mood.max}</div>
      </div>
      <div class="domain-item">
        <div class="domain-name">${escapeHtml(result.domains.energy.label)}</div>
        <div class="domain-val">${result.domains.energy.score} / ${result.domains.energy.max}</div>
      </div>
      <div class="domain-item">
        <div class="domain-name">${escapeHtml(result.domains.cognition.label)}</div>
        <div class="domain-val">${result.domains.cognition.score} / ${result.domains.cognition.max}</div>
      </div>
    </div>

    <strong style="font-size: 0.9rem; color: #0d545e;">Suggested Next Steps</strong>
    <ul class="guidance-list">
      ${result.band.guidance.map((tip) => `<li>${escapeHtml(tip)}</li>`).join('')}
    </ul>

    ${
      result.safetyFlag || result.totalScore >= 15
        ? `<div class="safety-box">
            <strong>Immediate Support Available:</strong> Because your check-in indicated elevated distress or thoughts of self-harm, please connect with someone right away:<br>
            • <strong>US &amp; Canada:</strong> Call or text <strong>988</strong> (Suicide &amp; Crisis Lifeline, 24/7)<br>
            • <strong>India:</strong> Call <strong>14416</strong> (Tele-MANAS) or <strong>1800-599-0019</strong> (Kiran)<br>
            • <strong>International:</strong> Visit <a href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer">findahelpline.com</a>
          </div>`
        : `<div class="support-box">
            <strong>Helpful Reminder:</strong> This score is a screening snapshot, not a diagnosis. If you ever need someone to talk to, call <strong>988</strong> (US/Canada), <strong>14416</strong> (India), or visit <a href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer">findahelpline.com</a>.
          </div>`
    }

    <div class="result-actions">
      <button type="button" class="secondary-btn" id="download-report-btn">Download Summary (.txt)</button>
      <button type="button" class="secondary-btn" id="retake-inline-btn">Retake Screening</button>
    </div>
  `;

  chatMessages.appendChild(card);
  card.querySelector('#download-report-btn').addEventListener('click', () => downloadSummary(result));
  card.querySelector('#retake-inline-btn').addEventListener('click', startScreening);

  state.busy = false;
  renderQuickReplies();
  updateProgress();
  scrollToBottom();
}

async function handleBack() {
  if (state.busy || state.answers.length === 0) return;
  if (state.completed) {
    state.completed = false;
  }
  state.answers.pop();
  state.currentIndex = state.answers.length;

  appendMessage('bot', `Let us revisit Question ${state.currentIndex + 1}.`);
  await askCurrentQuestion();
}

async function handleFreeTextSubmit(event) {
  event.preventDefault();
  const text = userInput.value.trim();
  if (!text || state.busy) return;
  userInput.value = '';

  if (state.completed) {
    appendMessage('user', escapeHtml(text));
    const lower = text.toLowerCase();
    if (/\b(restart|retake|again|reset|new)\b/.test(lower)) {
      await startScreening();
      return;
    }
    const typingRow = showTypingIndicator();
    await delay(350);
    typingRow.remove();
    appendMessage(
      'bot',
      'Your screening scale is complete. You can download your summary above, type <strong>"retake"</strong> to start a fresh check-in, or speak with a trusted professional about your results.',
    );
    return;
  }

  const parsed = parseScaleInput(text);
  if (parsed !== null) {
    const matched = RESPONSE_OPTIONS.find((opt) => opt.value === parsed);
    await handleScaleAnswer(parsed, `${text} (${matched.label})`);
    return;
  }

  appendMessage('user', escapeHtml(text));
  const typingRow = showTypingIndicator();
  await delay(350);
  typingRow.remove();

  appendMessage(
    'bot',
    'Thank you for sharing that. To score this step accurately on the screening scale, please tap one of the four frequency buttons below (or type <strong>0</strong> for Not at all, <strong>1</strong> for Several days, <strong>2</strong> for More than half the days, or <strong>3</strong> for Nearly every day).',
  );
}

sexOtherInput.addEventListener('focus', () => {
  sexOtherRadio.checked = true;
});

sexOtherRadio.addEventListener('change', () => {
  if (sexOtherRadio.checked) {
    sexOtherInput.focus();
  }
});

occupationOtherInput.addEventListener('focus', () => {
  occupationOtherRadio.checked = true;
});

occupationOtherRadio.addEventListener('change', () => {
  if (occupationOtherRadio.checked) {
    occupationOtherInput.focus();
  }
});

sectionAForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const participantCode = participantCodeInput.value.trim();
  const date = participantDateInput.value.trim();
  const ageRaw = participantAgeInput.value.trim();
  const ageNum = Number(ageRaw);
  const selectedSexRadio = sectionAForm.querySelector('input[name="participant-sex"]:checked');
  const selectedMaritalRadio = sectionAForm.querySelector('input[name="participant-marital"]:checked');
  const selectedEducationRadio = sectionAForm.querySelector('input[name="participant-education"]:checked');
  const selectedOccupationRadio = sectionAForm.querySelector('input[name="participant-occupation"]:checked');
  const selectedResidenceRadio = sectionAForm.querySelector('input[name="participant-residence"]:checked');

  if (!participantCode) {
    sectionAError.textContent = 'Please enter a Participant Code / Name to continue.';
    sectionAError.classList.remove('hidden');
    participantCodeInput.focus();
    return;
  }
  if (!date) {
    sectionAError.textContent = 'Please select a Date to continue.';
    sectionAError.classList.remove('hidden');
    participantDateInput.focus();
    return;
  }
  if (!ageRaw || !Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
    sectionAError.textContent = 'Please enter a valid Age (1–120) to continue.';
    sectionAError.classList.remove('hidden');
    participantAgeInput.focus();
    return;
  }
  if (!selectedSexRadio) {
    sectionAError.textContent = 'Please select an option for Sex to continue.';
    sectionAError.classList.remove('hidden');
    return;
  }

  let sexValue = selectedSexRadio.value;
  if (sexValue === 'Other') {
    const customSex = sexOtherInput.value.trim();
    if (!customSex) {
      sectionAError.textContent = 'Please enter your self-described response for Sex.';
      sectionAError.classList.remove('hidden');
      sexOtherInput.focus();
      return;
    }
    sexValue = `Other (${customSex})`;
  }

  if (!selectedMaritalRadio) {
    sectionAError.textContent = 'Please select your Marital Status to continue.';
    sectionAError.classList.remove('hidden');
    return;
  }
  if (!selectedEducationRadio) {
    sectionAError.textContent = 'Please select your Educational Qualification to continue.';
    sectionAError.classList.remove('hidden');
    return;
  }
  if (!selectedOccupationRadio) {
    sectionAError.textContent = 'Please select your Occupation to continue.';
    sectionAError.classList.remove('hidden');
    return;
  }

  let occupationValue = selectedOccupationRadio.value;
  if (occupationValue === 'Other') {
    const customOccupation = occupationOtherInput.value.trim();
    if (!customOccupation) {
      sectionAError.textContent = 'Please specify your Occupation under Other.';
      sectionAError.classList.remove('hidden');
      occupationOtherInput.focus();
      return;
    }
    occupationValue = `Other (${customOccupation})`;
  }

  if (!selectedResidenceRadio) {
    sectionAError.textContent = 'Please select your Residence to continue.';
    sectionAError.classList.remove('hidden');
    return;
  }

  sectionAError.classList.add('hidden');
  state.demographics = {
    ...state.demographics,
    participantCode,
    date,
    age: String(ageNum),
    sex: sexValue,
    maritalStatus: selectedMaritalRadio.value,
    education: selectedEducationRadio.value,
    occupation: occupationValue,
    residence: selectedResidenceRadio.value,
  };
  showClinicalScreen();
});

function scrollToNextQuestion(currentField, targetOverride = null) {
  const target = targetOverride || currentField?.nextElementSibling;
  if (!target) return;
  setTimeout(() => {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 120);
}

sectionAForm.querySelectorAll('input[type="radio"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    if (!radio.checked || radio.value === 'Other') return;
    const field = radio.closest('.form-field');
    scrollToNextQuestion(field);
  });
});

clinicalForm.querySelectorAll('input[name="clinical-diagnosis"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    if (!radio.checked) return;
    const currentField = radio.closest('.form-field');
    if (radio.value !== 'Yes') {
      clinicalForm.querySelectorAll('input[name="clinical-duration"]').forEach((r) => {
        r.checked = false;
      });
      const q3Field = clinicalForm.querySelector('input[name="clinical-treatment"]')?.closest('.form-field');
      scrollToNextQuestion(currentField, q3Field);
    } else {
      scrollToNextQuestion(currentField);
    }
  });
});

clinicalForm.querySelectorAll('input[name="clinical-duration"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    if (!radio.checked) return;
    scrollToNextQuestion(radio.closest('.form-field'));
  });
});

clinicalForm.querySelectorAll('input[name="clinical-treatment"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    if (!radio.checked) return;
    const currentField = radio.closest('.form-field');
    if (radio.value !== 'Yes') {
      clinicalForm.querySelectorAll('input[name="clinical-treatment-type"]').forEach((c) => {
        c.checked = false;
      });
      treatmentOtherInput.value = '';
      scrollToNextQuestion(currentField, clinicalForm.querySelector('.section-a-actions'));
    } else {
      scrollToNextQuestion(currentField);
    }
  });
});

treatmentOtherInput.addEventListener('focus', () => {
  treatmentOtherCheckbox.checked = true;
});

treatmentOtherCheckbox.addEventListener('change', () => {
  if (treatmentOtherCheckbox.checked) {
    treatmentOtherInput.focus();
  }
});

clinicalForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const selectedDiagnosis = clinicalForm.querySelector('input[name="clinical-diagnosis"]:checked');
  if (!selectedDiagnosis) {
    clinicalError.textContent = 'Please answer Question 1 to continue.';
    clinicalError.classList.remove('hidden');
    return;
  }

  let diagnosisDuration = '';
  if (selectedDiagnosis.value === 'Yes') {
    const selectedDuration = clinicalForm.querySelector('input[name="clinical-duration"]:checked');
    if (!selectedDuration) {
      clinicalError.textContent = 'Please select how long ago you were first diagnosed (Question 2).';
      clinicalError.classList.remove('hidden');
      return;
    }
    diagnosisDuration = selectedDuration.value;
  }

  const selectedTreatment = clinicalForm.querySelector('input[name="clinical-treatment"]:checked');
  if (!selectedTreatment) {
    clinicalError.textContent = 'Please answer Question 3 to continue.';
    clinicalError.classList.remove('hidden');
    return;
  }

  let treatmentTypes = '';
  if (selectedTreatment.value === 'Yes') {
    const checkedTypes = Array.from(
      clinicalForm.querySelectorAll('input[name="clinical-treatment-type"]:checked'),
    );
    if (checkedTypes.length === 0) {
      clinicalError.textContent = 'Please select at least one treatment type (Question 4).';
      clinicalError.classList.remove('hidden');
      return;
    }

    const labels = [];
    for (const box of checkedTypes) {
      if (box.value === 'Other') {
        const customTreatment = treatmentOtherInput.value.trim();
        if (!customTreatment) {
          clinicalError.textContent = 'Please specify your treatment under Other.';
          clinicalError.classList.remove('hidden');
          treatmentOtherInput.focus();
          return;
        }
        labels.push(`Other (${customTreatment})`);
      } else {
        labels.push(box.value);
      }
    }
    treatmentTypes = labels.join(', ');
  }

  clinicalError.classList.add('hidden');
  state.demographics.priorDiagnosis = selectedDiagnosis.value;
  state.demographics.diagnosisDuration = diagnosisDuration;
  state.demographics.currentTreatment = selectedTreatment.value;
  state.demographics.treatmentTypes = treatmentTypes;
  showSectionBIntro();
});

sectionBForm.querySelectorAll('input[type="radio"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    if (!radio.checked) return;
    scrollToNextQuestion(radio.closest('.form-field'));
  });
});

sectionBForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const q1 = sectionBForm.querySelector('input[name="section-b-q1"]:checked');
  const q2 = sectionBForm.querySelector('input[name="section-b-q2"]:checked');
  const q3 = sectionBForm.querySelector('input[name="section-b-q3"]:checked');

  if (!q1) {
    sectionBError.textContent = 'Please answer Question 1 to continue.';
    sectionBError.classList.remove('hidden');
    return;
  }
  if (!q2) {
    sectionBError.textContent = 'Please answer Question 2 to continue.';
    sectionBError.classList.remove('hidden');
    return;
  }
  if (!q3) {
    sectionBError.textContent = 'Please answer Question 3 to continue.';
    sectionBError.classList.remove('hidden');
    return;
  }

  sectionBError.classList.add('hidden');
  state.sectionB.q1 = q1.value;
  state.sectionB.q2 = q2.value;
  state.sectionB.q3 = q3.value;
  openChatbot();
});

introContinueBtn.addEventListener('click', showWelcomeCard);
welcomeStartBtn.addEventListener('click', showSectionA);
sectionABackBtn.addEventListener('click', backToWelcome);
clinicalBackBtn.addEventListener('click', backToSectionA);
sectionBBackBtn.addEventListener('click', backToClinicalFromSectionB);
sectionBIntroNextBtn.addEventListener('click', showSectionBQuestions);
sectionBQuestionsBackBtn.addEventListener('click', backToSectionBIntro);
editInfoBtn.addEventListener('click', showSectionA);
backBtn.addEventListener('click', handleBack);
restartBtn.addEventListener('click', startScreening);
chatForm.addEventListener('submit', handleFreeTextSubmit);

autoIntroTimer = setTimeout(showWelcomeCard, 5500);
