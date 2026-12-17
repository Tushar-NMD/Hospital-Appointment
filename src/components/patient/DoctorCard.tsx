
"use client";

import Link from "next/link";
import {
  Star,
  MapPin,
  Clock,
  IndianRupee,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Avatar from "@/components/ui/Avatar";
import { User, DoctorProfile } from "@/types";

interface DoctorCardProps {
  user: User;
  profile: DoctorProfile;
}

export default function DoctorCard({ user, profile }: DoctorCardProps) {
  const photo = user.photo || profile.image;
  const availableDays = profile.availableDays || [];

  return (
    <Card
      hover
      className="group h-full overflow-hidden rounded-2xl border border-[#E3E9E4] bg-transparent shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B5C9BF] hover:shadow-lg"
    >
      <div className="p-6">
        {/* Doctor Info */}
        <div className="flex items-start gap-4">
          <div className="shrink-0 rounded-2xl bg-[#E8EFEB] p-1">
            <Avatar src={photo} name={user.name} size="lg" />
          </div>

          <div className="min-w-0 flex-1 pt-1">
            <h3 className="truncate font-display text-lg font-bold text-[#172D35]">
              {user.name}
            </h3>

            <p className="mt-1 text-sm font-medium text-[#4D8276]">
              {profile.specialization}
            </p>

            <div className="mt-2 flex items-center gap-1.5">
              <Star
                size={15}
                className="fill-[#D9A441] text-[#D9A441]"
              />
              <span className="text-sm font-semibold text-[#172D35]">
                {Number(profile.rating || 0).toFixed(1)}
              </span>
              <span className="text-xs text-[#75827B]">
                ({profile.totalPatients || 0}+ patients)
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-5 h-px bg-[#E3E9E4]" />

        {/* Doctor Details */}
        <div className="space-y-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8EFEB] text-[#315F55]">
              <MapPin size={17} />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-[#9AA69F]">Hospital</p>
              <p className="truncate text-sm font-medium text-[#172D35]">
                {profile.hospital || "Not specified"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8EFEB] text-[#315F55]">
              <Clock size={17} />
            </div>

            <div>
              <p className="text-xs text-[#9AA69F]">Experience</p>
              <p className="text-sm font-medium text-[#172D35]">
                {profile.experience} years
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8EFEB] text-[#315F55]">
              <IndianRupee size={17} />
            </div>

            <div>
              <p className="text-xs text-[#9AA69F]">Consultation Fee</p>
              <p className="text-sm font-semibold text-[#172D35]">
                ₹{profile.consultationFee}
              </p>
            </div>
          </div>
        </div>

        {/* Availability */}
        <div className="mt-5">
          <div className="mb-2 flex items-center gap-2">
            <CalendarDays size={15} className="text-[#4D8276]" />
            <span className="text-xs font-semibold text-[#172D35]">
              Available Days
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {availableDays.slice(0, 3).map((day) => (
              <span
                key={day}
                className="rounded-lg bg-[#E8EFEB] px-2.5 py-1 text-xs font-medium text-[#315F55]"
              >
                {day.slice(0, 3)}
              </span>
            ))}

            {availableDays.length > 3 && (
              <span className="rounded-lg bg-[#F0F1ED] px-2.5 py-1 text-xs font-medium text-[#75827B]">
                +{availableDays.length - 3} more
              </span>
            )}

            {availableDays.length === 0 && (
              <span className="text-xs text-[#9AA69F]">
                Schedule not available
              </span>
            )}
          </div>
        </div>

        {/* Booking Button */}
        <Link
          href={`/patient/doctors/${user.id}`}
          className="mt-6 block"
        >
         
          {/* <Button className="group/button flex w-full items-center justify-center gap-2 rounded-xl bg-[#315F55] py-3 font-semibold text-white transition-all duration-300 hover:bg-[#264C43]"> */}
            <Button className="!bg-[#315F55] !text-white hover:!bg-[#264C43] group/button flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold transition-all duration-300">
            View Profile & Book
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
            />
          </Button>
        </Link>
      </div>
    </Card>
  );
}
