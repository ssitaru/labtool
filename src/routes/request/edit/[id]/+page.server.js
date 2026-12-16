import { updateRequest } from "#lib/DataController.js";
import { redirect } from "@sveltejs/kit";

export const actions = {
	/**
 * POST /request/edit/[id] - update a request's data
 * @param {{ params: {id: string}, request: Request }} context
 * @returns {Promise<{error: string}|void>} {error: message} on validation or DB failure, or redirect to the request view page on success
 */
default: async ({ params, request }) => {
		const data = await request.formData();
		const patientId = (data.get('patientId') ?? '').toString().trim();
		const clinicalContext = (data.get('clinicalContext') ?? '').toString().trim();

		if (!patientId) return { error: 'Patient ID is required' };
		if (!clinicalContext) return { error: 'Clinical context is required' };

		try {
			const affectedRows = await updateRequest(params.id, patientId, clinicalContext);
			if (affectedRows === 0) return { error: `request ${params.id} not found` };
			console.log(`updated request ${params.id}`);
			redirect(303, `/request/view/${params.id}`);
		}
		catch (e) {
			console.error(e);
			return { error: e.message };
		}
	}
};
