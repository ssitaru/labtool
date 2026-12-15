export const load = async({ fetch }) => {
    const res = await fetch(`/api/requests/list`);
    const item = await res.json();

    return item;
}
