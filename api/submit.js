const SECTION_B_KEYS = Array.from({ length: 21 }, (_, i) => `q${i + 1}`);
const SECTION_C_KEYS = Array.from({ length: 5 }, (_, i) => `q${i + 1}`);

export function getSectionBLevel(score) {
  if (score === 0) return 'No symptoms reported';
  if (score <= 21) return 'Lower symptom frequency';
  if (score <= 42) return 'Moderate symptom frequency';
  return 'Severe symptom frequency';
}

function cleanText(value, maxLen = 120) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

/**
 * Validates and normalizes a submission payload and recomputes all scores server-side.
 * Throws an Error with a user-readable message if invalid.
 */
export function buildSubmissionRecord(input) {
  if (!input || typeof input !== 'object') {
    throw new Error('Invalid submission payload.');
  }

  const demo = input.demographics;
  const rawB = input.sectionB;
  const rawC = input.sectionC;

  if (!demo || typeof demo !== 'object') {
    throw new Error('Missing demographic information.');
  }
  if (!rawB || typeof rawB !== 'object') {
    throw new Error('Missing Section B responses.');
  }
  if (!rawC || typeof rawC !== 'object') {
    throw new Error('Missing Section C responses.');
  }

  const participant_code = cleanText(demo.participantCode, 80);
  const assessment_date = cleanText(demo.date, 20);
  const age = Number(demo.age);
  const sex = cleanText(demo.sex, 80);
  const marital_status = cleanText(demo.maritalStatus, 60);
  const education = cleanText(demo.education, 60);
  const occupation = cleanText(demo.occupation, 80);
  const residence = cleanText(demo.residence, 60);
  const prior_diagnosis = cleanText(demo.priorDiagnosis, 40);
  const diagnosis_duration = cleanText(demo.diagnosisDuration, 60) || null;
  const current_treatment = cleanText(demo.currentTreatment, 40);
  const treatment_types = cleanText(demo.treatmentTypes, 200) || null;

  if (!participant_code) throw new Error('Participant Code is required.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(assessment_date)) {
    throw new Error('Assessment date must be YYYY-MM-DD.');
  }
  if (!Number.isInteger(age) || age < 1 || age > 120) {
    throw new Error('Age must be between 1 and 120.');
  }
  if (!sex || !marital_status || !education || !occupation || !residence) {
    throw new Error('All Section A fields are required.');
  }
  if (!prior_diagnosis || !current_treatment) {
    throw new Error('Clinical Characteristics responses are required.');
  }

  const section_b_answers = {};
  let section_b_score = 0;
  for (const key of SECTION_B_KEYS) {
    const val = Number(rawB[key]);
    if (!Number.isInteger(val) || val < 0 || val > 3) {
      throw new Error(`Invalid Section B response for ${key.toUpperCase()}.`);
    }
    section_b_answers[key] = val;
    section_b_score += val;
  }

  const section_c_answers = {};
  let section_c_score = 0;
  for (const key of SECTION_C_KEYS) {
    const val = Number(rawC[key]);
    if (!Number.isInteger(val) || val < 1 || val > 5) {
      throw new Error(`Invalid Section C response for ${key.toUpperCase()}.`);
    }
    section_c_answers[key] = val;
    section_c_score += val;
  }

  const section_b_level = getSectionBLevel(section_b_score);
  const section_c_avg = Number((section_c_score / SECTION_C_KEYS.length).toFixed(1));

  return {
    participant_code,
    assessment_date,
    age,
    sex,
    marital_status,
    education,
    occupation,
    residence,
    prior_diagnosis,
    diagnosis_duration,
    current_treatment,
    treatment_types,
    section_b_score,
    section_b_level,
    section_b_answers,
    section_c_score,
    section_c_avg,
    section_c_answers,
  };
}

function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);

  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > 64 * 1024) {
      throw new Error('Request body too large.');
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const supabaseUrl = (process.env.SUPABASE_URL || '').trim().replace(/\/$/, '');
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (!supabaseUrl || !serviceKey) {
    return sendJson(res, 503, {
      error: 'Database environment variables are not configured yet.',
    });
  }

  let record;
  try {
    const body = await readJsonBody(req);
    record = buildSubmissionRecord(body);
  } catch (err) {
    return sendJson(res, 400, { error: err.message || 'Invalid submission.' });
  }

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/deprebot_submissions`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify([record]),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Supabase insert error:', response.status, errText);
      return sendJson(res, 502, {
        error: 'Failed to save submission to database.',
      });
    }

    const rows = await response.json();
    const inserted = Array.isArray(rows) ? rows[0] : rows;
    return sendJson(res, 201, {
      ok: true,
      id: inserted?.id || null,
      section_b_score: record.section_b_score,
      section_b_level: record.section_b_level,
      section_c_score: record.section_c_score,
      section_c_avg: record.section_c_avg,
    });
  } catch (err) {
    console.error('Submit API error:', err);
    return sendJson(res, 500, { error: 'Unexpected server error.' });
  }
}
