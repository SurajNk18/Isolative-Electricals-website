import assert from 'node:assert/strict';

export async function checkFollowUp(page) {
  const record = {
    enquiryId: 'IEPL-20260101-TEST01', status: 'new', customerName: 'Test Customer',
    serviceRequired: 'Testing', companyName: '', message: 'Please call', phone: '1234567890',
    email: 'test@example.org', submittedAt: '2026-01-01T12:00:00Z', followUpRevision: 0,
  };
  await page.route('**/api/v1/auth/me', route => route.fulfill({
    json: { id: 2, email: 'test@example.org', displayName: 'Test', role: 'ADMIN', primaryAdmin: false },
  }));
  const history = [];
  await page.route('**/api/v1/admin/work', route => route.fulfill({json: history}));
  await page.route('**/api/v1/admin/work/*', route => {
    const body = route.request().postDataJSON();
    assert.equal(body.revision, history.length);
    assert.equal(route.request().method(), 'POST');
    history.push({...body, enquiryId:record.enquiryId, revision:history.length + 1,
      actor:'test@example.org', recordedAt:new Date().toISOString(), mailState:'OFF'});
    record.status = 'quoted';
    return route.fulfill({status:204});
  });
  await page.route('**/api/v1/admin/careers/applications', route => route.fulfill({json: []}));
  await page.route('**/api/v1/admin/enquiries', route => route.fulfill({json: [record]}));
  await page.route('**/api/v1/admin/enquiries/*/follow-up', route => {
    assert.equal(route.request().method(), 'PATCH');
    const body = route.request().postDataJSON();
    assert.deepEqual(body, { followUpOn: '2020-01-01', internalNote: 'Call site manager', followUpRevision: 0 });
    Object.assign(record, body, {followUpRevision: 1});
    return route.fulfill({json:record});
  });
  await page.goto('/admin');
  const due = page.getByLabel(/Follow-ups due/);
  const view = page.getByTitle('View full enquiry details');
  await view.waitFor();
  await due.check();
  await view.waitFor({state:'detached'});
  await due.uncheck();
  await view.click();
  await page.getByLabel(/Internal note/).fill('Call site manager');
  await page.getByLabel(/Next follow-up/).fill('2020-01-01');
  await page.getByRole('button', {name:'Save follow-up'}).click();
  await page.getByText(/Overdue ·/).waitFor();
  await page.reload();
  await due.check();
  await view.click();
  assert.equal(await page.getByLabel(/Internal note/).inputValue(), 'Call site manager');
  await page.getByLabel('Inclusive total').fill('5000.25');
  await page.getByLabel('Valid through').fill('2099-12-31');
  await page.getByLabel('Scope, inclusions').fill('Transformer inspection');
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', {name:'Issue quotation'}).click();
  await page.getByText('Service history · Awaiting decision').waitFor();
  assert.equal(await page.getByLabel('Enquiry status', {exact:true}).isDisabled(), true);
  await page.keyboard.press('Escape');
  await page.getByLabel('Service stage').selectOption({label:'Awaiting decision'});
  await view.waitFor();
}
