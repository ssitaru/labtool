/**
 * /report - the list of all reports
 * @param {{ fetch: (input: string) => Promise<Response> }} context
 * @returns {Promise<{data: Array<LabReport>}>} all reports
 */
export const load = async({ fetch }) => {
    const res = await fetch(`/api/reports/list`);
    const item = await res.json();

    return item;
}
