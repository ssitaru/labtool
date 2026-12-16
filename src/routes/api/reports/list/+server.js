import {getAllReports} from  "#lib/DataController.js";

/**
 * GET /api/reports/list - list all lab reports.
 * @returns {Promise<Response>} 200 {data: Array<LabReport>}, Array might have length = 0
 */
export async function GET() {

  return Response.json({data: await getAllReports()});
}
