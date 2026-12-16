import { performLogIn } from "#lib/LoginController.js";
import { redirect } from "@sveltejs/kit";

export const actions = {
	/**
 * POST /login - authenticate with username/password.
 * @param {{ cookies: Cookies, request: Request }} context
 * @returns {Promise<{error: string}|void>} {error: message} on bad credentials, or setsthe sessionid cookie + redirect to / on success
 */
default: async ({cookies, request}) => {
        const data = await request.formData();
        console.log(data);
        try {
            const sess = performLogIn(data.get('username'), data.get('password'));
            cookies.set('sessionid', sess.sessionid);
        }
        catch(e)
        {
            console.error(e);
            return {error: e.message};
        }
        redirect(303, '/');
	}
};