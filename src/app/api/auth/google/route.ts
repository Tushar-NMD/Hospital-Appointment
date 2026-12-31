import { NextRequest } from "next/server";
import { OAuth2Client } from "google-auth-library";
import { connectDB } from "@/lib/db/connect";
import { User, formatUser } from "@/models/User";
import { DoctorProfile } from "@/models/DoctorProfile";
import { signToken } from "@/lib/auth/jwt";
import { success, error } from "@/lib/api/response";
import { setAuthCookie } from "@/lib/api/cookies";

function getAuthorizedDoctorEmails(): Set<string> {
  const raw = process.env.AUTHORIZED_DOCTOR_EMAILS || "";
  return new Set(
    raw
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean)
  );
}

export async function POST(req: NextRequest) {
  try {
    const { credential, role } = await req.json();

    if (!credential || typeof credential !== "string") {
      return error("Google credential token is required", 400);
    }

    if (!role || !["patient", "doctor"].includes(role)) {
      return error("Invalid role selected", 400);
    }

    const googleClientId = process.env.GOOGLE_CLIENT_ID;
    if (!googleClientId) {
      console.error("GOOGLE_CLIENT_ID is not configured");
      return error("Google authentication is not configured on the server", 500);
    }

    const client = new OAuth2Client(googleClientId);
    let payload;
    try {
      const ticket = await client.verifyIdToken({
        idToken: credential,
        audience: googleClientId,
      });
      payload = ticket.getPayload();
    } catch (verifyErr) {
      console.error("Google token verification failed:", verifyErr);
      return error("Invalid or expired Google token", 401);
    }

    if (!payload || !payload.sub || !payload.email) {
      return error("Invalid Google account information", 401);
    }

    // Never auto-link or authenticate based on an unverified email
    if (payload.email_verified !== true) {
      return error("Google account email is not verified", 403);
    }

    await connectDB();

    const googleId = payload.sub;
    const email = payload.email.toLowerCase().trim();
    const name = payload.name?.trim() || email.split("@")[0];
    const picture = payload.picture?.trim() || "";

    let user = await User.findOne({ googleId });

    if (user) {
      if (user.role !== role) {
        return error(
          `This account is registered as ${user.role}. Please use the ${user.role} login.`,
          403
        );
      }

      if (!user.photo && picture) {
        user.photo = picture;
        await user.save();
      }
    } else {
      const existingByEmail = await User.findOne({ email });

      if (existingByEmail) {
        if (existingByEmail.role !== role) {
          return error(
            `This account is registered as ${existingByEmail.role}. Please use the ${existingByEmail.role} login.`,
            403
          );
        }

        if (existingByEmail.googleId && existingByEmail.googleId !== googleId) {
          return error(
            "This email is already linked to a different Google account.",
            409
          );
        }

        // Link verified Google account while preserving existing MongoDB role
        existingByEmail.googleId = googleId;
        existingByEmail.emailVerified = true;
        if (!existingByEmail.photo && picture) {
          existingByEmail.photo = picture;
        }
        await existingByEmail.save();
        user = existingByEmail;
      } else {
        // Prevent unauthorized users from registering themselves as doctors
        if (role === "doctor" && !getAuthorizedDoctorEmails().has(email)) {
          return error(
            "This Google account is not authorized for doctor registration. Please contact an administrator or sign in as a patient.",
            403
          );
        }

        const photoUrl =
          picture ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(
            name
          )}&size=200&background=315F55&color=fff&bold=true`;

        user = await User.create({
          name,
          email,
          phone: "",
          role,
          photo: photoUrl,
          googleId,
          authProvider: "google",
          emailVerified: true,
        });
      }
    }

    if (user.role === "doctor") {
      const existingProfile = await DoctorProfile.findOne({ userId: user._id });
      if (!existingProfile) {
        await DoctorProfile.create({
          userId: user._id,
          image: user.photo || picture || "",
        });
      }
    }

    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const res = success({ user: formatUser(user), token });
    return setAuthCookie(res, token);
  } catch (err) {
    console.error("Google auth error:", err);
    return error("Google authentication failed", 500);
  }
}
