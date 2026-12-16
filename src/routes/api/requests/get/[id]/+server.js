import {getRequest} from  "#lib/DataController.js";

/**
 * GET /api/requests/get/[id] - fetch a single lab request
 * @param {{ params: { id: string } }} - id is the request primary key
 * @returns {Promise<Response>} 200 {data: LabRequest} or 404 {error: string} when not found
 */
export async function GET({params}) {

  const results = await getRequest(params.id);
  if (results.length === 0) {
    return Response.json({error: `request ${params.id} not found`}, {status: 404});
  }

  return Response.json({data: results[0]});
}
