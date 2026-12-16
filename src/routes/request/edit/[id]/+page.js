import { error } from '@sveltejs/kit';

/**
 * Load /request/edit/[id] - edit a single request
 * @param {{ fetch: (input: string) => Promise<Response>, params: {id: string} }} context
 * @returns {Promise<{data: LabRequest}>} the request; returns 404 if it does not exist
 */
export const load = async({ fetch, params }) => {
    const res = await fetch(`/api/requests/get/${params.id}`);
    const item = await res.json();

    if(!res.ok)
    {
        error(404, item.error ?? `request ${params.id} not found`);
    }

    return item;
}
