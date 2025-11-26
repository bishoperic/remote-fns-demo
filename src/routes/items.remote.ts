import { form, query } from '$app/server';
import z from 'zod';

async function delay(ms: number) {
	await new Promise((resolve) => setTimeout(() => resolve(undefined), ms));
}

const db = new Map<string, string>();

export const getItems = query(async () => {
	const items = Array.from(db.entries()).map(([id, name]) => ({ id, name }));

	await delay(1000);

	return items;
});

export const createItem = form(
	z.object({
		id: z.uuidv7(),
		name: z.string().nonempty()
	}),
	async ({ id, name }) => {
		db.set(id, name);

		await delay(1000);

		return { success: true };
	}
);

export const deleteItem = form(
	z.object({
		id: z.uuidv7()
	}),
	async ({ id }) => {
		db.delete(id);

		await delay(1000);

		return { success: true };
	}
);
