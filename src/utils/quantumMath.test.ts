import test from 'node:test';
import assert from 'node:assert/strict';
import {
  complexAdd,
  complexSub,
  complexMul,
  complexConj,
  complexModulus,
  complexDiv,
  applyMatrix4x4,
  stateProbabilities4,
  blochCoordinates,
  gcdSteps,
  modPow,
  shorPeriodSequence,
  continuedFractionCoeffs,
} from './quantumMath';
import { syllabusDays1To6 } from '../data/syllabusDays1To6';
import { categorizeTopicsByDifficulty, DIFFICULTY_LEVELS } from './difficultyLevels';

test('complex arithmetic and division obey algebraic identities', () => {
  const z1 = { re: 0.4, im: 0.3 };
  const z2 = { re: 0.3, im: 0.4 };
  const quot = complexDiv(z1, z2);
  assert.ok(Math.abs(quot.re - 0.96) < 1e-9);
  assert.ok(Math.abs(quot.im - -0.28) < 1e-9);
  assert.ok(Math.abs(complexModulus(quot) - 1.0) < 1e-9);

  const prod = complexMul(z1, complexConj(z1));
  assert.ok(Math.abs(prod.re - 0.25) < 1e-9);
  assert.ok(Math.abs(prod.im) < 1e-9);

  const sum = complexAdd(z1, z2);
  const diff = complexSub(z1, z2);
  assert.ok(Math.abs(sum.re - 0.7) < 1e-9);
  assert.ok(Math.abs(diff.re - 0.1) < 1e-9);
});

test('4x4 2-qubit unitary evolution preserves total Born probability 1.0', () => {
  const psi0: [
    { re: number; im: number },
    { re: number; im: number },
    { re: number; im: number },
    { re: number; im: number },
  ] = [
    { re: 0.6, im: 0 },
    { re: 0, im: 0.8 },
    { re: 0, im: 0 },
    { re: 0, im: 0 },
  ];
  const U1 = [
    [{ re: 1, im: 0 }, { re: 0, im: 0 }, { re: 0, im: 0 }, { re: 0, im: 0 }],
    [{ re: 0, im: 0 }, { re: 0, im: -1 }, { re: 0, im: 0 }, { re: 0, im: 0 }],
    [{ re: 0, im: 0 }, { re: 0, im: 0 }, { re: 1, im: 0 }, { re: 0, im: 0 }],
    [{ re: 0, im: 0 }, { re: 0, im: 0 }, { re: 0, im: 0 }, { re: 0, im: 1 }],
  ];
  const psi1 = applyMatrix4x4(U1, psi0);
  const probs = stateProbabilities4(psi1);
  assert.deepEqual(probs, [0.36, 0.64, 0, 0]);
  const totalProb = probs.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(totalProb - 1.0) < 1e-6);
});

test('Bloch sphere coordinates and probabilities satisfy x^2+y^2+z^2 = 1 and P0+P1 = 1', () => {
  const b = blochCoordinates(Math.PI / 3, Math.PI / 4);
  const normSq = b.x * b.x + b.y * b.y + b.z * b.z;
  assert.ok(Math.abs(normSq - 1.0) < 1e-9);
  assert.ok(Math.abs(b.p0 + b.p1 - 1.0) < 1e-9);
  assert.ok(Math.abs(b.p0 - 0.75) < 1e-9);
});

test('Euclidean GCD, Shor modular exponentiation periodicity, and Continued Fractions work accurately', () => {
  const steps = gcdSteps(21, 8);
  assert.equal(steps[steps.length - 1].b, 1);

  assert.equal(modPow(3, 4, 5), 1);
  const shor = shorPeriodSequence(7, 15, 8);
  assert.equal(shor.period, 4);

  const cf = continuedFractionCoeffs(43, 64);
  assert.deepEqual(cf.coeffs, [0, 1, 2, 21]);
  assert.deepEqual(cf.convergents[2], { p: 2, q: 3 });
});

test('All 45 Days (180 topics) adhere strictly to syllabus structure, 4 layers, and value tagging rules', () => {
  assert.equal(syllabusDays1To6.length, 45);
  for (let d = 0; d < 45; d++) {
    const day = syllabusDays1To6[d];
    assert.equal(day.dayNumber, d + 1);
    assert.equal(day.topics.length, 4, `Day ${day.dayNumber} must have 4 topics`);
    for (const topic of day.topics) {
      assert.ok(topic.definition.intuition.length > 20);
      assert.ok(Array.isArray(topic.definition.keyTerms) && topic.definition.keyTerms.length > 0, `Topic ${topic.id} missing keyTerms`);
      const keyTermIds = topic.definition.keyTerms.map((k) => k.traceId);
      assert.equal(new Set(keyTermIds).size, keyTermIds.length, `Topic ${topic.id} has duplicate keyTerms traceId`);
      assert.ok(topic.roleInQuantum.narrative.length > 20);
      assert.ok(Array.isArray(topic.roleInQuantum.quantumDomains) && topic.roleInQuantum.quantumDomains.length > 0, `Topic ${topic.id} missing quantumDomains`);
      assert.ok(Array.isArray(topic.stepByStepMath.steps) && topic.stepByStepMath.steps.length >= 3);
      for (const st of topic.stepByStepMath.steps) {
        assert.ok(Array.isArray(st.traceIds) && st.traceIds.length > 0, `Topic ${topic.id} step ${st.stepNumber} missing traceIds`);
      }
      assert.equal(
        topic.workedExample.layers.length,
        4,
        `Topic ${topic.id} must have 4 sequential circuit layers`
      );
      for (const l of topic.workedExample.layers) {
        assert.ok(Array.isArray(l.substitutionStepsLatex) && l.substitutionStepsLatex.length > 0, `Topic ${topic.id} layer ${l.layerNumber} missing substitutionStepsLatex`);
        assert.ok(Array.isArray(l.arithmeticBreakdown) && l.arithmeticBreakdown.length > 0, `Topic ${topic.id} layer ${l.layerNumber} missing arithmeticBreakdown`);
        assert.ok(Array.isArray(l.traceTokens) && l.traceTokens.length > 0, `Topic ${topic.id} layer ${l.layerNumber} missing traceTokens`);
        const tokIds = l.traceTokens.map((tk) => tk.tokenId);
        assert.equal(new Set(tokIds).size, tokIds.length, `Topic ${topic.id} layer ${l.layerNumber} has duplicate traceTokens tokenId`);
      }
      const tags = new Set(topic.workedExample.taggedValues.map((v) => v.tag));
      assert.ok(tags.has('User-Defined'), `Topic ${topic.id} missing [User-Defined] tag`);
      assert.ok(tags.has('Constant'), `Topic ${topic.id} missing [Constant] tag`);
      assert.ok(tags.has('Formula-Defined'), `Topic ${topic.id} missing [Formula-Defined] tag`);
      assert.ok(topic.pythonImplementation.code.includes('Statevector'));
      assert.ok(topic.pythonImplementation.expectedOutput.length > 10);
      assert.ok(topic.useCase.libraryMapping.length > 20);
      assert.ok(Array.isArray(topic.recap) && topic.recap.length >= 4);
      assert.ok(topic.visualizationConfig && typeof topic.visualizationConfig.defaultTheta === 'number' && typeof topic.visualizationConfig.defaultPhi === 'number' && topic.visualizationConfig.caption.length > 5, `Topic ${topic.id} missing visualizationConfig`);
    }
  }
});

test('Day 0 difficulty level map covers all 180 topics uniquely across 4 levels', () => {
  const grouped = categorizeTopicsByDifficulty(syllabusDays1To6);
  const allIds: string[] = [];
  for (const level of DIFFICULTY_LEVELS) {
    assert.ok(grouped[level.id].length > 0, `Level ${level.id} must have at least one topic`);
    for (const entry of grouped[level.id]) {
      allIds.push(`${entry.dayNumber}-${entry.topic.topicNumber}`);
    }
  }
  assert.equal(allIds.length, 180);
  assert.equal(new Set(allIds).size, 180);
});
