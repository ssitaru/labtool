import { updateReport } from "#lib/DataController.js";
import { redirect } from "@sveltejs/kit";

export const actions = {
	default: async ({ params, request }) => {
		const data = await request.formData();
		const status = (data.get('status') ?? '').toString().trim();
		const reportText = (data.get('reportText') ?? '').toString().trim();

		if (!status) return { error: 'Status is required' };
		if (!reportText) return { error: 'Report text is required' };

		try {
			const affectedRows = await updateReport(params.id, status, reportText);
			if (affectedRows === 0) return { error: `report ${params.id} not found` };
		}
		catch (e) {
			console.error(e);
			return { error: e.message };
		}
		redirect(303, `/report/view/${params.id}`);
	}
};
