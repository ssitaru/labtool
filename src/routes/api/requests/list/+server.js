import {getAllRequestsWithReports} from  "#lib/DataController.js";

/**
 * GET /api/requests/list - list all lab requests
 * @returns {Promise<Response>} 200 {data: Array<LabRequest & {reportId?: number}>}
 */
export async function GET() {

  return Response.json({data: await getAllRequestsWithReports()});
}