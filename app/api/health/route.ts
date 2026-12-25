import { buildId, diagnosticHeaders } from "@/lib/build-id"

export const dynamic = "force-static"
export function GET() {
  return Response.json({ status: "ok", buildId }, { headers: diagnosticHeaders })
}
