const introScreen = document.getElementById('intro-screen');
const introContinueBtn = document.getElementById('intro-continue-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const welcomeStartBtn = document.getElementById('welcome-start-btn');

const sectionAScreen = document.getElementById('section-a-screen');
const sectionAForm = document.getElementById('section-a-form');
const sectionABackBtn = document.getElementById('section-a-back-btn');
const sectionAError = document.getElementById('section-a-error');
const participantCodeInput = document.getElementById('participant-code-input');
const participantDateInput = document.getElementById('participant-date-input');
const participantAgeInput = document.getElementById('participant-age-input');
const sexOtherRadio = document.getElementById('sex-other-radio');
const sexOtherInput = document.getElementById('sex-other-input');
const occupationOtherRadio = document.getElementById('occupation-other-radio');
const occupationOtherInput = document.getElementById('occupation-other-input');

const clinicalScreen = document.getElementById('clinical-screen');
const clinicalForm = document.getElementById('clinical-form');
const clinicalBackBtn = document.getElementById('clinical-back-btn');
const clinicalError = document.getElementById('clinical-error');
const treatmentOtherCheckbox = document.getElementById('treatment-other-checkbox');
const treatmentOtherInput = document.getElementById('treatment-other-input');

const sectionBIntroScreen = document.getElementById('section-b-intro-screen');
const sectionBIntroNextBtn = document.getElementById('section-b-intro-next-btn');
const sectionBBackBtn = document.getElementById('section-b-back-btn');

const sectionBQuestionsScreen = document.getElementById('section-b-questions-screen');
const sectionBQuestionsBackBtn = document.getElementById('section-b-questions-back-btn');
const sectionBForm = document.getElementById('section-b-form');
const sectionBError = document.getElementById('section-b-error');

const resultsScreen = document.getElementById('results-screen');
const resultsContent = document.getElementById('results-content');
const resultsBackBtn = document.getElementById('results-back-btn');
const resultsRestartBtn = document.getElementById('results-restart-btn');

const SECTION_B_QUESTIONS = [
  {
    key: 'q1',
    name: 'section-b-q1',
    label: '1. Have you been feeling sad or unhappy during the past two weeks?',
    options: {
      '0': 'Not at all',
      '1': 'Occasionally felt sad',
      '2': 'Felt sad on many days',
      '3': 'Felt sad nearly every day',
    },
  },
  {
    key: 'q2',
    name: 'section-b-q2',
    label: '2. Have you felt hopeless about your future?',
    options: {
      '0': 'Felt hopeful about the future',
      '1': 'Occasionally felt hopeless',
      '2': 'Frequently felt hopeless',
      '3': 'Felt completely hopeless almost every day',
    },
  },
  {
    key: 'q3',
    name: 'section-b-q3',
    label: '3. Have you felt that you have failed more than other people or experienced repeated failures in your life?',
    options: {
      '0': 'Never felt like a failure',
      '1': 'Occasionally felt unsuccessful',
      '2': 'Frequently felt like a failure',
      '3': 'Almost always felt like a failure',
    },
  },
  {
    key: 'q4',
    name: 'section-b-q4',
    label: '4. Have you experienced less enjoyment or pleasure in activities that you previously enjoyed?',
    options: {
      '0': 'Enjoyed activities as usual',
      '1': 'Slightly reduced enjoyment',
      '2': 'Considerably reduced enjoyment',
      '3': 'Completely lost interest or pleasure',
    },
  },
  {
    key: 'q5',
    name: 'section-b-q5',
    label: '5. Have you felt guilty about things you have done or failed to do?',
    options: {
      '0': 'Not at all',
      '1': 'Occasionally felt guilty',
      '2': 'Frequently felt guilty',
      '3': 'Felt guilty almost every day',
    },
  },
  {
    key: 'q6',
    name: 'section-b-q6',
    label: '6. Have you felt that you deserve to be punished for your mistakes or actions?',
    options: {
      '0': 'Never had such feelings',
      '1': 'Occasionally felt deserving of punishment',
      '2': 'Frequently felt deserving of punishment',
      '3': 'Almost constantly felt deserving of punishment',
    },
  },
  {
    key: 'q7',
    name: 'section-b-q7',
    label: '7. Have you felt dissatisfied with yourself or disliked yourself?',
    options: {
      '0': 'Felt satisfied with myself',
      '1': 'Occasionally felt dissatisfied',
      '2': 'Frequently disliked myself',
      '3': 'Strongly disliked myself almost every day',
    },
  },
  {
    key: 'q8',
    name: 'section-b-q8',
    label: '8. Have you blamed yourself or criticized yourself excessively for your mistakes?',
    options: {
      '0': 'Never blamed myself excessively',
      '1': 'Occasionally blamed myself',
      '2': 'Frequently criticized myself',
      '3': 'Constantly blamed and criticized myself',
    },
  },
  {
    key: 'q9',
    name: 'section-b-q9',
    label: '9. Have you had thoughts that you would be better off dead or thoughts of harming yourself?',
    options: {
      '0': 'I have had no such thoughts.',
      '1': 'I have occasionally had such thoughts.',
      '2': 'I have repeatedly experienced such thoughts.',
      '3': 'I experience such thoughts very frequently.',
    },
  },
  {
    key: 'q10',
    name: 'section-b-q10',
    label: '10. Have you experienced frequent crying or felt like crying?',
    options: {
      '0': 'I have not felt like crying.',
      '1': 'I have occasionally felt like crying.',
      '2': 'I have cried on several occasions.',
      '3': 'I cry very frequently or find it difficult to control my crying.',
    },
  },
];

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
  sectionB: {},
};

let autoIntroTimer = null;

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function transitionScreens(fromScreen, toScreen, onShown = null) {
  fromScreen.classList.add('fade-out');
  setTimeout(() => {
    fromScreen.classList.add('hidden');
    fromScreen.classList.remove('fade-out');
    toScreen.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (onShown) onShown();
  }, 380);
}

function scrollToNextQuestion(currentField, targetOverride = null) {
  const target = targetOverride || currentField?.nextElementSibling;
  if (!target) return;
  setTimeout(() => {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 120);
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

  transitionScreens(welcomeScreen, sectionAScreen, () => {
    participantCodeInput.focus();
  });
}

function backToWelcome() {
  transitionScreens(sectionAScreen, welcomeScreen);
}

function showClinicalScreen() {
  clinicalError.classList.add('hidden');
  clinicalError.textContent = '';
  transitionScreens(sectionAScreen, clinicalScreen);
}

function backToSectionA() {
  transitionScreens(clinicalScreen, sectionAScreen);
}

function showSectionBIntro() {
  transitionScreens(clinicalScreen, sectionBIntroScreen);
}

function backToClinicalFromSectionB() {
  transitionScreens(sectionBIntroScreen, clinicalScreen);
}

function showSectionBQuestions() {
  sectionBError.classList.add('hidden');
  sectionBError.textContent = '';
  transitionScreens(sectionBIntroScreen, sectionBQuestionsScreen);
}

function backToSectionBIntro() {
  transitionScreens(sectionBQuestionsScreen, sectionBIntroScreen);
}

function buildReportText(totalScore, maxScore) {
  const lines = [
    'DepreBot — Section B Screening Summary',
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
    '',
    `Section B Total Score: ${totalScore} / ${maxScore}`,
    '',
    'Section B Responses:',
    ...SECTION_B_QUESTIONS.map((q) => {
      const val = state.sectionB[q.key];
      return `${q.label} -> ${val} (${q.options[val] || ''})`;
    }),
    '',
    `Generated: ${new Date().toLocaleString()}`,
    'Note: DepreBot is an informational screening tool, not a clinical diagnosis.',
  ];
  return lines.join('\n');
}

function downloadSummary(totalScore, maxScore) {
  const text = buildReportText(totalScore, maxScore);
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `deprebot-section-b-${new Date().toISOString().slice(0, 10)}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function showResults() {
  const maxScore = SECTION_B_QUESTIONS.length * 3;
  const totalScore = SECTION_B_QUESTIONS.reduce((sum, q) => sum + Number(state.sectionB[q.key] || 0), 0);
  const safetyFlag = Number(state.sectionB.q9 || 0) > 0;

  resultsContent.innerHTML = `
    <div class="result-header">
      <div class="result-score-pill">Section B Score: ${totalScore} / ${maxScore}</div>
    </div>

    <div class="intro-instructions" style="margin-bottom: 16px;">
      <span class="instructions-label">Participant Summary</span>
      <p class="instructions-copy" style="font-size: 0.88rem;">
        <strong>Participant Code:</strong> ${escapeHtml(state.demographics.participantCode)} &nbsp;|&nbsp;
        <strong>Date:</strong> ${escapeHtml(state.demographics.date)} &nbsp;|&nbsp;
        <strong>Age:</strong> ${escapeHtml(state.demographics.age)} &nbsp;|&nbsp;
        <strong>Sex:</strong> ${escapeHtml(state.demographics.sex)}<br>
        <strong>Marital Status:</strong> ${escapeHtml(state.demographics.maritalStatus)} &nbsp;|&nbsp;
        <strong>Education:</strong> ${escapeHtml(state.demographics.education)} &nbsp;|&nbsp;
        <strong>Occupation:</strong> ${escapeHtml(state.demographics.occupation)} &nbsp;|&nbsp;
        <strong>Residence:</strong> ${escapeHtml(state.demographics.residence)}<br>
        <strong>Prior Diagnosis:</strong> ${escapeHtml(state.demographics.priorDiagnosis)}${state.demographics.diagnosisDuration ? ` (${escapeHtml(state.demographics.diagnosisDuration)})` : ''} &nbsp;|&nbsp;
        <strong>Current Treatment:</strong> ${escapeHtml(state.demographics.currentTreatment)}${state.demographics.treatmentTypes ? ` (${escapeHtml(state.demographics.treatmentTypes)})` : ''}
      </p>
    </div>

    <div class="domain-grid" style="grid-template-columns: 1fr;">
      ${SECTION_B_QUESTIONS.map((q) => {
        const val = state.sectionB[q.key];
        return `
          <div class="domain-item">
            <div class="domain-name">${escapeHtml(q.label)}</div>
            <div class="domain-val">${escapeHtml(val)} - ${escapeHtml(q.options[val] || '')}</div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="result-actions">
      <button type="button" class="secondary-btn" id="download-report-btn">Download Summary (.txt)</button>
    </div>

    ${
      safetyFlag
        ? `<div class="safety-box">
            <strong>Immediate Support Available:</strong> Because your check-in indicated thoughts of self-harm, please connect with someone right away:<br>
            • <strong>India:</strong> Call <strong>14416</strong> (Tele-MANAS) or <strong>1800-599-0019</strong> (Kiran)<br>
            • <strong>US &amp; Canada:</strong> Call or text <strong>988</strong> (Suicide &amp; Crisis Lifeline, 24/7)<br>
            • <strong>International:</strong> Visit <a href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer">findahelpline.com</a>
          </div>`
        : `<div class="support-box">
            <strong>Helpful Reminder:</strong> This score is a screening snapshot, not a medical diagnosis. If you ever need someone to talk to, call <strong>14416</strong> (Tele-MANAS, India), <strong>988</strong> (US/Canada), or visit <a href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer">findahelpline.com</a>.
          </div>`
    }
  `;

  resultsContent
    .querySelector('#download-report-btn')
    .addEventListener('click', () => downloadSummary(totalScore, maxScore));

  transitionScreens(sectionBQuestionsScreen, resultsScreen);
}

function restartAssessment() {
  state.demographics = {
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
  };
  state.sectionB = {};
  sectionAForm.reset();
  clinicalForm.reset();
  sectionBForm.reset();
  participantDateInput.value = getTodayDateString();
  transitionScreens(resultsScreen, welcomeScreen);
}

/* ---------- Auto-Scroll & Conditional Inputs ---------- */
sexOtherInput.addEventListener('focus', () => {
  sexOtherRadio.checked = true;
});

sexOtherRadio.addEventListener('change', () => {
  if (sexOtherRadio.checked) sexOtherInput.focus();
});

occupationOtherInput.addEventListener('focus', () => {
  occupationOtherRadio.checked = true;
});

occupationOtherRadio.addEventListener('change', () => {
  if (occupationOtherRadio.checked) occupationOtherInput.focus();
});

sectionAForm.querySelectorAll('input[type="radio"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    if (!radio.checked || radio.value === 'Other') return;
    scrollToNextQuestion(radio.closest('.form-field'));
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
  if (treatmentOtherCheckbox.checked) treatmentOtherInput.focus();
});

sectionBForm.querySelectorAll('input[type="radio"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    if (!radio.checked) return;
    scrollToNextQuestion(radio.closest('.form-field'));
  });
});

/* ---------- Form Submissions ---------- */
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

sectionBForm.addEventListener('submit', (event) => {
  event.preventDefault();
  for (const q of SECTION_B_QUESTIONS) {
    const selected = sectionBForm.querySelector(`input[name="${q.name}"]:checked`);
    if (!selected) {
      sectionBError.textContent = `Please answer Question ${q.label.split('.')[0].trim()} to continue.`;
      sectionBError.classList.remove('hidden');
      return;
    }
    state.sectionB[q.key] = selected.value;
  }

  sectionBError.classList.add('hidden');
  showResults();
});

/* ---------- Navigation Buttons ---------- */
introContinueBtn.addEventListener('click', showWelcomeCard);
welcomeStartBtn.addEventListener('click', showSectionA);
sectionABackBtn.addEventListener('click', backToWelcome);
clinicalBackBtn.addEventListener('click', backToSectionA);
sectionBBackBtn.addEventListener('click', backToClinicalFromSectionB);
sectionBIntroNextBtn.addEventListener('click', showSectionBQuestions);
sectionBQuestionsBackBtn.addEventListener('click', backToSectionBIntro);
resultsBackBtn.addEventListener('click', () => transitionScreens(resultsScreen, sectionBQuestionsScreen));
resultsRestartBtn.addEventListener('click', restartAssessment);

autoIntroTimer = setTimeout(showWelcomeCard, 5500);
