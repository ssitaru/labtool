import { performLogIn } from "#lib/LoginController";
import { redirect } from "@sveltejs/kit";

export const actions = {
	default: async ({cookies, request}) => {
		// TODO log the user in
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