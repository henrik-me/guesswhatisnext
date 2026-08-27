'use strict';

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const {
  changedPaths,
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
    'NOTES.MD',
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

  test('fails closed when changed paths cannot be determined', () => {
    expect(hasCiRelevantChanges([])).toBe(true);
  });

  test('checks both sides of a rename by classifying renames as delete plus add', () => {
    expect(hasCiRelevantChanges(['server/index.js', 'docs/index.js'])).toBe(true);
  });

  test('asks Git for both sides of renames in the immutable commit range', () => {
    const runGit = vi.fn(() => 'server/index.js\ndocs/index.js\n');
    const base = 'a'.repeat(40);
    const head = 'b'.repeat(40);

    expect(changedPaths(base, head, runGit)).toEqual(['server/index.js', 'docs/index.js']);
    expect(runGit).toHaveBeenCalledWith(
      'git',
      ['diff', '--name-only', '--no-renames', base, head, '--'],
      { encoding: 'utf8' },
    );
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

  test('classifies the event commit range without relying on the mutable PR file list', () => {
    const checkout = workflow.jobs.changes.steps.find(step => step.uses?.startsWith('actions/checkout@'));
    const classifier = workflow.jobs.changes.steps.find(step => step.name === 'Classify changed paths');

    expect(checkout.with['fetch-depth']).toBe(0);
    expect(classifier.run).toContain('github.event.pull_request.base.sha');
    expect(classifier.run).toContain('github.event.pull_request.head.sha');
    expect(workflow.permissions['pull-requests']).toBeUndefined();
  });

  test.each([
    ['lint', 'Lint'],
    ['test', 'Test'],
    ['e2e', 'E2E'],
  ])('%s always emits %s and contains an explicit no-op', (jobId, contextName) => {
    const job = workflow.jobs[jobId];
    expect(job.name).toBe(contextName);
    expect(job.needs).toBe('changes');
    expect(job.if).toContain('!cancelled()');

    const failClosed = job.steps.find(step => step.name === 'Fail closed when classification fails');
    const noOp = job.steps.find(step => step.name === 'No relevant changes');
    expect(failClosed.if).toContain("needs.changes.result != 'success'");
    expect(noOp.if).toContain("needs.changes.result == 'success'");
    expect(noOp.if).toContain("needs.changes.outputs.relevant != 'true'");

    for (const step of job.steps.filter(step => step !== failClosed && step !== noOp)) {
      expect(step.if).toContain("needs.changes.outputs.relevant == 'true'");
    }
  });
});
