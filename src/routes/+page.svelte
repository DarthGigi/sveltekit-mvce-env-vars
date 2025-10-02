<script lang="ts">
	import { getUsers } from './users.remote';
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<svelte:boundary>
	{#await getUsers() then { users }}
		<h2>Users</h2>
		<ul>
			{#each users as user}
				<li>{user.id} ({user.age})</li>
			{/each}
		</ul>
	{:catch error}
		<p style="color: red">Error loading users: {error.message}</p>
	{/await}
	{#snippet pending()}
		<p>Loading users...</p>
	{/snippet}
</svelte:boundary>
