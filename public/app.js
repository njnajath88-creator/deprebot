import {
  isSupabaseConfigured,
  getCurrentSession,
  onAuthStateChange,
  signInWithGoogle,
  signOutUser,
  saveSubmissionToSupabase,
} from './auth.js';

const introScreen = document.getElementById('intro-screen');
const introContinueBtn = document.getElementById('intro-continue-btn');
const authScreen = document.getElementById('auth-screen');
const authSetupNotice = document.getElementById('auth-setup-notice');
const authError = document.getElementById('auth-error');
const googleSignInBtn = document.getElementById('google-signin-btn');
const googleSignInLabel = document.getElementById('google-signin-label');
const guestContinueBtn = document.getElementById('guest-continue-btn');

const welcomeScreen = document.getElementById('welcome-screen');
const welcomeStartBtn = document.getElementById('welcome-start-btn');
const userSessionBar = document.getElementById('user-session-bar');
const userAvatarImg = document.getElementById('user-avatar-img');
const userAvatarFallback = document.getElementById('user-avatar-fallback');
const userDisplayName = document.getElementById('user-display-name');
const userDisplayEmail = document.getElementById('user-display-email');
const signoutBtn = document.getElementById('signout-btn');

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
  {
    key: 'q11',
    name: 'section-b-q11',
    label: '11. Have you felt restless or unable to sit still and relax?',
    options: {
      '0': 'I feel calm and relaxed.',
      '1': 'I occasionally feel restless.',
      '2': 'I frequently find it difficult to relax.',
      '3': 'I feel restless most of the time.',
    },
  },
  {
    key: 'q12',
    name: 'section-b-q12',
    label: '12. Have you lost interest in other people or activities that were previously important to you?',
    options: {
      '0': 'I remain interested in people and activities.',
      '1': 'I have slightly reduced interest.',
      '2': 'I have withdrawn from many people and activities.',
      '3': 'I have almost completely lost interest in them.',
    },
  },
  {
    key: 'q13',
    name: 'section-b-q13',
    label: '13. Have you experienced difficulty in making decisions, even about simple matters?',
    options: {
      '0': 'I make decisions easily.',
      '1': 'I occasionally hesitate while making decisions.',
      '2': 'I often struggle to make decisions.',
      '3': 'Even simple decisions feel extremely difficult.',
    },
  },
  {
    key: 'q14',
    name: 'section-b-q14',
    label: '14. Have you felt that you are worthless or that you have little value as a person?',
    options: {
      '0': 'I feel valuable and important.',
      '1': 'I occasionally question my self-worth.',
      '2': 'I frequently feel that I have little value.',
      '3': 'I strongly feel that I am worthless.',
    },
  },
  {
    key: 'q15',
    name: 'section-b-q15',
    label: '15. Have you experienced a lack of energy to carry out your usual daily activities?',
    options: {
      '0': 'I have enough energy for my daily activities.',
      '1': 'I occasionally feel low in energy.',
      '2': 'I struggle to complete some daily activities.',
      '3': 'I find it extremely difficult to carry out my daily activities.',
    },
  },
  {
    key: 'q16',
    name: 'section-b-q16',
    label: '16. Have you experienced changes in your sleeping pattern, such as sleeping less or sleeping more than usual?',
    options: {
      '0': 'My sleeping pattern is normal.',
      '1': 'I have experienced slight changes in sleep.',
      '2': 'I frequently sleep less or more than usual.',
      '3': 'My sleep pattern is severely disturbed.',
    },
  },
  {
    key: 'q17',
    name: 'section-b-q17',
    label: '17. Have you become more easily irritated or annoyed than usual?',
    options: {
      '0': 'I feel calm and patient.',
      '1': 'I occasionally become irritated.',
      '2': 'I become annoyed over minor things frequently.',
      '3': 'I feel irritated or angry most of the time.',
    },
  },
  {
    key: 'q18',
    name: 'section-b-q18',
    label: '18. Have you experienced a decrease or increase in your appetite compared with usual?',
    options: {
      '0': 'My appetite remains unchanged.',
      '1': 'I have noticed a slight change in appetite.',
      '2': 'I have experienced a noticeable change in my eating habits.',
      '3': 'I have experienced a major change in appetite.',
    },
  },
  {
    key: 'q19',
    name: 'section-b-q19',
    label: '19. Have you experienced difficulty concentrating on activities such as reading, watching television or completing tasks?',
    options: {
      '0': 'I can concentrate without difficulty.',
      '1': 'I occasionally lose concentration.',
      '2': 'I frequently struggle to focus on tasks.',
      '3': 'I am unable to concentrate on most activities.',
    },
  },
  {
    key: 'q20',
    name: 'section-b-q20',
    label: '20. Have you felt unusually tired or fatigued even without doing much physical activity?',
    options: {
      '0': 'I feel energetic and active.',
      '1': 'I occasionally experience tiredness.',
      '2': 'I frequently feel exhausted despite minimal activity.',
      '3': 'I feel extremely tired almost throughout the day.',
    },
  },
  {
    key: 'q21',
    name: 'section-b-q21',
    label: '21. Have you experienced a decrease in your interest in sexual activities compared with usual?',
    options: {
      '0': 'My interest remains unchanged.',
      '1': 'I have noticed a slight decrease in interest.',
      '2': 'I have experienced a considerable decrease in interest.',
      '3': 'I have almost completely lost interest.',
    },
  },
];

const SECTION_B_PART1 = SECTION_B_QUESTIONS.slice(0, 10);
const SECTION_B_PART2 = SECTION_B_QUESTIONS.slice(10);

const SECTION_B_SCORE_RANGES = [
  { key: 'none', min: 0, max: 0, rangeLabel: '0', label: 'No symptoms reported', color: '#4D908E' },
  { key: 'lower', min: 1, max: 21, rangeLabel: '1–21', label: 'Lower symptom frequency', color: '#136B77' },
  { key: 'moderate', min: 22, max: 42, rangeLabel: '22–42', label: 'Moderate symptom frequency', color: '#F27658' },
  { key: 'severe', min: 43, max: 63, rangeLabel: '43–63', label: 'Severe symptom frequency', color: '#DC2626' },
];

function getSectionBSeverityBand(score) {
  return (
    SECTION_B_SCORE_RANGES.find((band) => score >= band.min && score <= band.max) ||
    SECTION_B_SCORE_RANGES[0]
  );
}

const SECTION_C_OPTIONS = {
  '1': 'Strongly disagree',
  '2': 'Disagree',
  '3': 'Neither agree nor disagree',
  '4': 'Agree',
  '5': 'Strongly agree',
};

const SECTION_C_QUESTIONS = [
  { key: 'q1', name: 'section-c-q1', label: '1. The AI-based interactive tool was easy to understand.' },
  { key: 'q2', name: 'section-c-q2', label: '2. The questions provided by the AI-based tool were relevant to my depressive symptoms.' },
  { key: 'q3', name: 'section-c-q3', label: '3. I felt comfortable answering the questions through the AI-based interactive tool.' },
  { key: 'q4', name: 'section-c-q4', label: '4. The AI-based interactive tool completed the depression screening within a reasonable time.' },
  { key: 'q5', name: 'section-c-q5', label: '5. Overall, I was satisfied with the AI-based interactive depression screening tool.' },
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
  sectionC: {},
  session: null,
  lastSavedSignature: null,
};

let autoIntroTimer = null;

function setAuthError(message) {
  if (!message) {
    authError.classList.add('hidden');
    authError.textContent = '';
    return;
  }
  authError.textContent = message;
  authError.classList.remove('hidden');
}

function updateUserSessionBar(session) {
  state.session = session || null;
  const user = session?.user;
  if (!user) {
    userSessionBar.classList.add('hidden');
    return;
  }

  const name = user.user_metadata?.full_name || user.user_metadata?.name || user.email || 'User';
  const email = user.email || '';
  const avatarUrl = user.user_metadata?.avatar_url || user.user_metadata?.picture || '';

  userDisplayName.textContent = name;
  userDisplayEmail.textContent = email;

  if (avatarUrl) {
    userAvatarImg.src = avatarUrl;
    userAvatarImg.classList.remove('hidden');
    userAvatarFallback.classList.add('hidden');
  } else {
    userAvatarImg.classList.add('hidden');
    userAvatarFallback.textContent = name.charAt(0).toUpperCase();
    userAvatarFallback.classList.remove('hidden');
  }

  userSessionBar.classList.remove('hidden');
}

function configureAuthUI() {
  const configured = isSupabaseConfigured();
  if (!configured) {
    authSetupNotice.classList.remove('hidden');
    guestContinueBtn.classList.remove('hidden');
    googleSignInBtn.disabled = true;
    googleSignInLabel.textContent = 'Google Sign-In (Setup Required)';
  } else {
    authSetupNotice.classList.add('hidden');
    guestContinueBtn.classList.add('hidden');
    googleSignInBtn.disabled = false;
    googleSignInLabel.textContent = 'Continue with Google';
  }
}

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

function advanceFromIntro() {
  if (state.introDismissed) return;
  state.introDismissed = true;
  if (autoIntroTimer) clearTimeout(autoIntroTimer);

  introScreen.classList.add('fade-out');
  setTimeout(() => {
    introScreen.classList.add('hidden');
    if (state.session) {
      welcomeScreen.classList.remove('hidden');
    } else {
      configureAuthUI();
      setAuthError('');
      authScreen.classList.remove('hidden');
    }
  }, 880);
}

function showWelcomeFromAuth() {
  transitionScreens(authScreen, welcomeScreen);
}

function hideAllScreens() {
  [
    introScreen,
    authScreen,
    welcomeScreen,
    sectionAScreen,
    clinicalScreen,
    sectionBIntroScreen,
    sectionBQuestionsScreen,
    sectionBPart2Screen,
    sectionBResultScreen,
    sectionCScreen,
    resultsScreen,
  ].forEach((el) => {
    el.classList.add('hidden');
    el.classList.remove('fade-out');
  });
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

async function persistSubmission(sectionBScore, band, sectionCScore, sectionCAvg) {
  const statusEl = document.getElementById('db-save-status');
  if (!statusEl) return;

  if (!isSupabaseConfigured()) {
    statusEl.className = 'db-save-status muted';
    statusEl.textContent = 'Guest mode — connect Supabase keys to save responses & export CSV.';
    return;
  }

  if (!state.session) {
    statusEl.className = 'db-save-status muted';
    statusEl.textContent = 'Signed out — responses were not saved to database.';
    return;
  }

  const payload = {
    participant_code: state.demographics.participantCode,
    assessment_date: state.demographics.date,
    age: Number(state.demographics.age),
    sex: state.demographics.sex,
    marital_status: state.demographics.maritalStatus,
    education: state.demographics.education,
    occupation: state.demographics.occupation,
    residence: state.demographics.residence,
    prior_diagnosis: state.demographics.priorDiagnosis,
    diagnosis_duration: state.demographics.diagnosisDuration || null,
    current_treatment: state.demographics.currentTreatment,
    treatment_types: state.demographics.treatmentTypes || null,
    section_b_score: sectionBScore,
    section_b_level: band.label,
    section_b_answers: state.sectionB,
    section_c_score: sectionCScore,
    section_c_avg: Number(sectionCAvg),
    section_c_answers: state.sectionC,
  };

  const signature = JSON.stringify(payload);
  if (state.lastSavedSignature === signature) {
    statusEl.className = 'db-save-status';
    statusEl.textContent = 'Saved to Supabase database';
    return;
  }

  statusEl.className = 'db-save-status muted';
  statusEl.textContent = 'Saving your response...';

  try {
    const res = await saveSubmissionToSupabase(payload);
    if (res.saved) {
      state.lastSavedSignature = signature;
      statusEl.className = 'db-save-status';
      statusEl.textContent = 'Saved to Supabase database';
    } else {
      statusEl.className = 'db-save-status muted';
      statusEl.textContent = 'Not saved (sign in with Google to save responses).';
    }
  } catch (err) {
    console.error('Supabase insert error:', err);
    statusEl.className = 'db-save-status error';
    statusEl.textContent = `Could not save to database: ${err.message || 'Unknown error'}`;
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

    <div id="db-save-status" class="db-save-status muted"></div>
  `;

  transitionScreens(sectionCScreen, resultsScreen, () => {
    animateAppScore(sectionCScore, sectionCMax);
    persistSubmission(sectionBScore, band, sectionCScore, sectionCAvg);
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

/* ---------- Auth Buttons ---------- */
googleSignInBtn.addEventListener('click', async () => {
  setAuthError('');
  googleSignInBtn.disabled = true;
  googleSignInLabel.textContent = 'Redirecting to Google...';
  try {
    await signInWithGoogle();
  } catch (err) {
    setAuthError(err.message || 'Could not start Google Sign-In.');
    googleSignInBtn.disabled = false;
    googleSignInLabel.textContent = 'Continue with Google';
  }
});

guestContinueBtn.addEventListener('click', showWelcomeFromAuth);

signoutBtn.addEventListener('click', async () => {
  try {
    await signOutUser();
  } catch (err) {
    console.error('Sign out error:', err);
  }
  updateUserSessionBar(null);
  configureAuthUI();
  setAuthError('');
  hideAllScreens();
  authScreen.classList.remove('hidden');
});

/* ---------- Navigation Buttons ---------- */
introContinueBtn.addEventListener('click', advanceFromIntro);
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

async function initAuth() {
  configureAuthUI();
  if (!isSupabaseConfigured()) {
    autoIntroTimer = setTimeout(advanceFromIntro, 5500);
    return;
  }

  const session = await getCurrentSession();
  updateUserSessionBar(session);

  if (session) {
    state.introDismissed = true;
    hideAllScreens();
    welcomeScreen.classList.remove('hidden');
  } else {
    autoIntroTimer = setTimeout(advanceFromIntro, 5500);
  }

  onAuthStateChange((event, nextSession) => {
    updateUserSessionBar(nextSession);
    if (event === 'SIGNED_IN' && nextSession) {
      if (autoIntroTimer) clearTimeout(autoIntroTimer);
      state.introDismissed = true;
      if (!authScreen.classList.contains('hidden') || !introScreen.classList.contains('hidden')) {
        hideAllScreens();
        welcomeScreen.classList.remove('hidden');
      }
    }
  });
}

initAuth();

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
