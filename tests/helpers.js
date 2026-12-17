import assert from 'node:assert/strict';

/** Base URL of the running app */
export const BASE_URL = process.env.LABTOOL_BASE_URL || 'http://localhost:5173';

/**
 * Log in via the /login form action and capture the session cookie.
 * 
 * @param {string} [username='doctor'] - user
 * @param {string} [password='doctor'] - password
 * @returns {Promise<string>} a `Cookie` header value holding the sessionid
 */
export async function login(username = 'doctor', password = 'doctor') {
    const res = await fetch(`${BASE_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'text/html'
        },
        body: `username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`,
        redirect: 'manual'
    });
    assert.equal(res.status, 303, 'login should redirect on success');
    const match = (res.headers.get('set-cookie') ?? '').match(/sessionid=([^;]+)/);
    assert.ok(match, 'login should set a sessionid cookie');
    return `sessionid=${match[1]}`;
}

/**
 * Perform a request against the running server and parse the response body
 * 
 * @param {'GET'|'POST'} method - HTTP method
 * @param {string} path - app path
 * @param {{form?: Record<string, string>, cookie?: string, accept?: string}} [opts]
 * @returns {Promise<{status: number, location: string|null, data: any, ok: boolean}>} the parsed response
 */
export async function api(method, path, {form, cookie, accept = 'application/json'} = {}) {
    const headers = {'Accept': accept};
    if (cookie) headers['Cookie'] = cookie;

    let body;
    if (form) {
        headers['Content-Type'] = 'application/x-www-form-urlencoded';
        body = new URLSearchParams(form).toString();
    }

    const res = await fetch(`${BASE_URL}${path}`, {method, headers, body, redirect: 'manual'});
    const type = res.headers.get('content-type') ?? '';
    const data = type.includes('application/json') ? await res.json() : await res.text();
    return {status: res.status, location: res.headers.get('location'), data, ok: res.ok, headers: res.headers};
}