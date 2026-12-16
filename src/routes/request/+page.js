/**
 * /request - all open lab requests, with the id of their report if one exists
 * @param {{ fetch: (input: string) => Promise<Response> }} context
 * @returns {Promise<{data: Array<LabRequest & {reportId?: number}>}>} the list of requests
 */
export const load = async({ fetch }) => {
    const res = await fetch(`/api/requests/list`);
    const item = await res.json();

    return item;
}