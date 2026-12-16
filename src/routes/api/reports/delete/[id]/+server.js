import {deleteReport} from  "#lib/DataController.js";

/**
 * POST /api/reports/delete/[id] - delete a single lab report.
 * @param {{ params: { id: string } }} - id is the report primary key
 * @returns {Promise<Response>} 200 {data: {deleted: true, id: number}} or 404 {error: string} when not found
 */
export async function POST({params}) {

  const affectedRows = await deleteReport(params.id);
  if (affectedRows === 0) {
    return Response.json({error: `report ${params.id} not found`}, {status: 404});
  }

  return Response.json({data: {deleted: true, id: params.id}});
}
