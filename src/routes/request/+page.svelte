<script>
    import { page } from '$app/state';
    $effect: console.log(page.data);
</script>

<h1>Open Requests</h1>
<div><a href="/request/new"><button>New Request</button></a></div>
<table>
    <thead>
        <tr>
            <th>ID</th>
            <th>Created</th>
            <th>Patient</th>
            <th>Clinical info</th>
            <th>User</th>
            <th></th>
        </tr>
    </thead>
    <tbody>
        {#each page.data.data as request}
            <tr>
                <td>{request.id}</td>
                <td>{request.requestTimestamp}</td>
                <td>{request.patientId}</td>
                <td>{request.clinicalContext}</td>
                <td>{request.requestingUser}</td>
            </tr>
        {/each}
    </tbody>
</table>