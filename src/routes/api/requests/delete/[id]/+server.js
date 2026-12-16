import {deleteRequest} from  "#lib/DataController.js";

/**
 * POST /api/requests/delete/[id] - delete a lab request and any reports linked to it
 * @param {{ params: { id: string } }} - id is the request primary key
 * @returns {Promise<Response>} 200 {data: {deleted: true, id: number}} or 404 {error: string} when not found
 */
export async function POST({params}) {

  const affectedRows = await deleteRequest(params.id);
  if (affectedRows === 0) {
    return Response.json({error: `request ${params.id} not found`}, {status: 404});
  }

  return Response.json({data: {deleted: true, id: params.id}});
}   