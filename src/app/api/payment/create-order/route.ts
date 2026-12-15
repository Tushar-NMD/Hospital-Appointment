import { NextRequest } from "next/server";
import Razorpay from "razorpay";
import { requireAuth } from "@/lib/api/auth-guard";
import { isRazorpayConfigured } from "@/lib/razorpay";
import { success, error } from "@/lib/api/response";

export async function POST(req: NextRequest) {
  try {
    const auth = requireAuth(req, ["patient"]);
    if (auth.error) return auth.error;

    const { amount, doctorId, date, timeSlot } = await req.json();

    if (amount === undefined || amount === null || !doctorId || !date || !timeSlot) {
      return error("Missing required fields");
    }

    if (!isRazorpayConfigured() || Number(amount) <= 0) {
      return success({
        mode: "manual_upi",
        message: "Razorpay gateway not configured; proceeding with manual UPI confirmation.",
      });
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    try {
      const order = await razorpay.orders.create({
        amount: Math.round(Number(amount) * 100),
        currency: "INR",
        receipt: `apt_${Date.now()}`,
        notes: {
          doctorId,
          date,
          timeSlot,
          patientId: auth.payload.userId,
        },
      });

      return success({
        mode: "razorpay",
        order,
        key: process.env.RAZORPAY_KEY_ID,
      });
    } catch (rzpErr: unknown) {
      const statusCode =
        rzpErr && typeof rzpErr === "object" && "statusCode" in rzpErr
          ? (rzpErr as { statusCode?: number }).statusCode
          : undefined;

      if (statusCode === 401) {
        console.warn("Razorpay authentication failed — falling back to manual UPI confirmation");
        return success({
          mode: "manual_upi",
          message: "Razorpay gateway unavailable; proceeding with manual UPI confirmation.",
        });
      }

      throw rzpErr;
    }
  } catch (err) {
    console.error("Create order error:", err);
    return error("Failed to create payment order", 500);
  }
}
