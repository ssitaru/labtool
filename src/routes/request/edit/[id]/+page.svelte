<script>
    let { form, data } = $props();

    let clinicalContext = $state(data.data.clinicalContext);
    let patientId = $state(data.data.patientId);
</script>

<h1>Edit Request {data.data.id}</h1>
<form method="POST">
    <label>
        Patient ID: <input name="patientId" value={patientId}>
    </label>
    <label>
        Clinical context: <textarea name="clinicalContext" rows="5" value={clinicalContext} required></textarea>
    </label>
    <div>Requested by: {data.data.requestingUser}</div>
    <div>Requested on: {data.data.requestTimestamp}</div>
    <button>Save Changes</button>
</form>
{#if form && form.error}
    <div class="errortext">{form.error}</div>
{/if}
<p><a href="/request/view/{data.data.id}">Back</a></p>
