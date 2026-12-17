import test from 'node:test';
import assert from 'node:assert/strict';
import { quoteDefaults, validPhone, submissionError, otherService } from '../src/services/formHelpers.ts';
import { pushFrontendNotification, subscribeToFrontendNotifications, dismissFrontendNotification } from '../src/notifications/notificationService.ts';

test('equipment and industry quotes match visible options and preserve context', () => {
  assert.deepEqual(quoteDefaults(' Test ', '', ['Test']), { service: 'Test', message: '' });
  const quoted = quoteDefaults('Kit A', 'Power', ['Test']);
  assert.equal(quoted.service, otherService);
  assert.match(quoted.message, /Kit A.*Power/);
  assert.equal(quoteDefaults('', '', []).service, '');
});

test('phone input accepts formatting but rejects letters and invalid lengths', () => {
  assert.ok(validPhone('+91 97665 44040'));
  for (const bad of ['1', '+91a9766544040', '1234567890123456']) assert.equal(validPhone(bad), false);
});

test('unknown submission results never promise acceptance or prompt immediate retries', () => {
  assert.match(submissionError(new Error('request-timeout')), /check receipt/);
  assert.match(submissionError(new TypeError('Failed to fetch')), /before submitting again/);
});

test('notifications coalesce and the queue stays bounded', () => {
  let items;
  const unsubscribe = subscribeToFrontendNotifications(next => { items = next; });
  const push = message => pushFrontendNotification({type:'info', message, durationMs:0});
  assert.equal(push('a'), push('a'));
  for (const message of 'bcde') push(message);
  assert.deepEqual(items.map(item => item.message), ['e', 'd', 'c', 'b']);
  items.forEach(item => dismissFrontendNotification(item.id));
  unsubscribe();
});
