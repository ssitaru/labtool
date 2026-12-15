import {deleteRequest} from  "#lib/DataController.js";

export async function POST({params}) {

  const affectedRows = await deleteRequest(params.id);
  if (affectedRows === 0) {
    return Response.json({error: `request ${params.id} not found`}, {status: 404});
  }

  return Response.json({data: {deleted: true, id: params.id}});
}   