import {getAllReports} from  "#lib/DataController.js";

export async function GET() {

  return Response.json({data: await getAllReports()});
}
