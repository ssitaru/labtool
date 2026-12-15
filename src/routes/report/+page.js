export const load = async({ fetch }) => {
    const res = await fetch(`/api/reports/list`);
    const item = await res.json();

    return item;
}
