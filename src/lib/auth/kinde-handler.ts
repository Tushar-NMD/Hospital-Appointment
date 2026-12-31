import { NextRequest, NextResponse } from "next/server";
import { handleAuth } from "@kinde-oss/kinde-auth-nextjs/server";

export type KindeRouteContext = {
  params: Promise<{ kindeAuth: string }>;
};

export function isKindeConfigured(): boolean {
  return Boolean(
    process.env.KINDE_ISSUER_URL &&
      process.env.KINDE_CLIENT_ID &&
      process.env.KINDE_CLIENT_SECRET &&
      process.env.KINDE_SITE_URL
  );
}

/**
 * Lazily invokes Kinde's handleAuth so Next.js static analysis / build
 * does not fail when KINDE_CLIENT_SECRET is not yet populated locally.
 */
export async function runKindeAuth(
  req: NextRequest,
  context: KindeRouteContext
): Promise<Response> {
  if (!isKindeConfigured()) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Kinde authentication is not fully configured. Ensure KINDE_ISSUER_URL, KINDE_CLIENT_ID, KINDE_CLIENT_SECRET, and KINDE_SITE_URL are set.",
      },
      { status: 500 }
    );
  }

  const handler = handleAuth();
  return handler(req, context);
}
