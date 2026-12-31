import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  phone: string;
  role: "patient" | "doctor";
  photo?: string;
  googleId?: string;
  kindeId?: string;
  authProvider: "local" | "google" | "kinde";
  emailVerified: boolean;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: false, select: false },
    phone: { type: String, default: "", trim: true },
    role: { type: String, enum: ["patient", "doctor"], required: true },
    photo: { type: String },
    googleId: { type: String, unique: true, sparse: true },
    kindeId: { type: String, unique: true, sparse: true },
    authProvider: { type: String, enum: ["local", "google", "kinde"], default: "local" },
    emailVerified: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export const User: Model<IUser> =
  mongoose.models.User ?? mongoose.model<IUser>("User", UserSchema);

export function formatUser(user: IUser) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    photo: user.photo,
    authProvider: user.authProvider ?? "local",
    createdAt: user.createdAt.toISOString(),
  };
}
