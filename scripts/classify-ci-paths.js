'use strict';

const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');

function normalizePath(file) {
  return String(file || '').replace(/\\/g, '/');
}

function isCiRelevantPath(file) {
  const normalized = normalizePath(file);
  return normalized !== 'LICENSE' &&
    !normalized.startsWith('docs/') &&
    !normalized.endsWith('.md');
}

function hasCiRelevantChanges(files) {
  return files.length === 0 || files.some(isCiRelevantPath);
}

function changedPaths(base, head, runGit = execFileSync) {
  if (!/^[0-9a-f]{40}$/i.test(base) || !/^[0-9a-f]{40}$/i.test(head)) {
    throw new Error('base and head must be full Git commit SHAs');
  }

  return runGit('git', ['diff', '--name-only', '--no-renames', base, head, '--'], {
    encoding: 'utf8',
  })
    .split(/\r?\n/)
    .filter(Boolean);
}

function run() {
  const [base, head] = process.argv.slice(2);
  const outputFile = process.env.GITHUB_OUTPUT;
  if (!outputFile) throw new Error('GITHUB_OUTPUT is required');

  const files = changedPaths(base, head);
  const relevant = hasCiRelevantChanges(files);
  console.log(`${files.length} changed path(s); full checks required: ${relevant}`);
  fs.appendFileSync(outputFile, `relevant=${relevant}${os.EOL}`);
}

if (require.main === module) {
  try {
    run();
  } catch (error) {
    console.error(error.message || error);
    process.exit(1);
  }
}

module.exports = {
  changedPaths,
  hasCiRelevantChanges,
  isCiRelevantPath,
};
