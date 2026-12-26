import { company, feedHeaders } from "../public-knowledge";

export function GET() {
  return Response.json(company, { headers: feedHeaders });
}
