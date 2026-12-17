/**
 * CRUD tests for the reports API
 * Run with: node --test tests/reports.test.js
 */
import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {api, login} from './helpers.js';

let cookie;
let requestId;
let reportId;
const patientId = `test-rep-${Date.now()}`;

before(async () => {
    // create a request and check that it exists
    cookie = await login();
    const res = await api('POST', '/request/new', {form: {patientId, clinicalContext: 'test'}, cookie, accept: 'text/html'});
    assert.equal(res.status, 303);
    const list = await api('GET', '/api/requests/list', {cookie});
    const row = list.data.data.find(r => r.patientId === patientId);
    assert.ok(row);
    requestId = row.id;
});

after(async () => {
    // remove the request after testing
    await api('POST', `/api/requests/delete/${requestId}`, {cookie});
});

test('create: POST /report/new', async () => {
    const res = await api('POST', '/report/new', {form: {requestId: String(requestId), status: 'in progress', reportText: 'node test'}, cookie, accept: 'text/html'});
    assert.equal(res.status, 303);
    assert.equal(res.location, '/report', 'redirect to /report after POST');

    const list = await api('GET', '/api/reports/list', {cookie});
    const row = list.data.data.find(r => r.requestId == requestId);
    assert.ok(row, 'created report visible in the list');
    reportId = row.id;
    assert.equal(row.status, 'in progress');
    assert.equal(row.reportText, 'node test');
    assert.ok(row.resultTimestamp);

    const linked = await api('GET', '/api/requests/list', {cookie});
    const row_request = linked.data.data.find(r => r.id == requestId);
    assert.equal(row_request.reportId, reportId, 'request should reference the report');
});

test('create: an unknown request id is rejected with error', async () => {
    const res = await api('POST', '/report/new', {form: {requestId: '99999999', status: 'finished', reportText: 'orphan'}, cookie, accept:'text/html'});
    assert.equal(res.status, 200);
    assert.match(String(res.data), /foreign key/i);
});

test('read: GET /api/reports/get/[id] returns the report', async () => {
    const res = await api('GET', `/api/reports/get/${reportId}`, {cookie});
    assert.equal(res.status, 200);
    assert.equal(res.data.data.id, reportId);
    assert.equal(res.data.data.requestId, requestId);
});

test('read: GET /api/reports/get/[id] returns 404 for a wrong id', async () => {
    const res = await api('GET', '/api/reports/get/99999999', {cookie});
    assert.equal(res.status, 404);
    assert.match(res.data.error, /not found/);
});

test('update: POST /report/edit/[id] updates status and text', async () => {
    const res = await api('POST', `/report/edit/${reportId}`, {form: {requestId: String(requestId), status: 'finished', reportText: 'analysis complete'}, cookie, accept: 'text/html'});
    assert.equal(res.status, 303);
    assert.equal(res.location, `/report/view/${reportId}`);

    const get = await api('GET', `/api/reports/get/${reportId}`, {cookie});
    assert.equal(get.data.data.status, 'finished');
    assert.equal(get.data.data.reportText, 'analysis complete');
    assert.ok(get.data.data.resultTimestamp);
});

test('delete: POST /api/reports/delete/[id] deletes the report', async () => {
    const res = await api('POST', `/api/reports/delete/${reportId}`, {cookie, accept: 'text/html'});
    assert.equal(res.status, 200);
    assert.equal(res.data.data.deleted, true);

    const get = await api('GET', `/api/reports/get/${reportId}`, {cookie, accept: 'text/html'});
    assert.equal(get.status, 404);
});

test('delete: deleting a missing report returns 404', async () => {
    const res = await api('POST', '/api/reports/delete/99999999', {cookie});
    assert.equal(res.status, 404);
});