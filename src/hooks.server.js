import { checkUserLoggedIn } from '#lib/LoginController';
import { redirect } from '@sveltejs/kit';

const PUBLIC_ROUTES = new Set(['/login', '/logout']);

/**
 * Global request hook: whitelists public routes, otherwise requires a valid
 * sessionid cookie and attaches the session to `event.locals.session`.
 * @param {{ event: import('@sveltejs/kit').RequestEvent, resolve: (event: import('@sveltejs/kit').RequestEvent) => Promise<Response> }} args - SvelteKit hook arguments
 * @returns {Promise<Response>} the resolved response, or throws a 303 redirect to /login when not authenticated
 */
export async function handle({ event, resolve }) {
    let sessid = event.cookies.get('sessionid');
    // if public route
    if(PUBLIC_ROUTES.has(event.route.id ?? '')) 
    {
        return resolve(event);
    }

    if(!sessid)
    {    
        // if no session id and not public route, redirect to /login
        redirect(303, '/login');
    }

	event.locals.session = checkUserLoggedIn(sessid);
    if(event.locals.session === false)
    {
        redirect(303, '/login');
    }

	return resolve(event);
}