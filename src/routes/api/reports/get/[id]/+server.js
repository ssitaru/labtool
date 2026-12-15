import {getReport} from  "#lib/DataController.js";

export async function GET({params}) {

  const results = await getReport(params.id);
  if (results.length === 0) {
    return Response.json({error: `report ${params.id} not found`}, {status: 404});
  }

  return Response.json({data: results[0]});
}
