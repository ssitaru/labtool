<script>
    let { form, data } = $props();

    let reportText = $state(data.data.reportText);
</script>

<h1>Edit Report {data.data.id}</h1>
<form method="POST">
    <label>
        Status: <select name="status" value={data.data.status}>
            <option value="in progress">in progress</option>
            <option value="finished">finished</option>
        </select>
    </label>
    <label>
        Report: <textarea name="reportText" rows="5" value={reportText} required></textarea>
    </label>
    <div>Request ID: {data.data.requestId}</div>
    <div>Result timestamp: {data.data.resultTimestamp}</div>
    <button>Save Changes</button>
</form>
{#if form && form.error}
    <div class="errortext">{form.error}</div>
{/if}
<p><a href="/report/view/{data.data.id}">Back</a></p>
