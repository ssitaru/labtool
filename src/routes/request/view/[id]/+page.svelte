<script>
    import { page } from '$app/state';
</script>

<h1>Request {page.data.data.id}</h1>
<ul>
    <li><b>ID:</b> {page.data.data.id}</li>
    <li><b>Patient ID:</b> {page.data.data.patientId}</li>
    <li><b>Clinical context:</b> {page.data.data.clinicalContext}</li>
    <li><b>Requested on:</b> {page.data.data.requestTimestamp}</li>
    <li><b>Requested by:</b> {page.data.data.requestingUser}</li>
</ul>
<p><a href="/request">Back</a></p>
