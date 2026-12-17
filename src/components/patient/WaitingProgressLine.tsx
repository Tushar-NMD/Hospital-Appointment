
"use client";

import { motion } from "framer-motion";
import { Activity, Users } from "lucide-react";
import { QueueInfo, AppointmentStatus } from "@/types";

const STEPS: { key: AppointmentStatus; label: string }[] = [
  { key: "waiting", label: "Waiting" },
  { key: "confirmed", label: "Confirmed" },
  { key: "in-progress", label: "In Treatment" },
  { key: "completed", label: "Done" },
];

const STATUS_INDEX: Record<string, number> = {
  waiting: 0,
  confirmed: 1,
  "in-progress": 2,
  completed: 3,
};

interface WaitingProgressLineProps {
  status: AppointmentStatus;
  queueInfo: QueueInfo;
}

export default function WaitingProgressLine({
  status,
  queueInfo,
}: WaitingProgressLineProps) {
  const activeStep = STATUS_INDEX[status] ?? 0;

  const lineProgress =
    status === "in-progress"
      ? 75
      : status === "confirmed"
      ? 50
      : status === "completed"
      ? 100
      : queueInfo.progressPercent;

  return (
    // <div className="w-full max-w-xl rounded-2xl border border-[#DCE8E1] bg-[#F0F4F0] p-4 sm:p-5">
    <div className="w-full rounded-2xl border border-[#DCE8E1] bg-[#F0F4F0] p-4 sm:p-5">

      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#315F55]">
          <Activity size={17} className="animate-pulse text-[#4D8276]" />
          Live Queue Update
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-[#E1EBE4] px-3 py-1.5 text-xs font-semibold text-[#315F55]">
          <Users size={14} />

          {queueInfo.ahead === 0
            ? "You're next!"
            : `${queueInfo.ahead} patient${queueInfo.ahead > 1 ? "s" : ""} ahead`}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative mb-5 h-2 overflow-hidden rounded-full bg-[#DCE5DE]">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#315F55] to-[#6B9B89]"
          initial={{ width: 0 }}
          animate={{
            width: `${Math.min(100, Math.max(0, lineProgress))}%`,
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />

        <motion.div
          className="absolute bottom-0 top-0 w-8 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          animate={{ left: ["-10%", "110%"] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Steps */}
      <div className="relative flex justify-between">
        <div className="absolute left-0 right-0 top-3 h-0.5 bg-[#DCE5DE]" />

        {STEPS.map((step, index) => {
          const isActive = index <= activeStep;
          const isCurrent = index === activeStep;

          return (
            <div
              key={step.key}
              className="relative z-10 flex flex-col items-center"
            >
              <motion.div
                className={`flex h-6 w-6 items-center justify-center rounded-full border-2 text-[10px] font-bold transition-colors ${
                  isActive
                    ? "border-[#315F55] bg-[#315F55] text-white"
                    : "border-[#C8D5CD] bg-[#F7F6F2] text-[#9AA69F]"
                }`}
                animate={isCurrent ? { scale: [1, 1.12, 1] } : {}}
                transition={{
                  duration: 1.5,
                  repeat: isCurrent ? Infinity : 0,
                }}
              >
                {index + 1}
              </motion.div>

              <span
                className={`mt-2 text-[10px] font-medium sm:text-xs ${
                  isCurrent
                    ? "text-[#315F55] font-bold"
                    : isActive
                    ? "text-[#526E64]"
                    : "text-[#9AA69F]"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Queue Information */}
      <div className="mt-4 rounded-xl border border-[#DCE8E1] bg-[#E8EFEB] px-3 py-2.5 text-center">
        <p className="text-xs leading-5 text-[#526E64]">
          <span className="font-semibold text-[#315F55]">
            Token #{queueInfo.position}
          </span>

          {" · "}Now serving{" "}

          <span className="font-semibold text-[#315F55]">
            #{queueInfo.currentServing}
          </span>

          {queueInfo.nowServingName
            ? ` (${queueInfo.nowServingName})`
            : ""}

          {" · "}

          <span className="font-semibold text-[#315F55]">
            {queueInfo.total}
          </span>{" "}
          in queue today
        </p>
      </div>
    </div>
  );
}
