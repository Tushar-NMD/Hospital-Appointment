import { formatUser } from "@/models/User";
import { formatDoctorProfile } from "@/models/DoctorProfile";
import { signToken } from "@/lib/auth/jwt";
import { syncKindeUser } from "@/lib/auth/kinde-sync";
import { success, error } from "@/lib/api/response";
import { setAuthCookie } from "@/lib/api/cookies";

export async function POST() {
  const synced = await syncKindeUser();
  if (!synced.ok) {
    return error(synced.message, synced.status);
  }

  const { user, doctorProfile } = synced;

  const token = signToken({
    userId: user._id.toString(),
    email: user.email,
    role: user.role,
  });

  const payload: Record<string, unknown> = {
    user: formatUser(user),
    token,
  };

  if (doctorProfile) {
    payload.doctorProfile = formatDoctorProfile(doctorProfile);
  }

  const res = success(payload);
  return setAuthCookie(res, token);
}
