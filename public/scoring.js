/**
 * DepreBot screening questions, PHQ-9 severity scaling, and text response parsing.
 * Pure ES module shared by the browser UI and Node unit tests.
 */

export const RESPONSE_OPTIONS = [
  { value: 0, label: 'Not at all', shortLabel: '0 · Not at all' },
  { value: 1, label: 'Several days', shortLabel: '1 · Several days' },
  { value: 2, label: 'More than half the days', shortLabel: '2 · More than half' },
  { value: 3, label: 'Nearly every day', shortLabel: '3 · Nearly every day' },
];

export const SCREENING_QUESTIONS = [
  {
    id: 'anhedonia',
    number: 1,
    domain: 'mood',
    prompt: 'Over the last 2 weeks, how often have you had little interest or pleasure in doing things?',
    empathy: {
      0: 'Glad to hear you have still been finding enjoyment in your activities.',
      1: 'Thank you for sharing that. Even occasional dips in interest are worth noticing.',
      2: 'Losing interest in things you usually care about can feel heavy. Thanks for being honest.',
      3: 'That sounds really exhausting to carry almost every day. I appreciate you opening up.',
    },
  },
  {
    id: 'depressed_mood',
    number: 2,
    domain: 'mood',
    prompt: 'How often have you been feeling down, depressed, or hopeless?',
    empathy: {
      0: 'It is encouraging that your mood has felt steady.',
      1: 'Everyone has rough days, and checking in on them is a healthy step.',
      2: 'Feeling down most days takes a real toll. Let us keep going together.',
      3: 'Holding onto heavy feelings nearly every day is very tough. You are not alone in checking in.',
    },
  },
  {
    id: 'sleep',
    number: 3,
    domain: 'energy',
    prompt: 'How often have you had trouble falling or staying asleep, or sleeping too much?',
    empathy: {
      0: 'Restful sleep makes a big difference—glad your sleep has been mostly steady.',
      1: 'Occasional sleep disruption is helpful to track alongside mood.',
      2: 'Disrupted sleep can drain your resilience quickly.',
      3: 'Struggling with sleep nearly every night makes everything harder to face.',
    },
  },
  {
    id: 'fatigue',
    number: 4,
    domain: 'energy',
    prompt: 'How often have you been feeling tired or having little energy?',
    empathy: {
      0: 'Good to know your energy levels have held up well.',
      1: 'Noted—low energy on some days is very common when stressed.',
      2: 'Persistent fatigue can make even small tasks feel uphill.',
      3: 'Feeling drained almost every day is a strong signal to be gentle with yourself.',
    },
  },
  {
    id: 'appetite',
    number: 5,
    domain: 'energy',
    prompt: 'How often have you experienced poor appetite or overeating?',
    empathy: {
      0: 'Thanks—steady appetite is a helpful baseline.',
      1: 'Got it. Appetite shifts often reflect how our body handles stress.',
      2: 'Noticeable changes in eating patterns are an important part of the picture.',
      3: 'Thank you for noting that—daily appetite changes really affect how you feel physically.',
    },
  },
  {
    id: 'self_worth',
    number: 6,
    domain: 'cognition',
    prompt: 'How often have you felt bad about yourself—or that you are a failure or have let yourself or your family down?',
    empathy: {
      0: 'It is good that self-criticism has not been weighing on you.',
      1: 'Self-doubt pops up for many people; thank you for answering honestly.',
      2: 'Being harsh on yourself more than half the days can feel deeply discouraging.',
      3: 'Carrying strong self-blame almost every day hurts. Please remember those thoughts are symptoms, not facts.',
    },
  },
  {
    id: 'concentration',
    number: 7,
    domain: 'cognition',
    prompt: 'How often have you had trouble concentrating on things, such as reading or watching something?',
    empathy: {
      0: 'Glad your focus has remained clear.',
      1: 'Thank you—occasional brain fog is useful to note.',
      2: 'Difficulty focusing often goes hand-in-hand with mental exhaustion.',
      3: 'Struggling to concentrate daily can be frustrating; we are almost through the check-in.',
    },
  },
  {
    id: 'psychomotor',
    number: 8,
    domain: 'cognition',
    prompt: 'How often have you been moving or speaking so slowly that others could notice—or the opposite, feeling fidgety and restless?',
    empathy: {
      0: 'Thank you for letting me know.',
      1: 'Noted—subtle shifts in restlessness or pace are good to track.',
      2: 'Feeling noticeably slowed down or restless most days can be unsettling.',
      3: 'Experiencing that restlessness or heaviness almost daily takes a lot out of you.',
    },
  },
  {
    id: 'self_harm',
    number: 9,
    domain: 'safety',
    isSafetyQuestion: true,
    prompt: 'Finally, over the last 2 weeks, how often have you had thoughts that you would be better off dead, or of hurting yourself in some way?',
    empathy: {
      0: 'Thank you for answering honestly. I am glad you have not been having those thoughts.',
      1: 'Thank you for trusting me with an honest answer. Support is available, and talking to someone you trust or a counselor can help right away.',
      2: 'I am really glad you shared this honestly. You deserve immediate, caring support—please consider reaching out to a helpline or trusted person today.',
      3: 'Thank you for being honest about something so painful. Please do not carry this alone—reach out to a crisis helpline or a professional right away.',
    },
  },
];

export const SEVERITY_BANDS = [
  {
    min: 0,
    max: 4,
    key: 'minimal',
    label: 'Minimal or None',
    color: '#4D908E',
    summary: 'Your responses suggest minimal or no depressive symptoms over the past two weeks.',
    guidance: [
      'Keep up the daily habits that support your sleep, movement, and social connection.',
      'Check back in whenever life gets busier or more stressful.',
    ],
  },
  {
    min: 5,
    max: 9,
    key: 'mild',
    label: 'Mild Depression',
    color: '#136B77',
    summary: 'Your responses point toward mild depressive symptoms that are worth monitoring gently.',
    guidance: [
      'Focus on small, steady routines: regular sleep hours, brief daylight walks, and staying connected with a friend.',
      'Consider talking with a healthcare provider or counselor if these feelings persist beyond two weeks.',
    ],
  },
  {
    min: 10,
    max: 14,
    key: 'moderate',
    label: 'Moderate Depression',
    color: '#0D545E',
    summary: 'Your score falls in the moderate range, meaning symptoms are likely affecting your day-to-day comfort.',
    guidance: [
      'Scheduling a conversation with a doctor, therapist, or mental health counselor is strongly recommended.',
      'Break daily tasks into small steps and avoid isolating yourself while you seek support.',
    ],
  },
  {
    min: 15,
    max: 19,
    key: 'moderately_severe',
    label: 'Moderately Severe Depression',
    color: '#F27658',
    summary: 'Your responses indicate moderately severe symptoms that deserve dedicated professional care.',
    guidance: [
      'Please reach out to a healthcare professional or mental health specialist soon to discuss structured support.',
      'Lean on a trusted friend or family member so you do not have to manage this alone.',
    ],
  },
  {
    min: 20,
    max: 27,
    key: 'severe',
    label: 'Severe Depression',
    color: '#DC2626',
    summary: 'Your responses suggest severe depressive symptoms. Prompt, compassionate professional support is important.',
    guidance: [
      'Contact a doctor, psychiatrist, or mental health clinic promptly—effective treatments and support are available.',
      'If you feel overwhelmed or unsafe at any moment, please use the crisis helpline resources shown below.',
    ],
  },
];

/**
 * Computes the depression severity band, domain breakdown, and safety alert status.
 * @param {number[]} answers Array of 9 integer scores (0..3).
 */
export function evaluateScreening(answers) {
  if (!Array.isArray(answers) || answers.length !== SCREENING_QUESTIONS.length) {
    throw new Error(`Expected ${SCREENING_QUESTIONS.length} answers.`);
  }

  const normalized = answers.map((val, idx) => {
    if (!Number.isInteger(val) || val < 0 || val > 3) {
      throw new Error(`Invalid score at question ${idx + 1}: ${val}`);
    }
    return val;
  });

  const totalScore = normalized.reduce((sum, val) => sum + val, 0);
  const maxScore = SCREENING_QUESTIONS.length * 3;
  const band = SEVERITY_BANDS.find((b) => totalScore >= b.min && totalScore <= b.max) || SEVERITY_BANDS[0];

  const domains = {
    mood: { score: 0, max: 6, label: 'Mood & Interest' },
    energy: { score: 0, max: 9, label: 'Sleep, Energy & Appetite' },
    cognition: { score: 0, max: 9, label: 'Focus & Self-Worth' },
    safety: { score: 0, max: 3, label: 'Safety Check' },
  };

  SCREENING_QUESTIONS.forEach((question, index) => {
    domains[question.domain].score += normalized[index];
  });

  const safetyFlag = normalized[8] > 0;
  const percentage = Math.round((totalScore / maxScore) * 100);

  return {
    totalScore,
    maxScore,
    percentage,
    band,
    domains,
    safetyFlag,
    answers: normalized,
  };
}

/**
 * Attempts to interpret a free-text user reply as a 0-3 frequency rating.
 * Returns null if the message does not clearly map to one of the four scale levels.
 * @param {string} text
 * @returns {number|null}
 */
export function parseScaleInput(text) {
  if (typeof text !== 'string') return null;
  const clean = text.trim().toLowerCase();
  if (!clean) return null;

  if (/^[0-3]$/.test(clean)) {
    return Number(clean);
  }

  const exactOption = RESPONSE_OPTIONS.find((opt) => opt.label.toLowerCase() === clean);
  if (exactOption) return exactOption.value;

  if (/\b(not at all|never|none|nope|no|rarely|hardly)\b/.test(clean)) return 0;
  if (/\b(several|some|few|occasionally|sometimes|a bit|little)\b/.test(clean)) return 1;
  if (/\b(more than half|most days|often|frequently|usually)\b/.test(clean)) return 2;
  if (/\b(nearly every|every day|everyday|always|constantly|all the time)\b/.test(clean)) return 3;

  return null;
}
