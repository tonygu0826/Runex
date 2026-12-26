import { baseUrl, feedHeaders, serviceIndex } from "../public-knowledge";

export function GET() {
  return Response.json({ source: baseUrl + "/solutions", services: serviceIndex }, { headers: feedHeaders });
}
