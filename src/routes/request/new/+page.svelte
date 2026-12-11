<script>
    let { form, data } = $props();

    let clinicalContext = $state('');
    let patientId = $state('');
</script>

<h1>New Request</h1>
<form method="POST">
    <label>
        Patient ID: <input name="patientId" value={patientId}>
    </label>
    <label>
        Clinical context: <textarea name="clinicalContext" rows="5" value={clinicalContext} required></textarea>
    </label>
    <div>Requesting user: {(data.session ? data.session.username : '')}</div>
    <button>Submit Request</button>
</form>
{#if form && form.error}
    <div class="errortext">{form.error}</div>
{/if}
