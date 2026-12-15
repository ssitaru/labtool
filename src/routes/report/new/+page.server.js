import { createReport } from "#lib/DataController.js";
import { redirect } from "@sveltejs/kit";

export const actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const requestId = (data.get('requestId') ?? '').toString().trim();
		const status = (data.get('status') ?? '').toString().trim();
		const reportText = (data.get('reportText') ?? '').toString().trim();

		if (!requestId) return { error: 'Request ID is required' };
		if (!status) return { error: 'Status is required' };
		if (!reportText) return { error: 'Report text is required' };

		try {
			const id = await createReport(status, reportText, requestId);
			console.log(`created report ${id}`);
			redirect(303, '/report');
		}
		catch (e) {
			console.error(e);
			return { error: e.message };
		}
	}
};
