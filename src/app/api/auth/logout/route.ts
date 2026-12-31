import { NextRequest, NextResponse } from "next/server";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { runKindeAuth } from "@/lib/auth/kinde-handler";
import { success } from "@/lib/api/response";
import { clearAuthCookie } from "@/lib/api/cookies";

export async function GET(req: NextRequest) {
  const response = await runKindeAuth(req, {
    params: Promise.resolve({ kindeAuth: "logout" }),
  });

  if (response instanceof NextResponse) {
    clearAuthCookie(response);
  }
  return response;
}

export async function POST() {
  let hasKindeSession = false;
  try {
    const kindeUser = await getKindeServerSession().getUser();
    hasKindeSession = Boolean(kindeUser?.id);
  } catch {
    hasKindeSession = false;
  }

  const res = success({ message: "Logged out", hasKindeSession });
  return clearAuthCookie(res);
}
