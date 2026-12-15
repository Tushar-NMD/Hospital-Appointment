import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { isCloudinaryConfigured } from "@/lib/cloudinary";

export async function GET() {
  try {
    const resendKey = process.env.RESEND_API_KEY;
    const checks = {
      status: "ok" as "ok" | "error",
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
      checks: {
        mongodbUri: !!process.env.MONGODB_URI,
        jwtSecret: !!process.env.JWT_SECRET,
        cloudinary: isCloudinaryConfigured(),
        resend: Boolean(
          resendKey &&
            !resendKey.startsWith("re_your_") &&
            !resendKey.startsWith("your_")
        ),
        mongodbConnection: false,
      },
    };

    try {
      await connectDB();
      checks.checks.mongodbConnection = true;
    } catch {
      checks.checks.mongodbConnection = false;
    }

    const requiredHealthy =
      checks.checks.mongodbUri &&
      checks.checks.jwtSecret &&
      checks.checks.mongodbConnection;

    if (!requiredHealthy) {
      checks.status = "error";
    }

    return NextResponse.json(checks, {
      status: requiredHealthy ? 200 : 500,
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
