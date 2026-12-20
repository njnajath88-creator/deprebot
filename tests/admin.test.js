import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSubmissionRecord, getSectionBLevel } from '../api/submit.js';
import { verifyAdminPassword } from '../api/admin/submissions.js';

function makeValidPayload(bVal = 2, cVal = 4) {
  const sectionB = {};
  for (let i = 1; i <= 21; i += 1) {
    sectionB[`q${i}`] = bVal;
  }
  const sectionC = {};
  for (let i = 1; i <= 5; i += 1) {
    sectionC[`q${i}`] = cVal;
  }
  return {
    demographics: {
      participantCode: 'Najath',
      date: '2026-12-20',
      age: '25',
      sex: 'Male',
      maritalStatus: 'Single',
      education: 'Graduate',
      occupation: 'Student',
      residence: 'Urban',
      priorDiagnosis: 'No',
      diagnosisDuration: '',
      currentTreatment: 'No',
      treatmentTypes: '',
    },
    sectionB,
    sectionC,
  };
}

test('maps Section B scores to the exact depression level ranges', () => {
  assert.equal(getSectionBLevel(0), 'No symptoms reported');
  assert.equal(getSectionBLevel(1), 'Lower symptom frequency');
  assert.equal(getSectionBLevel(21), 'Lower symptom frequency');
  assert.equal(getSectionBLevel(22), 'Moderate symptom frequency');
  assert.equal(getSectionBLevel(42), 'Moderate symptom frequency');
  assert.equal(getSectionBLevel(43), 'Severe symptom frequency');
  assert.equal(getSectionBLevel(63), 'Severe symptom frequency');
});

test('buildSubmissionRecord validates and recomputes scores server-side', () => {
  const record = buildSubmissionRecord(makeValidPayload(2, 4));
  assert.equal(record.participant_code, 'Najath');
  assert.equal(record.age, 25);
  assert.equal(record.section_b_score, 42);
  assert.equal(record.section_b_level, 'Moderate symptom frequency');
  assert.equal(record.section_c_score, 20);
  assert.equal(record.section_c_avg, 4);
  assert.equal(record.diagnosis_duration, null);
  assert.equal(record.treatment_types, null);
});

test('buildSubmissionRecord rejects missing or invalid answers', () => {
  const missingQ = makeValidPayload(1, 3);
  delete missingQ.sectionB.q21;
  assert.throws(() => buildSubmissionRecord(missingQ), /Q21/);

  const badC = makeValidPayload(1, 6);
  assert.throws(() => buildSubmissionRecord(badC), /Section C/);

  const badAge = makeValidPayload(0, 5);
  badAge.demographics.age = '0';
  assert.throws(() => buildSubmissionRecord(badAge), /Age/);
});

test('verifyAdminPassword matches exact password and rejects mismatches', () => {
  assert.equal(verifyAdminPassword('secret123', 'secret123'), true);
  assert.equal(verifyAdminPassword('secret124', 'secret123'), false);
  assert.equal(verifyAdminPassword('short', 'secret123'), false);
  assert.equal(verifyAdminPassword('', 'secret123'), false);
});
