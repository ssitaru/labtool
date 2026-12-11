import { checkUserLoggedIn } from '#lib/LoginController';
import { redirect } from '@sveltejs/kit';

const PUBLIC_ROUTES = new Set(['/login', '/logout']);

/** @type {import('@sveltejs/kit/hooks').Handle} */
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