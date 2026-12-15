import { error } from '@sveltejs/kit';

export const load = async({ fetch, params }) => {
    const res = await fetch(`/api/requests/get/${params.id}`);
    const item = await res.json();

    if(!res.ok)
    {
        error(404, item.error ?? `request ${params.id} not found`);
    }

    return item;
}
