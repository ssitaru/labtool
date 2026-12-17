/**
 * auth tests
 * Run with: node --test tests/auth.test.js
 */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {api, login} from './helpers.js';

test('unauthenticated API access redirects to /login', async () => {
    const res = await api('GET', '/api/requests/list');
    assert.equal(res.status, 303);
    assert.equal(res.location, '/login');
});

test('login with a wrong password is rejected/no cookies set', async () => {
    const res = await api('POST', '/login', {form: {username: 'test', password: 'definitely-wrong'}, accept: 'text/html'});
    assert.equal(res.status, 200);
    const cookies = res.headers['set-cookie'];
    assert.ok(!cookies || cookies.length === 0, 'Expected no cookies in response');
});

test('logout invalidates the session', async () => {
    const cookie = await login();

    const usable = await api('GET', '/api/requests/list', {cookie});
    assert.equal(usable.status, 200, 'fresh session should be valid before logout');

    const out = await api('GET', '/logout', {cookie});
    assert.equal(out.status, 303);
    assert.equal(out.location, '/login');

    const stale = await api('GET', '/api/requests/list', {cookie});
    assert.equal(stale.status, 303, 'the old cookie should no longer be valid');
    assert.equal(stale.location, '/login');
});