import {
  SECTION_B_QUESTIONS,
  SECTION_C_OPTIONS,
  SECTION_C_QUESTIONS,
} from './questions-data.js';

const introScreen = document.getElementById('intro-screen');
const introContinueBtn = document.getElementById('intro-continue-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const welcomeStartBtn = document.getElementById('welcome-start-btn');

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
const wizardHint = document.getElementById('wizard-hint');

const resultsScreen = document.getElementById('results-screen');
const resultsContent = document.getElementById('results-content');
const resultsRestartBtn = document.getElementById('results-restart-btn');

const DEMOGRAPHIC_STEPS = [
  {
    section: 'A',
    pill: 'Section A · 1 / 6',
    eyebrow: 'Participant Information',
    title: 'i. Section A : Demographic Variable',
    type: 'basic-info',
    key: 'participantCode',
    label: 'Basic Participant Details',
  },
  {
    section: 'A',
    pill: 'Section A · 2 / 6',
    eyebrow: 'Participant Information',
    title: 'i. Section A : Demographic Variable',
    type: 'radio',
    key: 'sex',
    name: 'participant-sex',
    label: 'Sex',
    options: [
      { value: 'Male', display: 'Male' },
      { value: 'Female', display: 'Female' },
      { value: 'Prefer not to say', display: 'Prefer not to say' },
    ],
    otherLabel: 'Other / self-describe:',
    otherPlaceholder: 'Please specify...',
    errorEmpty: 'Please select your Sex to continue.',
    errorOther: 'Please enter your self-described response for Sex.',
  },
  {
    section: 'A',
    pill: 'Section A · 3 / 6',
    eyebrow: 'Participant Information',
    title: 'i. Section A : Demographic Variable',
    type: 'radio',
    key: 'maritalStatus',
    name: 'participant-marital',
    label: 'Marital Status',
    options: [
      { value: 'UnMarried', display: 'UnMarried' },
      { value: 'Married', display: 'Married' },
      { value: 'Widowed', display: 'Widowed' },
      { value: 'Divorced/separated', display: 'Divorced/separated' },
    ],
    errorEmpty: 'Please select your Marital Status to continue.',
  },
  {
    section: 'A',
    pill: 'Section A · 4 / 6',
    eyebrow: 'Participant Information',
    title: 'i. Section A : Demographic Variable',
    type: 'radio',
    key: 'education',
    name: 'participant-education',
    label: 'Educational Qualification',
    options: [
      { value: 'No formal education', display: 'No formal education' },
      { value: 'Primary', display: 'Primary' },
      { value: 'Secondary', display: 'Secondary' },
      { value: 'PUC', display: 'PUC' },
      { value: 'Graduate', display: 'Graduate' },
      { value: 'Postgraduate', display: 'Postgraduate' },
    ],
    errorEmpty: 'Please select your Educational Qualification to continue.',
  },
  {
    section: 'A',
    pill: 'Section A · 5 / 6',
    eyebrow: 'Participant Information',
    title: 'i. Section A : Demographic Variable',
    type: 'radio',
    key: 'occupation',
    name: 'participant-occupation',
    label: 'Occupation',
    options: [
      { value: 'Employed', display: 'Employed' },
      { value: 'Self-employed', display: 'Self-employed' },
      { value: 'Homemaker', display: 'Homemaker' },
      { value: 'Student', display: 'Student' },
      { value: 'Unemployed', display: 'Unemployed' },
      { value: 'Retired', display: 'Retired' },
    ],
    otherLabel: 'Other:',
    otherPlaceholder: 'Please specify...',
    errorEmpty: 'Please select your Occupation to continue.',
    errorOther: 'Please specify your Occupation under Other.',
  },
  {
    section: 'A',
    pill: 'Section A · 6 / 6',
    eyebrow: 'Participant Information',
    title: 'i. Section A : Demographic Variable',
    type: 'radio',
    key: 'residence',
    name: 'participant-residence',
    label: 'Residence',
    options: [
      { value: 'Urban', display: 'Urban' },
      { value: 'Semi-urban', display: 'Semi-urban' },
      { value: 'Rural', display: 'Rural' },
    ],
    errorEmpty: 'Please select your Residence to continue.',
  },
];

const CLINICAL_STEPS = [
  {
    section: 'A2',
    pill: 'Clinical · 1 / 4',
    eyebrow: 'Section A (Continued)',
    title: 'ii. Clinical Characteristics',
    type: 'radio',
    key: 'priorDiagnosis',
    name: 'clinical-diagnosis',
    label: '1. Have you previously been diagnosed with depression by a qualified health professional?',
    options: [
      { value: 'Yes', display: 'Yes' },
      { value: 'No', display: 'No' },
      { value: 'Unsure', display: 'Unsure' },
      { value: 'Prefer not to say', display: 'Prefer not to say' },
    ],
    errorEmpty: 'Please answer Question 1 to continue.',
  },
  {
    section: 'A2',
    pill: 'Clinical · 2 / 4',
    eyebrow: 'Section A (Continued)',
    title: 'ii. Clinical Characteristics',
    type: 'radio',
    key: 'diagnosisDuration',
    name: 'clinical-duration',
    label: '2. If yes, how long ago were you first diagnosed?',
    options: [
      { value: '0–6 months', display: '0–6 months' },
      { value: '6–12 months', display: '6–12 months' },
      { value: '1–5 years', display: '1–5 years' },
      { value: 'More than 5 years', display: 'More than 5 years' },
    ],
    errorEmpty: 'Please select how long ago you were first diagnosed (Question 2).',
  },
  {
    section: 'A2',
    pill: 'Clinical · 3 / 4',
    eyebrow: 'Section A (Continued)',
    title: 'ii. Clinical Characteristics',
    type: 'radio',
    key: 'currentTreatment',
    name: 'clinical-treatment',
    label: '3. Are you currently receiving treatment for depression?',
    options: [
      { value: 'Yes', display: 'Yes' },
      { value: 'No', display: 'No' },
      { value: 'Unsure', display: 'Unsure' },
      { value: 'Prefer not to say', display: 'Prefer not to say' },
    ],
    errorEmpty: 'Please answer Question 3 to continue.',
  },
  {
    section: 'A2',
    pill: 'Clinical · 4 / 4',
    eyebrow: 'Section A (Continued)',
    title: 'ii. Clinical Characteristics',
    type: 'checkbox',
    key: 'treatmentTypes',
    name: 'clinical-treatment-type',
    label: '4. If yes, what type of treatment are you currently receiving? (Select all that apply)',
    options: [
      { value: 'Medication', display: 'Medication' },
      { value: 'Counselling / psychotherapy', display: 'Counselling / psychotherapy' },
      { value: 'Both', display: 'Both' },
    ],
    otherLabel: 'Other:',
    otherPlaceholder: 'Please specify...',
    errorEmpty: 'Please select at least one treatment type (Question 4).',
    errorOther: 'Please specify your treatment under Other.',
  },
];

const SECTION_B_STEPS = SECTION_B_QUESTIONS.map((q, idx) => ({
  section: 'B',
  pill: `Section B · ${idx + 1} / ${SECTION_B_QUESTIONS.length}`,
  eyebrow: 'Section B',
  title: 'Depression Screening Using AI-Based Interactive Tool',
  type: 'radio',
  key: q.key,
  name: q.name,
  sectionIndex: idx,
  sectionTotal: SECTION_B_QUESTIONS.length,
  label: q.label,
  options: Object.entries(q.options).map(([value, text]) => ({
    value,
    display: `${value} - ${text}`,
  })),
}));

const SECTION_C_STEPS = SECTION_C_QUESTIONS.map((q, idx) => ({
  section: 'C',
  pill: `Section C · ${idx + 1} / ${SECTION_C_QUESTIONS.length}`,
  eyebrow: 'Section C',
  title: 'Usability and Satisfaction Assessment',
  type: 'radio',
  key: q.key,
  name: q.name,
  sectionIndex: idx,
  sectionTotal: SECTION_C_QUESTIONS.length,
  label: q.label,
  options: Object.entries(SECTION_C_OPTIONS).map(([value, text]) => ({
    value,
    display: `${value} - ${text}`,
  })),
}));

// Assign sectionIndex / sectionTotal cleanly for A and A2
DEMOGRAPHIC_STEPS.forEach((step, idx) => {
  step.sectionIndex = idx;
  step.sectionTotal = DEMOGRAPHIC_STEPS.length;
});
CLINICAL_STEPS.forEach((step, idx) => {
  step.sectionIndex = idx;
  step.sectionTotal = CLINICAL_STEPS.length;
});

const WIZARD_STEPS = [
  ...DEMOGRAPHIC_STEPS,
  ...CLINICAL_STEPS,
  ...SECTION_B_STEPS,
  ...SECTION_C_STEPS,
];

const CLINICAL_START_INDEX = DEMOGRAPHIC_STEPS.length;
const CLINICAL_Q1_INDEX = CLINICAL_START_INDEX;
const CLINICAL_Q2_INDEX = CLINICAL_START_INDEX + 1;
const CLINICAL_Q3_INDEX = CLINICAL_START_INDEX + 2;
const CLINICAL_Q4_INDEX = CLINICAL_START_INDEX + 3;
const SECTION_B_START_INDEX = CLINICAL_START_INDEX + CLINICAL_STEPS.length;
const SECTION_C_START_INDEX = SECTION_B_START_INDEX + SECTION_B_STEPS.length;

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
  div.textContent = text == null ? '' : String(text);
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

function getStepAnswer(step) {
  if (step.section === 'A' || step.section === 'A2') {
    return state.demographics[step.key] || '';
  }
  if (step.section === 'B') return state.sectionB[step.key] || '';
  return state.sectionC[step.key] || '';
}

function setStepAnswer(step, value) {
  if (step.section === 'A' || step.section === 'A2') {
    state.demographics[step.key] = value;
  } else if (step.section === 'B') {
    state.sectionB[step.key] = value;
  } else {
    state.sectionC[step.key] = value;
  }
}

function parseOtherValue(raw) {
  if (typeof raw === 'string' && raw.startsWith('Other (') && raw.endsWith(')')) {
    return { isOther: true, text: raw.slice(7, -1) };
  }
  return { isOther: false, text: '' };
}

function parseTreatmentValues(raw) {
  const result = { selected: new Set(), otherText: '' };
  if (!raw) return result;
  for (const part of raw.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const parsed = parseOtherValue(trimmed);
    if (parsed.isOther) {
      result.selected.add('Other');
      result.otherText = parsed.text;
    } else {
      result.selected.add(trimmed);
    }
  }
  return result;
}

function showWizardError(message) {
  if (!message) {
    wizardError.textContent = '';
    wizardError.classList.add('hidden');
    return;
  }
  wizardError.textContent = message;
  wizardError.classList.remove('hidden');
}

function renderWizardStep(direction = 'none') {
  const step = WIZARD_STEPS[state.wizardIndex];
  if (!step) return;

  showWizardError('');
  wizardEyebrow.textContent = step.eyebrow;
  wizardTitle.textContent = step.title;

  const pct = Math.round((step.sectionIndex / step.sectionTotal) * 100);
  wizardProgressLabel.textContent = `Question ${step.sectionIndex + 1} of ${step.sectionTotal}`;
  wizardProgressPercent.textContent = `${pct}%`;
  wizardProgressRole.setAttribute('aria-valuenow', String(pct));
  wizardProgressFill.style.width = `${pct}%`;

  const savedValue = getStepAnswer(step);
  const isLastStep = state.wizardIndex === WIZARD_STEPS.length - 1;

  if (step.type === 'basic-info') {
    wizardNextBtn.textContent = 'Next →';
    wizardNextBtn.classList.remove('hidden');
    wizardHint.textContent = 'Fill in Participant Code, Date, and Age, then tap Next.';
  } else if (step.type === 'checkbox') {
    wizardNextBtn.textContent = 'Continue →';
    wizardNextBtn.classList.remove('hidden');
    wizardHint.textContent = 'Select all that apply, then tap Continue.';
  } else {
    if (savedValue) {
      wizardNextBtn.textContent = isLastStep ? 'Submit Responses' : 'Next →';
      wizardNextBtn.classList.remove('hidden');
    } else {
      wizardNextBtn.classList.add('hidden');
    }
    wizardHint.textContent = 'Tap an option to automatically move to the next question.';
  }

  wizardStage.classList.remove('slide-out-next', 'slide-out-prev', 'slide-in-next', 'slide-in-prev');

  if (step.type === 'basic-info') {
    const codeVal = state.demographics.participantCode || '';
    const dateVal = state.demographics.date || getTodayDateString();
    const ageVal = state.demographics.age || '';
    if (!state.demographics.date) state.demographics.date = dateVal;

    wizardStage.innerHTML = `
      <div class="wizard-group-fields">
        <span class="wizard-q-pill">${escapeHtml(step.pill)}</span>
        <div class="form-field">
          <label class="field-label" for="wizard-code-input">Participant Code</label>
          <input
            id="wizard-code-input"
            type="text"
            class="field-input wizard-input"
            placeholder="Enter name"
            maxlength="60"
            value="${escapeHtml(codeVal)}"
            required
          />
        </div>
        <div class="form-field">
          <label class="field-label" for="wizard-date-input">Date</label>
          <input
            id="wizard-date-input"
            type="date"
            class="field-input wizard-input"
            value="${escapeHtml(dateVal)}"
            required
          />
        </div>
        <div class="form-field">
          <label class="field-label" for="wizard-age-input">Age</label>
          <input
            id="wizard-age-input"
            type="number"
            class="field-input wizard-input"
            placeholder="Enter age"
            min="1"
            max="120"
            value="${escapeHtml(ageVal)}"
            required
          />
        </div>
      </div>
    `;

    const codeInput = document.getElementById('wizard-code-input');
    const dateInput = document.getElementById('wizard-date-input');
    const ageInput = document.getElementById('wizard-age-input');
    [codeInput, dateInput, ageInput].forEach((el) => {
      el.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          handleWizardNextClick();
        }
      });
    });
    setTimeout(() => {
      if (!codeInput.value) codeInput.focus();
    }, 220);
  } else if (step.type === 'checkbox') {
    const parsed = parseTreatmentValues(savedValue);
    wizardStage.innerHTML = `
      <fieldset class="form-field sex-fieldset">
        <span class="wizard-q-pill">${escapeHtml(step.pill)}</span>
        <legend class="wizard-question-label">${escapeHtml(step.label)}</legend>
        <div class="tick-options">
          ${step.options
            .map(
              (opt) => `
              <label class="tick-option wizard-option">
                <input
                  type="checkbox"
                  name="${escapeHtml(step.name)}"
                  value="${escapeHtml(opt.value)}"
                  class="tick-input"
                  ${parsed.selected.has(opt.value) ? 'checked' : ''}
                />
                <span class="tick-box" aria-hidden="true"></span>
                <span class="tick-text">${escapeHtml(opt.display)}</span>
              </label>
            `,
            )
            .join('')}
          ${
            step.otherLabel
              ? `
              <div class="tick-option wizard-option tick-option-other">
                <label class="tick-other-toggle">
                  <input
                    id="wizard-other-checkbox"
                    type="checkbox"
                    name="${escapeHtml(step.name)}"
                    value="Other"
                    class="tick-input"
                    ${parsed.selected.has('Other') ? 'checked' : ''}
                  />
                  <span class="tick-box" aria-hidden="true"></span>
                  <span class="tick-text">${escapeHtml(step.otherLabel)}</span>
                </label>
                <input
                  id="wizard-other-input"
                  type="text"
                  class="other-line-input"
                  placeholder="${escapeHtml(step.otherPlaceholder || 'Please specify...')}"
                  maxlength="60"
                  value="${escapeHtml(parsed.otherText)}"
                  aria-label="Other response"
                />
              </div>
            `
              : ''
          }
        </div>
      </fieldset>
    `;

    const otherBox = document.getElementById('wizard-other-checkbox');
    const otherInput = document.getElementById('wizard-other-input');
    if (otherBox && otherInput) {
      otherInput.addEventListener('focus', () => {
        otherBox.checked = true;
      });
      otherBox.addEventListener('change', () => {
        if (otherBox.checked) otherInput.focus();
      });
      otherInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          handleWizardNextClick();
        }
      });
    }
  } else {
    const parsedOther = parseOtherValue(savedValue);
    wizardStage.innerHTML = `
      <fieldset class="form-field sex-fieldset">
        <span class="wizard-q-pill">${escapeHtml(step.pill)}</span>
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
          ${
            step.otherLabel
              ? `
              <div class="tick-option wizard-option tick-option-other">
                <label class="tick-other-toggle">
                  <input
                    id="wizard-other-radio"
                    type="radio"
                    name="${escapeHtml(step.name)}"
                    value="Other"
                    class="tick-input"
                    ${parsedOther.isOther ? 'checked' : ''}
                  />
                  <span class="tick-box" aria-hidden="true"></span>
                  <span class="tick-text">${escapeHtml(step.otherLabel)}</span>
                </label>
                <input
                  id="wizard-other-input"
                  type="text"
                  class="other-line-input"
                  placeholder="${escapeHtml(step.otherPlaceholder || 'Please specify...')}"
                  maxlength="60"
                  value="${escapeHtml(parsedOther.text)}"
                  aria-label="Other response"
                />
              </div>
            `
              : ''
          }
        </div>
      </fieldset>
    `;

    const otherRadio = document.getElementById('wizard-other-radio');
    const otherInput = document.getElementById('wizard-other-input');
    if (otherRadio && otherInput) {
      otherInput.addEventListener('focus', () => {
        otherRadio.checked = true;
        wizardNextBtn.textContent = 'Next →';
        wizardNextBtn.classList.remove('hidden');
        wizardHint.textContent = 'Enter details and tap Next to continue.';
      });
      otherRadio.addEventListener('change', () => {
        if (!otherRadio.checked) return;
        wizardNextBtn.textContent = 'Next →';
        wizardNextBtn.classList.remove('hidden');
        wizardHint.textContent = 'Enter details and tap Next to continue.';
        otherInput.focus();
      });
      otherInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          handleWizardNextClick();
        }
      });
    }

    wizardStage.querySelectorAll('input[type="radio"]').forEach((radio) => {
      if (radio.value === 'Other') return;
      radio.addEventListener('change', () => {
        if (!radio.checked || state.wizardLocked) return;
        state.wizardLocked = true;
        setStepAnswer(step, radio.value);

        const labelEl = radio.closest('.wizard-option');
        if (labelEl) labelEl.classList.add('just-picked');

        const nextPct = Math.round(((step.sectionIndex + 1) / step.sectionTotal) * 100);
        wizardProgressPercent.textContent = `${nextPct}%`;
        wizardProgressFill.style.width = `${nextPct}%`;

        setTimeout(() => {
          advanceWizard();
        }, 320);
      });
    });
  }

  if (direction === 'next') {
    void wizardStage.offsetWidth;
    wizardStage.classList.add('slide-in-next');
  } else if (direction === 'prev') {
    void wizardStage.offsetWidth;
    wizardStage.classList.add('slide-in-prev');
  }
}

function validateAndSaveCurrentStep() {
  const step = WIZARD_STEPS[state.wizardIndex];
  if (!step) return false;

  if (step.type === 'basic-info') {
    const codeInput = document.getElementById('wizard-code-input');
    const dateInput = document.getElementById('wizard-date-input');
    const ageInput = document.getElementById('wizard-age-input');
    const participantCode = (codeInput?.value || '').trim();
    const date = (dateInput?.value || '').trim();
    const ageRaw = (ageInput?.value || '').trim();
    const ageNum = Number(ageRaw);

    if (!participantCode) {
      showWizardError('Please enter a Participant Code or name to continue.');
      codeInput?.focus();
      return false;
    }
    if (!date) {
      showWizardError('Please select a date to continue.');
      dateInput?.focus();
      return false;
    }
    if (!ageRaw || !Number.isFinite(ageNum) || ageNum < 1 || ageNum > 120) {
      showWizardError('Please enter a valid age between 1 and 120.');
      ageInput?.focus();
      return false;
    }

    state.demographics.participantCode = participantCode;
    state.demographics.date = date;
    state.demographics.age = String(ageNum);
    showWizardError('');
    return true;
  }

  if (step.type === 'checkbox') {
    const checked = Array.from(
      wizardStage.querySelectorAll(`input[name="${step.name}"]:checked`),
    );
    if (checked.length === 0) {
      showWizardError(step.errorEmpty || 'Please select at least one option.');
      return false;
    }
    const labels = [];
    for (const box of checked) {
      if (box.value === 'Other') {
        const otherInput = document.getElementById('wizard-other-input');
        const custom = (otherInput?.value || '').trim();
        if (!custom) {
          showWizardError(step.errorOther || 'Please specify under Other.');
          otherInput?.focus();
          return false;
        }
        labels.push(`Other (${custom})`);
      } else {
        labels.push(box.value);
      }
    }
    setStepAnswer(step, labels.join(', '));
    showWizardError('');
    return true;
  }

  const selected = wizardStage.querySelector(`input[name="${step.name}"]:checked`);
  if (!selected) {
    showWizardError(step.errorEmpty || 'Please select an option to continue.');
    return false;
  }
  if (selected.value === 'Other') {
    const otherInput = document.getElementById('wizard-other-input');
    const custom = (otherInput?.value || '').trim();
    if (!custom) {
      showWizardError(step.errorOther || 'Please specify under Other.');
      otherInput?.focus();
      return false;
    }
    setStepAnswer(step, `Other (${custom})`);
    showWizardError('');
    return true;
  }

  setStepAnswer(step, selected.value);
  showWizardError('');
  return true;
}

function advanceWizard() {
  // Conditional branching for Clinical Characteristics Q1 & Q3
  if (state.wizardIndex === CLINICAL_Q1_INDEX && state.demographics.priorDiagnosis !== 'Yes') {
    state.demographics.diagnosisDuration = '';
    wizardStage.classList.add('slide-out-next');
    setTimeout(() => {
      state.wizardIndex = CLINICAL_Q3_INDEX;
      renderWizardStep('next');
      state.wizardLocked = false;
    }, 190);
    return;
  }

  if (
    (state.wizardIndex === CLINICAL_Q3_INDEX && state.demographics.currentTreatment !== 'Yes') ||
    state.wizardIndex === CLINICAL_Q4_INDEX
  ) {
    if (state.demographics.currentTreatment !== 'Yes') {
      state.demographics.treatmentTypes = '';
    }
    state.wizardLocked = false;
    transitionScreens(wizardScreen, sectionBIntroScreen);
    return;
  }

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
    transitionScreens(wizardScreen, welcomeScreen);
    return;
  }

  if (state.wizardIndex === SECTION_B_START_INDEX) {
    transitionScreens(wizardScreen, sectionBIntroScreen);
    return;
  }

  if (state.wizardIndex === SECTION_C_START_INDEX) {
    transitionScreens(wizardScreen, sectionCIntroScreen);
    return;
  }

  let prevIndex = state.wizardIndex - 1;
  if (state.wizardIndex === CLINICAL_Q3_INDEX && state.demographics.priorDiagnosis !== 'Yes') {
    prevIndex = CLINICAL_Q1_INDEX;
  }

  state.wizardLocked = true;
  wizardStage.classList.add('slide-out-prev');
  setTimeout(() => {
    state.wizardIndex = prevIndex;
    renderWizardStep('prev');
    state.wizardLocked = false;
  }, 190);
}

function handleWizardNextClick() {
  if (state.wizardLocked) return;
  if (!validateAndSaveCurrentStep()) return;
  state.wizardLocked = true;
  advanceWizard();
}

function startSectionAWizard() {
  state.wizardIndex = 0;
  state.wizardLocked = false;
  if (!state.demographics.date) {
    state.demographics.date = getTodayDateString();
  }
  renderWizardStep('none');
  transitionScreens(welcomeScreen, wizardScreen);
}

function backToClinicalFromSectionBIntro() {
  state.wizardIndex =
    state.demographics.currentTreatment === 'Yes' ? CLINICAL_Q4_INDEX : CLINICAL_Q3_INDEX;
  state.wizardLocked = false;
  renderWizardStep('prev');
  transitionScreens(sectionBIntroScreen, wizardScreen);
}

function startSectionB() {
  state.wizardIndex = SECTION_B_START_INDEX;
  state.wizardLocked = false;
  renderWizardStep('next');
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
    date: getTodayDateString(),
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
  transitionScreens(resultsScreen, welcomeScreen);
}

/* ---------- Navigation Buttons ---------- */
introContinueBtn.addEventListener('click', showWelcomeCard);
welcomeStartBtn.addEventListener('click', startSectionAWizard);
sectionBBackBtn.addEventListener('click', backToClinicalFromSectionBIntro);
sectionBIntroNextBtn.addEventListener('click', startSectionB);
sectionCIntroBackBtn.addEventListener('click', backToSectionBFromSectionCIntro);
sectionCIntroNextBtn.addEventListener('click', startSectionC);
wizardBackBtn.addEventListener('click', retreatWizard);
wizardNextBtn.addEventListener('click', handleWizardNextClick);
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
