import { buildId, diagnosticHeaders } from "@/lib/build-id"

export const dynamic = "force-static"
export function GET() {
  return new Response("ok " + buildId, { headers: diagnosticHeaders })
}
