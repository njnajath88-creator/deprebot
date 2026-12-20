import {
  SECTION_B_QUESTIONS,
  SECTION_B_SCORE_RANGES,
  SECTION_C_QUESTIONS,
  getSectionBSeverityBand,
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

const sectionBQuestionsScreen = document.getElementById('section-b-questions-screen');
const sectionBQuestionsBackBtn = document.getElementById('section-b-questions-back-btn');
const sectionBForm = document.getElementById('section-b-form');
const sectionBError = document.getElementById('section-b-error');

const sectionBPart2Screen = document.getElementById('section-b-part2-screen');
const sectionBPart2BackBtn = document.getElementById('section-b-part2-back-btn');
const sectionBPart2Form = document.getElementById('section-b-part2-form');
const sectionBPart2Error = document.getElementById('section-b-part2-error');

const sectionBResultScreen = document.getElementById('section-b-result-screen');
const sectionBResultContent = document.getElementById('section-b-result-content');
const sectionBResultBackBtn = document.getElementById('section-b-result-back-btn');
const sectionBResultNextBtn = document.getElementById('section-b-result-next-btn');

const sectionCScreen = document.getElementById('section-c-screen');
const sectionCBackBtn = document.getElementById('section-c-back-btn');
const sectionCForm = document.getElementById('section-c-form');
const sectionCError = document.getElementById('section-c-error');

const resultsScreen = document.getElementById('results-screen');
const resultsContent = document.getElementById('results-content');
const resultsBackBtn = document.getElementById('results-back-btn');
const resultsRestartBtn = document.getElementById('results-restart-btn');

const SECTION_B_PART1 = SECTION_B_QUESTIONS.slice(0, 10);
const SECTION_B_PART2 = SECTION_B_QUESTIONS.slice(10);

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

function showSectionBQuestions() {
  sectionBError.classList.add('hidden');
  sectionBError.textContent = '';
  transitionScreens(sectionBIntroScreen, sectionBQuestionsScreen);
}

function backToSectionBIntro() {
  transitionScreens(sectionBQuestionsScreen, sectionBIntroScreen);
}

function showSectionBPart2() {
  sectionBPart2Error.classList.add('hidden');
  sectionBPart2Error.textContent = '';
  transitionScreens(sectionBQuestionsScreen, sectionBPart2Screen);
}

function backToSectionBPart1() {
  transitionScreens(sectionBPart2Screen, sectionBQuestionsScreen);
}

function getSectionBSummary() {
  const sectionBMax = SECTION_B_QUESTIONS.length * 3;
  const sectionBScore = SECTION_B_QUESTIONS.reduce(
    (sum, q) => sum + Number(state.sectionB[q.key] || 0),
    0,
  );
  const band = getSectionBSeverityBand(sectionBScore);
  return { sectionBScore, sectionBMax, band };
}

function renderScoreTableHtml(band) {
  return `
    <table class="score-table" aria-label="Section B score range table">
      <thead>
        <tr>
          <th>Score Range</th>
          <th>Depression Level</th>
        </tr>
      </thead>
      <tbody>
        ${SECTION_B_SCORE_RANGES.map((r) => {
          const isActive = r.key === band.key;
          return `
            <tr class="${isActive ? 'active' : ''}">
              <td>${escapeHtml(r.rangeLabel)}</td>
              <td>${escapeHtml(r.label)}${isActive ? '<span class="score-range-badge">Your Score</span>' : ''}</td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function showSectionBResult() {
  const { sectionBScore, sectionBMax, band } = getSectionBSummary();

  sectionBResultContent.innerHTML = `
    <div class="result-header">
      <div class="result-score-pill">Section B Score: ${sectionBScore} / ${sectionBMax}</div>
      <span class="result-band-badge" style="background: ${band.color};">${escapeHtml(band.label)}</span>
    </div>

    ${renderScoreTableHtml(band)}
  `;

  transitionScreens(sectionBPart2Screen, sectionBResultScreen);
}

function backToSectionBPart2FromResult() {
  transitionScreens(sectionBResultScreen, sectionBPart2Screen);
}

function showSectionC() {
  sectionCError.classList.add('hidden');
  sectionCError.textContent = '';
  transitionScreens(sectionBResultScreen, sectionCScreen);
}

function backToSectionBResult() {
  transitionScreens(sectionCScreen, sectionBResultScreen);
}

function animateAppScore(targetScore, maxScore) {
  const numberEl = document.getElementById('app-score-counter');
  const fillEl = document.getElementById('app-score-bar-fill');
  if (!numberEl || !fillEl) return;

  const targetPercent = maxScore > 0 ? (targetScore / maxScore) * 100 : 0;
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    numberEl.textContent = String(targetScore);
    fillEl.style.width = `${targetPercent}%`;
    return;
  }

  const durationMs = 1400;
  const startTime = performance.now();

  numberEl.textContent = '0';
  fillEl.style.width = '0%';
  numberEl.classList.remove('app-score-pop');

  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / durationMs, 1);
    const eased = 1 - Math.pow(1 - progress, 3);

    numberEl.textContent = String(Math.round(eased * targetScore));
    fillEl.style.width = `${eased * targetPercent}%`;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      numberEl.textContent = String(targetScore);
      fillEl.style.width = `${targetPercent}%`;
      numberEl.classList.add('app-score-pop');
    }
  }

  requestAnimationFrame(step);
}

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
  const { sectionBScore, sectionBMax, band } = getSectionBSummary();

  const sectionCMax = SECTION_C_QUESTIONS.length * 5;
  const sectionCScore = SECTION_C_QUESTIONS.reduce(
    (sum, q) => sum + Number(state.sectionC[q.key] || 0),
    0,
  );
  const sectionCAvg = (sectionCScore / SECTION_C_QUESTIONS.length).toFixed(1);

  resultsContent.innerHTML = `
    <div class="app-score-hero" aria-live="polite">
      <div class="app-score-label">Your App Score Is</div>
      <div class="app-score-value-row">
        <span id="app-score-counter" class="app-score-number">0</span>
        <span class="app-score-max">/ ${sectionCMax}</span>
      </div>
      <div class="app-score-track" aria-hidden="true">
        <div id="app-score-bar-fill" class="app-score-fill"></div>
      </div>
      <p class="app-score-avg">Average Rating: ${sectionCAvg} / 5</p>
    </div>

    <div class="result-header">
      <div class="result-score-pill">Section B Score: ${sectionBScore} / ${sectionBMax}</div>
      <span class="result-band-badge" style="background: ${band.color};">${escapeHtml(band.label)}</span>
    </div>

    ${renderScoreTableHtml(band)}
  `;

  submitToAdminDashboard();

  transitionScreens(sectionCScreen, resultsScreen, () => {
    animateAppScore(sectionCScore, sectionCMax);
  });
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
  state.lastSavedSignature = null;
  sectionAForm.reset();
  clinicalForm.reset();
  sectionBForm.reset();
  sectionBPart2Form.reset();
  sectionCForm.reset();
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

sectionBPart2Form.querySelectorAll('input[type="radio"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    if (!radio.checked) return;
    scrollToNextQuestion(radio.closest('.form-field'));
  });
});

sectionCForm.querySelectorAll('input[type="radio"]').forEach((radio) => {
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
  for (const q of SECTION_B_PART1) {
    const selected = sectionBForm.querySelector(`input[name="${q.name}"]:checked`);
    if (!selected) {
      sectionBError.textContent = `Please answer Question ${q.label.split('.')[0].trim()} to continue.`;
      sectionBError.classList.remove('hidden');
      return;
    }
    state.sectionB[q.key] = selected.value;
  }

  sectionBError.classList.add('hidden');
  showSectionBPart2();
});

sectionBPart2Form.addEventListener('submit', (event) => {
  event.preventDefault();
  for (const q of SECTION_B_PART2) {
    const selected = sectionBPart2Form.querySelector(`input[name="${q.name}"]:checked`);
    if (!selected) {
      sectionBPart2Error.textContent = `Please answer Question ${q.label.split('.')[0].trim()} to continue.`;
      sectionBPart2Error.classList.remove('hidden');
      return;
    }
    state.sectionB[q.key] = selected.value;
  }

  sectionBPart2Error.classList.add('hidden');
  showSectionBResult();
});

sectionCForm.addEventListener('submit', (event) => {
  event.preventDefault();
  for (const q of SECTION_C_QUESTIONS) {
    const selected = sectionCForm.querySelector(`input[name="${q.name}"]:checked`);
    if (!selected) {
      sectionCError.textContent = `Please answer Question ${q.label.split('.')[0].trim()} to continue.`;
      sectionCError.classList.remove('hidden');
      return;
    }
    state.sectionC[q.key] = selected.value;
  }

  sectionCError.classList.add('hidden');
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
sectionBPart2BackBtn.addEventListener('click', backToSectionBPart1);
sectionBResultBackBtn.addEventListener('click', backToSectionBPart2FromResult);
sectionBResultNextBtn.addEventListener('click', showSectionC);
sectionCBackBtn.addEventListener('click', backToSectionBResult);
resultsBackBtn.addEventListener('click', () => transitionScreens(resultsScreen, sectionCScreen));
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
