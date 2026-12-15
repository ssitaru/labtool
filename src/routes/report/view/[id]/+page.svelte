<script>
    import { page } from '$app/state';
</script>

<h1>Report {page.data.data.id}</h1>
<ul>
    <li><b>ID:</b> {page.data.data.id}</li>
    <li><b>Status:</b> {page.data.data.status}</li>
    <li><b>Report:</b> {page.data.data.reportText}</li>
    <li><b>Request ID:</b> {page.data.data.requestId}</li>
    <li><b>Result timestamp:</b> {page.data.data.resultTimestamp}</li>
</ul>
{#if page.data.request}
    <h2>Linked Request</h2>
    <ul>
        <li><b>Request ID:</b> <a href="/request/view/{page.data.request.id}">{page.data.request.id}</a></li>
        <li><b>Patient:</b> {page.data.request.patientId}</li>
        <li><b>Clinical info:</b> {page.data.request.clinicalContext}</li>
        <li><b>Requested:</b> {page.data.request.requestTimestamp}</li>
        <li><b>User:</b> {page.data.request.requestingUser}</li>
    </ul>
{/if}
<p><a href="/report">Back</a></p>
