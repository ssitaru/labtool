import {getReport} from  "#lib/DataController.js";

/**
 * GET /api/reports/get/[id] - fetch a single lab report
 * @param {{ params: { id: string } }} - id is the report primary key
 * @returns {Promise<Response>} 200 {data: LabReport} or 404 {error: string} when not found
 */
export async function GET({params}) {

  const results = await getReport(params.id);
  if (results.length === 0) {
    return Response.json({error: `report ${params.id} not found`}, {status: 404});
  }

  return Response.json({data: results[0]});
}
