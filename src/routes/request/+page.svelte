<script>
    import { page } from '$app/state';
    $effect: console.log(page.data);

    /**
     * Delete a request (and its linked reports) via the API, after confirmation.
     * @param {number|string} id - primary key of the request
     * @returns {Promise<void>} resolves after the page reloads, or when the user cancels
     */
    async function deleteRequest(id)
    {
        if(!confirm('Delete this request? This also removes any reports linked to it.'))
        {
            return;
        }
        const res = await fetch(`/api/requests/delete/${id}`, {method: 'POST'});
        if(res.ok)
        {
            location.reload();
        }
        else
        {
            alert(`Failed to delete request (${res.status})`);
        }
    }
</script>

<h1>Requests</h1>
<div><a href="/request/new"><button>New Request</button></a></div>
<div class="grid">
    {#each page.data.data as request}
        <div class="tile">
            <h2>Request {request.id}</h2>
            <ul>
                <li>{request.requestTimestamp}</li>
                <li><b>Patient:</b> {request.patientId}</li>
                <li><b>Clinical info:</b> {request.clinicalContext}</li>
                <li><b>Req. by:</b> {request.requestingUser}</li>
            </ul>
            <div>
                {#if request.reportId}
                    <button onclick={() => location.href = `/report/view/${request.reportId}`}>View Report</button>
                {:else}
                    <button onclick={() => location.href = `/request/view/${request.id}`}>View</button>
                    <button onclick={() => location.href = `/request/edit/${request.id}`}>Edit</button>
                    <button onclick={() => deleteRequest(request.id)}>Delete</button>
                {/if}
            </div>
        </div>
    {/each}
</div>