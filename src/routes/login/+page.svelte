<script>
	/** @type {import('./$types').PageProps} */
	let { form } = $props();
</script>

<h1>Login to labtool</h1>
<form method="POST">
    <label>Username: <input name="username"></label>
    <label>Password: <input name="password" type="password"></label>
    <button>Log In</button>
</form>
{#if form && form.error}
    <div class="errortext">{form.error}</div>
{/if}