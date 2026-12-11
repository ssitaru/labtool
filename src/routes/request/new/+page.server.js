import { createRequest } from "#lib/DataController.js";
import { redirect } from "@sveltejs/kit";

export const load = ({ locals }) => {
	console.log(locals);
	return {
		 session: locals.session
	};
};

export const actions = {
	default: async ({ locals, request }) => {
		const data = await request.formData();
		const patientId = (data.get('patientId') ?? '').toString().trim();
		const clinicalContext = (data.get('clinicalContext') ?? '').toString().trim();
		const requestingUser = locals.session.username;

		if (!patientId) return { error: 'Patient ID is required' };
		if (!clinicalContext) return { error: 'Clinical context is required' };
		if (!requestingUser) return { error: 'Requesting user is required' };

		try {
			const id = await createRequest(patientId, clinicalContext, requestingUser);
			console.log(`created request ${id}`);
			redirect(303, '/request');
		}
		catch (e) {
			console.error(e);
			return { error: e.message };
		}
	}
};
