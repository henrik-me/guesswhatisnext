'use strict';

function normalizePath(file) {
  return String(file || '').replace(/\\/g, '/');
}

function isCiRelevantPath(file) {
  const normalized = normalizePath(file);
  return normalized !== 'LICENSE' &&
    !normalized.startsWith('docs/') &&
    !normalized.toLowerCase().endsWith('.md');
}

function hasCiRelevantChanges(files) {
  return files.some(isCiRelevantPath);
}

module.exports = {
  hasCiRelevantChanges,
  isCiRelevantPath,
};
