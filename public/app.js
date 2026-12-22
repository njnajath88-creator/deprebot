import {
  SECTION_B_QUESTIONS,
  SECTION_C_OPTIONS,
  SECTION_C_QUESTIONS,
} from './questions-data.js';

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

const sectionCIntroScreen = document.getElementById('section-c-intro-screen');
const sectionCIntroBackBtn = document.getElementById('section-c-intro-back-btn');
const sectionCIntroNextBtn = document.getElementById('section-c-intro-next-btn');

const wizardScreen = document.getElementById('wizard-screen');
const wizardEyebrow = document.getElementById('wizard-eyebrow');
const wizardTitle = document.getElementById('wizard-title');
const wizardProgressLabel = document.getElementById('wizard-progress-label');
const wizardProgressPercent = document.getElementById('wizard-progress-percent');
const wizardProgressRole = document.getElementById('wizard-progress-role');
const wizardProgressFill = document.getElementById('wizard-progress-fill');
const wizardStage = document.getElementById('wizard-stage');
const wizardError = document.getElementById('wizard-error');
const wizardBackBtn = document.getElementById('wizard-back-btn');
const wizardNextBtn = document.getElementById('wizard-next-btn');

const resultsScreen = document.getElementById('results-screen');
const resultsContent = document.getElementById('results-content');
const resultsRestartBtn = document.getElementById('results-restart-btn');

// Unified ordered list for the one-by-one card wizard:
// Indices 0..20 -> Section B (Q1–Q21), Indices 21..25 -> Section C (Q1–Q5)
const WIZARD_STEPS = [
  ...SECTION_B_QUESTIONS.map((q, idx) => ({
    section: 'B',
    key: q.key,
    name: q.name,
    sectionIndex: idx,
    sectionTotal: SECTION_B_QUESTIONS.length,
    label: q.label,
    options: Object.entries(q.options).map(([value, text]) => ({
      value,
      display: `${value} - ${text}`,
    })),
  })),
  ...SECTION_C_QUESTIONS.map((q, idx) => ({
    section: 'C',
    key: q.key,
    name: q.name,
    sectionIndex: idx,
    sectionTotal: SECTION_C_QUESTIONS.length,
    label: q.label,
    options: Object.entries(SECTION_C_OPTIONS).map(([value, text]) => ({
      value,
      display: `${value} - ${text}`,
    })),
  })),
];

const SECTION_C_START_INDEX = SECTION_B_QUESTIONS.length;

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
  sectionC: {},
  wizardIndex: 0,
  wizardLocked: false,
  lastSavedSignature: null,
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

/* ---------- One-by-One Card Wizard (Section B & C) ---------- */
function getStepAnswer(step) {
  return step.section === 'B' ? state.sectionB[step.key] : state.sectionC[step.key];
}

function setStepAnswer(step, value) {
  if (step.section === 'B') {
    state.sectionB[step.key] = value;
  } else {
    state.sectionC[step.key] = value;
  }
}

function renderWizardStep(direction = 'none') {
  const step = WIZARD_STEPS[state.wizardIndex];
  if (!step) return;

  wizardError.classList.add('hidden');
  wizardError.textContent = '';

  if (step.section === 'B') {
    wizardEyebrow.textContent = 'Section B';
    wizardTitle.textContent = 'Depression Screening Using AI-Based Interactive Tool';
  } else {
    wizardEyebrow.textContent = 'Section C';
    wizardTitle.textContent = 'Usability and Satisfaction Assessment';
  }

  const completedInSection = step.sectionIndex;
  const pct = Math.round((completedInSection / step.sectionTotal) * 100);
  wizardProgressLabel.textContent = `Question ${step.sectionIndex + 1} of ${step.sectionTotal}`;
  wizardProgressPercent.textContent = `${pct}%`;
  wizardProgressRole.setAttribute('aria-valuenow', String(pct));
  wizardProgressFill.style.width = `${pct}%`;

  const savedValue = getStepAnswer(step);
  const isLastStep = state.wizardIndex === WIZARD_STEPS.length - 1;

  if (savedValue != null && savedValue !== '') {
    wizardNextBtn.textContent = isLastStep ? 'Submit Responses' : 'Next →';
    wizardNextBtn.classList.remove('hidden');
  } else {
    wizardNextBtn.classList.add('hidden');
  }

  wizardStage.classList.remove('slide-out-next', 'slide-out-prev', 'slide-in-next', 'slide-in-prev');

  wizardStage.innerHTML = `
    <fieldset class="form-field sex-fieldset">
      <span class="wizard-q-pill">Section ${step.section} · ${step.sectionIndex + 1} / ${step.sectionTotal}</span>
      <legend class="wizard-question-label">${escapeHtml(step.label)}</legend>
      <div class="tick-options">
        ${step.options
          .map(
            (opt) => `
            <label class="tick-option wizard-option">
              <input
                type="radio"
                name="${escapeHtml(step.name)}"
                value="${escapeHtml(opt.value)}"
                class="tick-input"
                ${savedValue === opt.value ? 'checked' : ''}
              />
              <span class="tick-box" aria-hidden="true"></span>
              <span class="tick-text">${escapeHtml(opt.display)}</span>
            </label>
          `,
          )
          .join('')}
      </div>
    </fieldset>
  `;

  if (direction === 'next') {
    void wizardStage.offsetWidth;
    wizardStage.classList.add('slide-in-next');
  } else if (direction === 'prev') {
    void wizardStage.offsetWidth;
    wizardStage.classList.add('slide-in-prev');
  }

  wizardStage.querySelectorAll('input[type="radio"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!radio.checked || state.wizardLocked) return;
      state.wizardLocked = true;
      setStepAnswer(step, radio.value);

      const labelEl = radio.closest('.wizard-option');
      if (labelEl) labelEl.classList.add('just-picked');

      // Show 100% fill momentarily on the final question of each section
      const nextPct = Math.round(((step.sectionIndex + 1) / step.sectionTotal) * 100);
      wizardProgressPercent.textContent = `${nextPct}%`;
      wizardProgressFill.style.width = `${nextPct}%`;

      setTimeout(() => {
        advanceWizard();
      }, 320);
    });
  });
}

function advanceWizard() {
  if (state.wizardIndex === SECTION_C_START_INDEX - 1) {
    state.wizardLocked = false;
    transitionScreens(wizardScreen, sectionCIntroScreen);
    return;
  }

  if (state.wizardIndex >= WIZARD_STEPS.length - 1) {
    state.wizardLocked = false;
    showResults();
    return;
  }

  wizardStage.classList.add('slide-out-next');
  setTimeout(() => {
    state.wizardIndex += 1;
    renderWizardStep('next');
    state.wizardLocked = false;
  }, 190);
}

function retreatWizard() {
  if (state.wizardLocked) return;
  if (state.wizardIndex === 0) {
    transitionScreens(wizardScreen, sectionBIntroScreen);
    return;
  }

  if (state.wizardIndex === SECTION_C_START_INDEX) {
    transitionScreens(wizardScreen, sectionCIntroScreen);
    return;
  }

  state.wizardLocked = true;
  wizardStage.classList.add('slide-out-prev');
  setTimeout(() => {
    state.wizardIndex -= 1;
    renderWizardStep('prev');
    state.wizardLocked = false;
  }, 190);
}

function startWizard() {
  state.wizardIndex = 0;
  state.wizardLocked = false;
  renderWizardStep('none');
  transitionScreens(sectionBIntroScreen, wizardScreen);
}

function backToSectionBFromSectionCIntro() {
  state.wizardIndex = SECTION_C_START_INDEX - 1;
  state.wizardLocked = false;
  renderWizardStep('prev');
  transitionScreens(sectionCIntroScreen, wizardScreen);
}

function startSectionC() {
  state.wizardIndex = SECTION_C_START_INDEX;
  state.wizardLocked = false;
  renderWizardStep('next');
  transitionScreens(sectionCIntroScreen, wizardScreen);
}

/* ---------- Submission & Completion ---------- */
async function submitToAdminDashboard() {
  const payload = {
    demographics: state.demographics,
    sectionB: state.sectionB,
    sectionC: state.sectionC,
  };
  const signature = JSON.stringify(payload);
  if (state.lastSavedSignature === signature) return;

  try {
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: signature,
    });
    if (res.ok) {
      state.lastSavedSignature = signature;
    }
  } catch (err) {
    console.warn('Background submission skipped:', err.message);
  }
}

function showResults() {
  resultsContent.innerHTML = `
    <div class="complete-hero" role="status" aria-live="polite">
      <div class="complete-check" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>
      <h3 class="complete-title">Responses Recorded</h3>
      <p class="complete-copy">
        Thank you for completing <strong>Section A</strong>, <strong>Section B</strong>, and <strong>Section C</strong>.
        Your responses have been submitted successfully and will be reviewed confidentially by the administrator.
      </p>
    </div>
  `;

  submitToAdminDashboard();
  transitionScreens(wizardScreen, resultsScreen);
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
  state.sectionC = {};
  state.wizardIndex = 0;
  state.wizardLocked = false;
  state.lastSavedSignature = null;
  sectionAForm.reset();
  clinicalForm.reset();
  participantDateInput.value = getTodayDateString();
  transitionScreens(resultsScreen, welcomeScreen);
}

/* ---------- Auto-Scroll & Conditional Inputs (Section A & Clinical) ---------- */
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

/* ---------- Navigation Buttons ---------- */
introContinueBtn.addEventListener('click', showWelcomeCard);
welcomeStartBtn.addEventListener('click', showSectionA);
sectionABackBtn.addEventListener('click', backToWelcome);
clinicalBackBtn.addEventListener('click', backToSectionA);
sectionBBackBtn.addEventListener('click', backToClinicalFromSectionB);
sectionBIntroNextBtn.addEventListener('click', startWizard);
sectionCIntroBackBtn.addEventListener('click', backToSectionBFromSectionCIntro);
sectionCIntroNextBtn.addEventListener('click', startSectionC);
wizardBackBtn.addEventListener('click', retreatWizard);
wizardNextBtn.addEventListener('click', () => {
  if (state.wizardLocked) return;
  const step = WIZARD_STEPS[state.wizardIndex];
  const saved = getStepAnswer(step);
  if (saved == null || saved === '') {
    wizardError.textContent = 'Please select an option to continue.';
    wizardError.classList.remove('hidden');
    return;
  }
  state.wizardLocked = true;
  advanceWizard();
});
resultsRestartBtn.addEventListener('click', restartAssessment);

autoIntroTimer = setTimeout(showWelcomeCard, 5500);

/* ---------- Downloadable App (PWA Install & Offline Support) ---------- */
function initPwa() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch((err) => {
        console.warn('Service worker registration skipped:', err.message);
      });
    });
  }

  const installBtn = document.getElementById('install-app-btn');
  const iosModal = document.getElementById('ios-install-modal');
  const iosCloseBtn = document.getElementById('ios-install-close-btn');
  if (!installBtn) return;

  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (isStandalone) return;

  const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
  let deferredInstallPrompt = null;

  if (isIos) {
    installBtn.classList.remove('hidden');
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installBtn.classList.remove('hidden');
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    installBtn.classList.add('hidden');
    if (iosModal) iosModal.classList.add('hidden');
  });

  installBtn.addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try {
        const choice = await deferredInstallPrompt.userChoice;
        if (choice?.outcome === 'accepted') {
          installBtn.classList.add('hidden');
        }
      } finally {
        deferredInstallPrompt = null;
      }
      return;
    }

    if (isIos && iosModal) {
      iosModal.classList.remove('hidden');
    }
  });

  if (iosCloseBtn && iosModal) {
    iosCloseBtn.addEventListener('click', () => {
      iosModal.classList.add('hidden');
    });
    iosModal.addEventListener('click', (event) => {
      if (event.target === iosModal) {
        iosModal.classList.add('hidden');
      }
    });
  }
}

initPwa();

/* ---------- QR Code Share / Install Modal ---------- */
function initQrModal() {
  const qrBtn = document.getElementById('welcome-qr-btn');
  const qrModal = document.getElementById('qr-modal');
  const qrCloseBtn = document.getElementById('qr-modal-close-btn');
  if (!qrBtn || !qrModal) return;

  qrBtn.addEventListener('click', () => {
    qrModal.classList.remove('hidden');
  });

  if (qrCloseBtn) {
    qrCloseBtn.addEventListener('click', () => {
      qrModal.classList.add('hidden');
    });
  }

  qrModal.addEventListener('click', (event) => {
    if (event.target === qrModal) {
      qrModal.classList.add('hidden');
    }
  });
}

initQrModal();
