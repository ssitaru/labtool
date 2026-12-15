import { performLogOut } from '#lib/LoginController';
import { redirect } from '@sveltejs/kit';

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