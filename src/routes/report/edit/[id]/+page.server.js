import { updateReport } from "#lib/DataController.js";
import { redirect } from "@sveltejs/kit";

export const actions = {
	/**
 * POST /report/edit/[id] - update a report's status and text (and refreshes resultTimestamp)
 * @param {{ params: {id: string}, request: Request }} context
 * @returns {Promise<{error: string}|void>} {error: message} on validation or DB failure, or redirect to the report view on success
 */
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
