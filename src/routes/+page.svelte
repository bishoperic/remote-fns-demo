<script lang="ts">
	import { uuidv7 } from 'uuidv7';
	import { getItems, createItem, deleteItem } from './items.remote';

	let uuid = $state(uuidv7());
</script>

<form
	class="m-2 border p-2"
	{...createItem.enhance(async ({ data, form, submit }) => {
		try {
			let prevUuid = uuid.toString();

			uuid = uuidv7();
			form.reset();

			await submit().updates(
				getItems().withOverride((items) => [
					...items.filter((it) => it.id !== prevUuid),
					{ id: data.id, name: data.name }
				])
			);
		} catch (error) {
			console.error('Something went wrong:', error);
		}
	})}
>
	<label>
		Item Name
		<input class="border px-2 py-1" {...createItem.fields.name.as('text')} />
		<input {...createItem.fields.id.as('hidden', uuid)} />
	</label>
	<button>Submit</button>
</form>

<ul>
	{#each await getItems() as item (item.id)}
		<li class="flex flex-row justify-between">
			<p>
				{item.id}
				{item.name}
			</p>

			<form
				{...deleteItem.for(item.id).enhance(async ({ data, form, submit }) => {
					try {
						await submit().updates(
							getItems().withOverride((items) => items.filter((it) => it.id !== data.id))
						);
						form.reset();
					} catch (error) {
						console.error('Something went wrong:', error);
					}
				})}
			>
				<input {...deleteItem.fields.id.as('hidden', item.id)} />
				<button class="bg-red-500">Delete</button>
			</form>
		</li>
	{/each}
</ul>
