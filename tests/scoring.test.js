import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCREENING_QUESTIONS,
  evaluateScreening,
  parseScaleInput,
} from '../public/scoring.js';

test('has 9 PHQ-9 screening questions', () => {
  assert.equal(SCREENING_QUESTIONS.length, 9);
});

test('evaluates minimal depression band (0-4)', () => {
  const result = evaluateScreening([0, 1, 0, 1, 0, 0, 1, 0, 0]);
  assert.equal(result.totalScore, 3);
  assert.equal(result.band.key, 'minimal');
  assert.equal(result.safetyFlag, false);
});

test('evaluates mild depression band (5-9)', () => {
  const result = evaluateScreening([1, 1, 1, 1, 1, 1, 1, 0, 0]);
  assert.equal(result.totalScore, 7);
  assert.equal(result.band.key, 'mild');
});

test('evaluates moderate depression band (10-14)', () => {
  const result = evaluateScreening([2, 2, 2, 2, 1, 1, 1, 1, 0]);
  assert.equal(result.totalScore, 12);
  assert.equal(result.band.key, 'moderate');
});

test('evaluates moderately severe depression band (15-19)', () => {
  const result = evaluateScreening([2, 2, 2, 2, 2, 2, 2, 2, 0]);
  assert.equal(result.totalScore, 16);
  assert.equal(result.band.key, 'moderately_severe');
});

test('evaluates severe depression band (20-27) and flags safety question', () => {
  const result = evaluateScreening([3, 3, 3, 3, 2, 3, 2, 2, 1]);
  assert.equal(result.totalScore, 22);
  assert.equal(result.band.key, 'severe');
  assert.equal(result.safetyFlag, true);
  assert.equal(result.domains.mood.score, 6);
  assert.equal(result.domains.energy.score, 8);
  assert.equal(result.domains.cognition.score, 7);
  assert.equal(result.domains.safety.score, 1);
});

test('rejects invalid answer arrays or out-of-range values', () => {
  assert.throws(() => evaluateScreening([0, 1, 2]));
  assert.throws(() => evaluateScreening([0, 1, 2, 4, 0, 0, 0, 0, 0]));
});

test('parses numeric and natural-language frequency inputs', () => {
  assert.equal(parseScaleInput('0'), 0);
  assert.equal(parseScaleInput('Not at all'), 0);
  assert.equal(parseScaleInput('several days'), 1);
  assert.equal(parseScaleInput('more than half the days'), 2);
  assert.equal(parseScaleInput('nearly every day'), 3);
  assert.equal(parseScaleInput('I am feeling unsure'), null);
});
