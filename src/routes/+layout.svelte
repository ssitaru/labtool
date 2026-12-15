<script>
	import favicon from '#lib/assets/favicon.svg';
	import './style.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Labtool</title>
</svelte:head>

{@render children()}
