import { createReport } from "#lib/DataController.js";
import { redirect } from "@sveltejs/kit";

export const actions = {
	/**
 * POST /report/new - create the report
 * @param {{ request: Request }} context
 * @returns {Promise<{error: string}|void>}`{error: message} on validation or DB failure, or redirect to /report on success
 */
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
		}
		catch (e) {
			console.error(e);
			return { error: e.message };
		}
		redirect(303, '/report');
	}
};
