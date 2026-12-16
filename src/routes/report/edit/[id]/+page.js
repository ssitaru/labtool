import { error } from '@sveltejs/kit';

/**
 * /report/edit/[id] - edit a single report
 * @param {{ fetch: (input: string) => Promise<Response>, params: {id: string} }} context
 * @returns {Promise<{data: LabReport}>} the report; returns 404 when it does not exist
 */
export const load = async({ fetch, params }) => {
    const res = await fetch(`/api/reports/get/${params.id}`);
    const item = await res.json();

    if(!res.ok)
    {
        error(404, item.error ?? `report ${params.id} not found`);
    }

    return item;
}
