'use strict';

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const {
  hasCiRelevantChanges,
  isCiRelevantPath,
} = require('../scripts/classify-ci-paths.js');

describe('CI path classification', () => {
  test.each([
    'README.md',
    'docs/observability.md',
    'project/clickstops/active/example.md',
    'LICENSE',
  ])('treats %s as irrelevant to full checks', file => {
    expect(isCiRelevantPath(file)).toBe(false);
  });

  test.each([
    'package-lock.json',
    '.github/workflows/ci.yml',
    'scripts/check-docs-consistency.js',
    'server/index.js',
    'tests/ci-required-contexts.test.js',
  ])('treats %s as relevant to full checks', file => {
    expect(isCiRelevantPath(file)).toBe(true);
  });

  test('runs full checks when any changed path is relevant', () => {
    expect(hasCiRelevantChanges(['README.md', 'server/index.js'])).toBe(true);
    expect(hasCiRelevantChanges(['README.md', 'docs/observability.md'])).toBe(false);
  });
});

describe('required PR check contexts', () => {
  const workflow = yaml.load(
    fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci.yml'), 'utf8'),
  );

  test('dispatches for every pull request to main', () => {
    expect(workflow.on.pull_request.branches).toEqual(['main']);
    expect(workflow.on.pull_request['paths-ignore']).toBeUndefined();
  });

  test.each([
    ['lint', 'Lint'],
    ['test', 'Test'],
    ['e2e', 'E2E'],
  ])('%s always emits %s and contains an explicit no-op', (jobId, contextName) => {
    const job = workflow.jobs[jobId];
    expect(job.name).toBe(contextName);
    expect(job.needs).toBe('changes');
    expect(job.if).toContain('always()');
    expect(job.steps.some(step => step.name === 'No relevant changes')).toBe(true);
    expect(job.steps.some(step => step.name === 'Fail closed when classification fails')).toBe(true);
  });
});
