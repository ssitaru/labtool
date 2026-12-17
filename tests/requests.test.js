/**
 * CRUD tests for the reports API
 * Run with: node --test tests/requests.test.js
 */
import {test, before} from 'node:test';
import assert from 'node:assert/strict';
import {api, login} from './helpers.js';

let cookie;
let id;
const patientId = `test-req-${Date.now()}`;
const clinicalContext = `context ${Date.now()}`;

before(async () => {
    cookie = await login();
});

test('create: POST /request/new creates the request', async () => {
    const res = await api('POST', '/request/new', {form: {patientId, clinicalContext}, cookie, accept: 'text/html'});
    assert.equal(res.status, 303);
    assert.equal(res.location, '/request');

    const list = await api('GET', '/api/requests/list', {cookie});
    assert.equal(list.status, 200);
    const row = list.data.data.find(r => r.patientId === patientId);
    assert.ok(row, 'created request should appear in the list');
    id = row.id;
    assert.equal(row.clinicalContext, clinicalContext);
    assert.equal(row.reportId, null);
});

test('create: missing fields are rejected with a validation error', async () => {
    const res = await api('POST', '/request/new', {form: {patientId: '', clinicalContext: ''}, cookie, accept: 'text/html'});
    assert.equal(res.status, 200);
    assert.match(String(res.data), /Patient ID is required/);
});

test('get: GET /api/requests/get/[id] returns the request', async () => {
    const res = await api('GET', `/api/requests/get/${id}`, {cookie});
    assert.equal(res.status, 200);
    assert.equal(res.data.data.id, id);
    assert.equal(res.data.data.patientId, patientId);
});

test('get: GET /api/requests/get/[id] returns 404 for a wrong id', async () => {
    const res = await api('GET', '/api/requests/get/99999999', {cookie});
    assert.equal(res.status, 404);
    assert.match(res.data.error, /not found/);
});

test('update: POST /request/edit/[id] updates the request and redirects to its view page', async () => {
    const updated = `${clinicalContext} (updated)`;
    const res = await api('POST', `/request/edit/${id}`, {form: {patientId, clinicalContext: updated}, cookie, accept: 'text/html'});
    assert.equal(res.status, 303);
    assert.equal(res.location, `/request/view/${id}`);

    const get = await api('GET', `/api/requests/get/${id}`, {cookie});
    assert.equal(get.data.data.clinicalContext, updated);
});

test('delete: POST /api/requests/delete/[id] removes the request', async () => {
    const res = await api('POST', `/api/requests/delete/${id}`, {cookie});
    assert.equal(res.status, 200);
    assert.equal(res.data.data.deleted, true);
    assert.equal(String(res.data.data.id), String(id));

    const get = await api('GET', `/api/requests/get/${id}`, {cookie});
    assert.equal(get.status, 404);
});

test('delete: deleting a non-existing request returns 404', async () => {
    const res = await api('POST', '/api/requests/delete/99999999', {cookie});
    assert.equal(res.status, 404);
});

test('delete: cascades to the linked report', async () => {
    // attach a new report to a request
    const pid = `test-cascade-${Date.now()}`;
    let res = await api('POST', '/request/new', {form: {patientId: pid, clinicalContext: 'cascade test'}, cookie, accept: 'text/html'});
    assert.equal(res.status, 303);
    const list = await api('GET', '/api/requests/list', {cookie});
    const req = list.data.data.find(r => r.patientId === pid);
    assert.ok(req);

    res = await api('POST', '/report/new', {form: {requestId: String(req.id), status: 'in progress', reportText: 'will be cascaded'}, cookie, accept: 'text/html'});
    assert.equal(res.status, 303);
    const reports = await api('GET', '/api/reports/list', {cookie});
    const rep = reports.data.data.find(r => r.requestId === req.id);
    assert.ok(rep, 'fixture report should exist');

    res = await api('POST', `/api/requests/delete/${req.id}`, {cookie});
    assert.equal(res.status, 200);

    const gone = await api('GET', `/api/reports/get/${rep.id}`, {cookie});
    assert.equal(gone.status, 404, 'the linked report should be removed by the cascade');
});