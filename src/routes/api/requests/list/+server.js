import {getAllRequests} from  "#lib/DataController.js";

export async function GET() {

  return Response.json({data: await getAllRequests()});
}   