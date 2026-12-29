import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addDays, endDate, isScheduled, streak } from '../src/logic';
const g = { id: 1, title: 'Read', days: '135', time: '20:00', start: '2028-02-28', duration: 7 };
test('leap year and year change', () => { assert.equal(addDays('2028-02-28', 1), '2028-02-29'); assert.equal(addDays('2026-12-31', 1), '2027-01-01'); });
test('duration', () => assert.equal(endDate(g), '2028-03-05'));
test('weekdays only', () => { assert.ok(isScheduled(g, '2028-02-28')); assert.ok(!isScheduled(g, '2028-02-29')); assert.ok(!isScheduled(g, '2028-03-06')); });
test('streak skips rest days, today pending', () => {
  assert.equal(streak(g, new Set(['2028-02-28', '2028-03-01']), '2028-03-03'), 2);
  assert.equal(streak(g, new Set(['2028-02-28']), '2028-03-03'), 0);
});
