// Node 22.18+ can load the TypeScript source directly.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as enquiries from '../src/services/enquiryService.ts';
import * as careers from '../src/services/careerService.ts';
import * as auth from '../src/services/authService.ts';
import * as admins from '../src/services/adminService.ts';
import { ApiRequestError, fetchPdf } from '../src/services/apiClient.ts';

function stub(t, reply) {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(init.credentials, 'include');
    if (init.method && init.method !== 'GET') assert.equal(init.headers.get('X-Requested-With'), 'XMLHttpRequest');
    assert.ok(init.signal instanceof AbortSignal);
    if (init.body) assert.equal(init.headers.get('Content-Type'), 'application/json');
    calls.push([init.method || 'GET', url, init.body && JSON.parse(init.body)]);
    return reply ? reply() : new Response(null, { status: 204 });
  });
  return calls;
}

const enquiry = {
  customerName: 'Test User', companyName: '', email: 'user@example.org',
  phone: '1234567890', message: 'Please quote', serviceRequired: 'Testing',
};

test('public submissions preserve the Spring DTO fields and trim input', async t => {
  const calls = stub(t, () => Response.json({ id: 1 }, { status: 201 }));
  await enquiries.submitEnquiry({ ...enquiry, customerName: ' Test User ' }, 'token');
  const application = {
    applicantName: 'Test User', position: 'Engineer', email: enquiry.email,
    phone: enquiry.phone, qualificationSummary: 'Electrical engineering',
  };
  await careers.submitCareerApplication(application);
  assert.deepEqual(calls, [
    ['POST', '/api/v1/enquiries', { ...enquiry, captchaToken: 'token', hp: '' }],
    ['POST', '/api/v1/careers/applications', { ...application, hp: '' }],
  ]);
});

test('only duplicate enquiry conflicts carry a reference ID', async t => {
  stub(t, () => Response.json({ code: 'duplicate-enquiry', existingEnquiryId: 'E1' }, { status: 409 }));
  await assert.rejects(enquiries.submitEnquiry(enquiry, null), {
    name: 'DuplicateEnquiryError', existingEnquiryId: 'E1',
  });
  await assert.rejects(admins.listAuthorizedAdmins(), ApiRequestError);
});

test('unauthenticated sessions return null and server errors propagate', async t => {
  let status = 401;
  stub(t, () => new Response('Unavailable', { status }));
  assert.equal(await auth.getCurrentAdmin(), null);
  status = 503;
  await assert.rejects(auth.getCurrentAdmin(), { status: 503 });
});

test('admin operations preserve filters, encoded IDs, JSON bodies and 204 responses', async t => {
  const calls = stub(t);
  await auth.loginAdmin(' a@example.org ', 'sample');
  await enquiries.fetchEnquiries({ q: ' A&B ', service: 'all', status: 'new' });
  await enquiries.fetchEnquiryStats();
  await enquiries.updateEnquiryStatus('a/b', 'quoted');
  await enquiries.deleteEnquiryRecord('a/b');
  await careers.fetchCareerApplications({ status: 'all', q: 'test' });
  await careers.updateCareerApplicationStatus('a b', 'reviewed');
  await careers.deleteCareerApplication('a b');
  await admins.listAuthorizedAdmins();
  await admins.addAuthorizedAdmin(' A@example.org ', ' Test ', 'sample');
  await admins.removeAuthorizedAdmin(3);
  assert.equal(await auth.logoutAdmin(), undefined);
  assert.deepEqual(calls, [
    ['POST', '/api/v1/auth/login', { email: 'a@example.org', password: 'sample' }],
    ['GET', '/api/v1/admin/enquiries?q=A%26B&status=new', undefined],
    ['GET', '/api/v1/admin/enquiries/stats', undefined],
    ['PATCH', '/api/v1/admin/enquiries/a%2Fb/status', { status: 'quoted' }],
    ['DELETE', '/api/v1/admin/enquiries/a%2Fb', undefined],
    ['GET', '/api/v1/admin/careers/applications?q=test', undefined],
    ['PATCH', '/api/v1/admin/careers/applications/a%20b/status', { status: 'reviewed' }],
    ['DELETE', '/api/v1/admin/careers/applications/a%20b', undefined],
    ['GET', '/api/v1/admin/users', undefined],
    ['POST', '/api/v1/admin/users', { email: 'a@example.org', displayName: 'Test', role: 'ADMIN', password: 'sample' }],
    ['DELETE', '/api/v1/admin/users/3', undefined],
    ['POST', '/api/v1/auth/logout', undefined],
  ]);
});

test('PDF requests reject HTML fallback pages', async t => {
  let type = 'text/html';
  const calls = stub(t, () => new Response('data', { headers: { 'Content-Type': type } }));
  await assert.rejects(enquiries.downloadEnquiryPdf('a/b'), ApiRequestError);
  assert.equal(calls[0][1], '/api/v1/admin/enquiries/a%2Fb/pdf');
  type = 'application/pdf';
  assert.equal((await fetchPdf('/example')).type, type);
});
