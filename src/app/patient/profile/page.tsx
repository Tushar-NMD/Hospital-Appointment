
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Save, Mail, Phone, Calendar } from "lucide-react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import PhotoUpload from "@/components/ui/PhotoUpload";
import Card from "@/components/ui/Card";
import { useApp } from "@/context/AppContext";
import { formatDate } from "@/lib/utils";

export default function PatientProfilePage() {
  const { user, updatePatientProfile } = useApp();
  const [form, setForm] = useState({ name: "", phone: "", photo: "" });
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name,
        phone: user.phone,
        photo: user.photo || "",
      });
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;

    if (!form.name || !form.phone) {
      setError("Please fill in all required fields");
      return;
    }

    if (!form.photo) {
      setError("Please upload your profile photo");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const result = await updatePatientProfile({
        name: form.name,
        phone: form.phone,
        photo: form.photo,
      });

      if (result.success) {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      } else {
        setError(result.message);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ProtectedRoute allowedRole="patient">
      <div className="min-h-screen bg-[#F0F4F0] pt-24 pb-12">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#E1EBE4] rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-[#315F55]" />
              </div>

              <h1 className="font-display text-3xl font-bold text-[#315F55]">
                My Profile
              </h1>
            </div>

            <p className="text-[#526E64]">
              View and update your personal information and photo.
            </p>
          </motion.div>

          {/* Profile Card */}
          <Card className="!w-full !border !border-[#DCE8E1] !bg-[#F0F4F0] p-6 sm:p-8 space-y-6">

            {/* Profile Photo */}
            <PhotoUpload
              value={form.photo}
              name={form.name || user?.name || "Patient"}
              onChange={(photo) => setForm({ ...form, photo })}
              onClear={() => setForm({ ...form, photo: "" })}
              required
            />

            {/* Full Name */}
            <Input
              id="name"
              label="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            {/* Phone Number */}
            <Input
              id="phone"
              label="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />

            {/* Account Information */}
            <div className="space-y-3 pt-4 border-t border-[#DCE8E1]">

              <div className="flex items-center gap-3 text-sm text-[#526E64]">
                <Mail className="w-4 h-4 text-[#6B9B89]" />
                <span>{user?.email}</span>
              </div>

              {user?.createdAt && (
                <div className="flex items-center gap-3 text-sm text-[#526E64]">
                  <Calendar className="w-4 h-4 text-[#6B9B89]" />
                  <span>
                    Member since {formatDate(user.createdAt.split("T")[0])}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-3 text-sm text-[#526E64]">
                <Phone className="w-4 h-4 text-[#6B9B89]" />
                <span className="capitalize">{user?.role}</span>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-xl border border-red-200 bg-red-50 text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* Save Profile Button */}
            <Button
              className="w-full !bg-[#315F55] hover:!bg-[#264C43] !text-white !border-[#315F55] disabled:!bg-[#9AA69F]"
              size="lg"
              onClick={handleSave}
              disabled={saving}
            >
              <Save className="w-5 h-5" />
              {saved
                ? "Profile Saved!"
                : saving
                ? "Saving..."
                : "Save Profile"}
            </Button>

          </Card>
        </div>
      </div>
    </ProtectedRoute>
  );
}
