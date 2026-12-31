import { NextRequest } from "next/server";
import { runKindeAuth, KindeRouteContext } from "@/lib/auth/kinde-handler";

export async function GET(req: NextRequest, context: KindeRouteContext) {
  return runKindeAuth(req, context);
}
