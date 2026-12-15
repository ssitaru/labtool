import { updateRequest } from "#lib/DataController.js";
import { redirect } from "@sveltejs/kit";

export const actions = {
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
