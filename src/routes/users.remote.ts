import { query } from '$app/server';
import { auth } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { error } from '@sveltejs/kit';

export const getUsers = query(async () => {
	try {
		const session = await auth.api.getSession();
		const users = await db.query.user.findMany();
		return {
			users
		};
	} catch {
		throw error(500, 'Failed to fetch users');
	}
});
