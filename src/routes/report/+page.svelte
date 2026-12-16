<script>
    import { page } from '$app/state';

    /**
     * Delete a report via the API, after confirmation
     * @param {string} id - primary key of the report
     * @returns {Promise<void>} resolves after the page reloads, or when the user cancels
     */
    async function deleteReport(id)
    {
        if(!confirm('Delete this report?'))
        {
            return;
        }
        const res = await fetch(`/api/reports/delete/${id}`, {method: 'POST'});
        if(res.ok)
        {
            window.location.reload();
        }
        else
        {
            alert(`Failed to delete report (${res.status})`);
        }
    }
</script>

<h1>Lab Reports</h1>
<div><a href="/report/new"><button>New Report</button></a></div>
<div class="grid">
    {#each page.data.data as report}
        <div class="tile">
            <h2>Report {report.id}</h2>
            <ul>
                <li><b>Status:</b> {report.status}</li>
                <li><br></li>
                <li><b>{report.reportText}</b></li>
                <li><br></li>
                <li><b>Request ID:</b> {report.requestId}</li>
                <li><b>Result:</b> {report.resultTimestamp}</li>
            </ul>
            <div>
                <button onclick={() => location.href = `/report/view/${report.id}`}>View</button>
                <button onclick={() => location.href = `/report/edit/${report.id}`}>Edit</button>
                <button onclick={() => deleteReport(report.id)}>Delete</button>
            </div>
        </div>
    {/each}
</div>
