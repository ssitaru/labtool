import { error } from '@sveltejs/kit';

/**
 * Load /report/view/[id] - a report plus the its linked request
 * @param {{ fetch: (input: string) => Promise<Response>, params: {id: string} }} context
 * @returns {Promise<{data: LabReport, request: LabRequest|null}>} the report and the linked request; 404 if the report does not exist
 */
export const load = async({ fetch, params }) => {
    const res = await fetch(`/api/reports/get/${params.id}`);
    const item = await res.json();

    if(!res.ok)
    {
        error(404, item.error ?? `report ${params.id} not found`);
    }

    if(item.data.requestId)
    {
        const reqRes = await fetch(`/api/requests/get/${item.data.requestId}`);
        const reqItem = await reqRes.json();
        item.request = reqRes.ok ? reqItem.data : null;
    }

    return item;
}
