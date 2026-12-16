/**
 * Load /report/new; loads /api/requests/list and filters out the requests which do not have a report yet
 * 
 * @param {{ fetch: (input: string) => Promise<Response> }} context
 * @returns {Promise<{data: Array<LabRequest>}>} the list of requests without a report
 */
export const load = async({ fetch }) => {
    const res = await fetch(`/api/requests/list`);
    const item = await res.json();

    return { data: item.data.filter(request => request.reportId == null) };
}
