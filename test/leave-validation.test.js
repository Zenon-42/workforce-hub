import test from 'node:test';
import assert from 'node:assert/strict';
import { hasValidLeaveDateRange } from '../srv/lib/leave-validation.js';

test('accepts a leave request whose end date follows its start date', () => {
  assert.equal(hasValidLeaveDateRange('2025-08-11', '2025-08-13'), true);
});

test('accepts a single-day leave request', () => {
  assert.equal(hasValidLeaveDateRange('2025-08-11', '2025-08-11'), true);
});

test('rejects a leave request whose end date is before its start date', () => {
  assert.equal(hasValidLeaveDateRange('2025-08-13', '2025-08-11'), false);
});

test('leaves missing dates for CDS required-field validation', () => {
  assert.equal(hasValidLeaveDateRange(undefined, '2025-08-11'), true);
});
