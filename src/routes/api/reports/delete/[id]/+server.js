import {deleteReport} from  "#lib/DataController.js";

export async function POST({params}) {

  const affectedRows = await deleteReport(params.id);
  if (affectedRows === 0) {
    return Response.json({error: `report ${params.id} not found`}, {status: 404});
  }

  return Response.json({data: {deleted: true, id: params.id}});
}
