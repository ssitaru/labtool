<script>
    let { form, data } = $props();

    let reportText = $state('');
</script>

<h1>New Report</h1>
<form method="POST">
    <label>
        Request ID: <select name="requestId">
            {#each data.data as request}
                <option value={request.id}>{request.id} — {request.patientId} — {request.requestTimestamp}</option>
            {/each}
        </select>
    </label>
    <label>
        Status: <select name="status">
            <option value="in progress">in progress</option>
            <option value="finished">finished</option>
        </select>
    </label>
    <label>
        Report: <textarea name="reportText" rows="5" value={reportText} required></textarea>
    </label>
    <button>Submit Report</button>
</form>
{#if form && form.error}
    <div class="errortext">{form.error}</div>
{/if}
