import { performLogOut } from '#lib/LoginController';
import { redirect } from '@sveltejs/kit';

/**
 * Drop the current session from the server-side in-memory store, clear the sessionid cookie, and redirect to /login
 * @param {{ cookies: import('@sveltejs/kit').Cookies }} context
 * @returns {Promise<void>} always redirects, never resolves
 */
export async function load({ cookies })
{
    const sessid = cookies.get('sessionid');
    if (sessid)
    {
        performLogOut(sessid);
    }
    cookies.delete('sessionid');
    redirect(303, '/login');
}