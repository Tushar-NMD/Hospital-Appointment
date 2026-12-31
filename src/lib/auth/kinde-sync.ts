import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { connectDB } from "@/lib/db/connect";
import { User, IUser } from "@/models/User";
import { DoctorProfile, IDoctorProfile } from "@/models/DoctorProfile";

export type KindeSyncResult =
  | {
      ok: true;
      user: IUser;
      doctorProfile: IDoctorProfile | null;
    }
  | {
      ok: false;
      status: number;
      message: string;
    };

function getAuthorizedDoctorEmails(): Set<string> {
  const raw = process.env.AUTHORIZED_DOCTOR_EMAILS || "";
  return new Set(
    raw
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean)
  );
}

/**
 * Verifies the Kinde server session and synchronizes the user with MongoDB.
 * Role assignment is strictly server-controlled (MongoDB record, Kinde RBAC
 * role claim, or server-side AUTHORIZED_DOCTOR_EMAILS) — never client input.
 */
export async function syncKindeUser(): Promise<KindeSyncResult> {
  try {
    const session = getKindeServerSession();
    const kindeUser = await session.getUser();

    if (!kindeUser || !kindeUser.id || !kindeUser.email) {
      return {
        ok: false,
        status: 401,
        message: "Not authenticated with Kinde",
      };
    }

    let idToken = null;
    try {
      idToken = await session.getIdToken();
    } catch {
      idToken = null;
    }

    if (idToken && idToken.email_verified === false) {
      return {
        ok: false,
        status: 403,
        message: "Please verify your email address before continuing",
      };
    }

    let hasKindeDoctorRole = false;
    try {
      const roles = (await session.getRoles()) ?? [];
      hasKindeDoctorRole = roles.some(
        (r) =>
          r.key?.toLowerCase() === "doctor" ||
          r.name?.toLowerCase() === "doctor"
      );
    } catch {
      hasKindeDoctorRole = false;
    }

    await connectDB();

    const kindeId = kindeUser.id;
    const email = kindeUser.email.toLowerCase().trim();
    const fullName =
      [kindeUser.given_name, kindeUser.family_name]
        .filter(Boolean)
        .join(" ")
        .trim() ||
      idToken?.name?.trim() ||
      email.split("@")[0];
    const picture =
      kindeUser.picture?.trim() || idToken?.picture?.trim() || "";
    const phoneNumber =
      kindeUser.phone_number?.trim() || idToken?.phone_number?.trim() || "";

    const isAuthorizedDoctor =
      hasKindeDoctorRole || getAuthorizedDoctorEmails().has(email);

    let user = await User.findOne({ kindeId });

    if (user) {
      let dirty = false;
      if (!user.photo && picture) {
        user.photo = picture;
        dirty = true;
      }
      if (!user.phone && phoneNumber) {
        user.phone = phoneNumber;
        dirty = true;
      }
      if (!user.emailVerified) {
        user.emailVerified = true;
        dirty = true;
      }
      if (dirty) {
        await user.save();
      }
    } else {
      const existingByEmail = await User.findOne({ email }).select("+password");

      if (existingByEmail) {
        if (existingByEmail.kindeId && existingByEmail.kindeId !== kindeId) {
          return {
            ok: false,
            status: 409,
            message:
              "This email is already linked to a different Kinde account.",
          };
        }

        // Preserve existing MongoDB role (e.g. seeded or pre-registered doctors)
        existingByEmail.kindeId = kindeId;
        existingByEmail.emailVerified = true;
        if (!existingByEmail.photo && picture) {
          existingByEmail.photo = picture;
        }
        if (!existingByEmail.phone && phoneNumber) {
          existingByEmail.phone = phoneNumber;
        }
        await existingByEmail.save();
        user = existingByEmail;
      } else {
        const defaultPhoto =
          picture ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(
            fullName
          )}&size=200&background=315F55&color=fff&bold=true`;

        const assignedRole: "patient" | "doctor" = isAuthorizedDoctor
          ? "doctor"
          : "patient";

        user = await User.create({
          name: fullName,
          email,
          phone: phoneNumber,
          role: assignedRole,
          photo: defaultPhoto,
          kindeId,
          authProvider: "kinde",
          emailVerified: true,
        });
      }
    }

    let doctorProfile: IDoctorProfile | null = null;
    if (user.role === "doctor") {
      doctorProfile = await DoctorProfile.findOne({ userId: user._id });
      if (!doctorProfile) {
        doctorProfile = await DoctorProfile.create({
          userId: user._id,
          image: user.photo || picture || "",
        });
      }
    }

    return { ok: true, user, doctorProfile };
  } catch (err) {
    console.error("Kinde user sync error:", err);
    return {
      ok: false,
      status: 500,
      message: "Failed to synchronize authenticated user",
    };
  }
}
