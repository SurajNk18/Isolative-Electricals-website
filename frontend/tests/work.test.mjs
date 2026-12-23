import test from 'node:test';
import assert from 'node:assert/strict';
import { customerKey, nextSteps, summary } from '../src/services/work.ts';

test('reporting uses revised total, integer paise and partial receipts', () => {
  const events = [{action:'QUOTE',amount:99}, {action:'DECLINE'}, {action:'QUOTE',amount:10.30},
    {action:'ACCEPT'}, {action:'SCHEDULE'}, {action:'COMPLETE'}, {action:'INVOICE'}, {action:'PAYMENT',amount:10.10}];
  assert.equal(summary(events).balance,20);
  assert.deepEqual(nextSteps(events,false,false),[]);
  assert.deepEqual(nextSteps(events,true,false),['PAYMENT']);
  events.push({action:'PAYMENT',amount:0.20});
  assert.equal(summary(events).stage,'Paid');
  assert.deepEqual(nextSteps(events,true,true),[]);
});

test('customer grouping requires both contact fields', () => {
  const key = customerKey({email:'A@example.org',phone:'12-345'});
  assert.equal(key,customerKey({email:'a@example.org',phone:'12345'}));
  assert.notEqual(key,customerKey({email:'a@example.org',phone:'12346'}));
});
