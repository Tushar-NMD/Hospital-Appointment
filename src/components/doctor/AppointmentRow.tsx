
"use client";

import { useState } from "react";
import {
  User,
  Phone,
  Mail,
  Clock,
  Hash,
  ChevronDown,
  ChevronUp,
  IndianRupee,
  CreditCard,
  AlertTriangle,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Avatar from "@/components/ui/Avatar";
import { useApp } from "@/context/AppContext";
import { Appointment, AppointmentStatus } from "@/types";
import {
  formatCurrency,
  getPaymentMethodLabel,
  getPaymentStatusColor,
  getPaymentStatusLabel,
  getStatusColor,
  getStatusLabel,
} from "@/lib/utils";

interface AppointmentRowProps {
  appointment: Appointment;
  onRefresh: () => void;
}

const statusActions: Record<
  AppointmentStatus,
  { next?: AppointmentStatus; label?: string }[]
> = {
  waiting: [
    { next: "confirmed", label: "Confirm" },
    { next: "cancelled", label: "Cancel" },
  ],
  confirmed: [
    { next: "in-progress", label: "Start Treatment" },
    { next: "cancelled", label: "Cancel" },
  ],
  "in-progress": [{ next: "completed", label: "Mark Completed" }],
  completed: [],
  cancelled: [],
};

export default function AppointmentRow({
  appointment,
  onRefresh,
}: AppointmentRowProps) {
  const { updateAppointmentStatus, updatePaymentStatus, reviewCancelRequest } =
    useApp();

  const [expanded, setExpanded] = useState(
    appointment.cancelRequest?.status === "pending"
  );
  const [updating, setUpdating] = useState(false);

  const actions = statusActions[appointment.status];
  const hasPendingCancel = appointment.cancelRequest?.status === "pending";

  const handleStatus = async (status: AppointmentStatus) => {
    setUpdating(true);
    await updateAppointmentStatus(appointment.id, status);
    onRefresh();
    setUpdating(false);
  };

  const handlePayment = async () => {
    setUpdating(true);
    await updatePaymentStatus(appointment.id, "paid");
    onRefresh();
    setUpdating(false);
  };

  const handleCancelReview = async (action: "approve" | "reject") => {
    setUpdating(true);
    await reviewCancelRequest(appointment.id, action);
    onRefresh();
    setUpdating(false);
  };

  return (
    <Card
      className={`overflow-hidden !border-[#DCE8E1] ${
        hasPendingCancel ? "ring-2 ring-[#C6A45B]" : ""
      }`}
    >
      <div
        className="p-4 flex items-center gap-4 cursor-pointer hover:bg-[#F0F4F0] transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <Avatar
          src={appointment.patientPhoto}
          name={appointment.patientName}
          size="md"
          className="rounded-xl"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-[#243D35]">
              {appointment.patientName}
            </h3>

            <Badge className={getStatusColor(appointment.status)}>
              {getStatusLabel(appointment.status)}
            </Badge>

            <Badge className={getPaymentStatusColor(appointment.paymentStatus)}>
              {getPaymentStatusLabel(appointment.paymentStatus)}
            </Badge>

            {hasPendingCancel && (
              <Badge className="!bg-[#F3EEDC] !text-[#80672F] !border-[#E5D8B5]">
                Cancel Requested
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-4 text-sm text-[#6B8278] mt-1 flex-wrap">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {appointment.timeSlot}
            </span>

            <span className="flex items-center gap-1">
              <Hash className="w-3.5 h-3.5" />
              Token #{appointment.serialNumber}
            </span>

            <span className="flex items-center gap-1">
              <IndianRupee className="w-3.5 h-3.5" />
              {formatCurrency(appointment.consultationFee)}
            </span>
          </div>
        </div>

        {expanded ? (
          <ChevronUp className="w-5 h-5 text-[#6B8278]" />
        ) : (
          <ChevronDown className="w-5 h-5 text-[#6B8278]" />
        )}
      </div>

      {expanded && (
        <div className="px-4 pb-4 border-t border-[#DCE8E1] pt-4 space-y-4">
          {hasPendingCancel && appointment.cancelRequest && (
            <div className="bg-[#F3EEDC] border border-[#E5D8B5] rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-[#80672F] font-medium text-sm">
                <AlertTriangle className="w-4 h-4" />
                Patient Cancel Request
              </div>

              <p className="text-sm text-[#65552F] bg-white/60 rounded-lg p-3">
                {appointment.cancelRequest.message}
              </p>

              <p className="text-xs text-[#927A40]">
                Requested on{" "}
                {new Date(
                  appointment.cancelRequest.requestedAt
                ).toLocaleString("en-IN")}
              </p>

              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="danger"
                  disabled={updating}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCancelReview("approve");
                  }}
                >
                  Approve Cancellation
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  className="!border-[#6B9B89] !text-[#315F55] hover:!bg-[#E1EBE4]"
                  disabled={updating}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCancelReview("reject");
                  }}
                >
                  Reject Request
                </Button>
              </div>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 text-[#526E64]">
              <User className="w-4 h-4 text-[#6B9B89]" />
              {appointment.patientName}
            </div>

            <div className="flex items-center gap-2 text-[#526E64]">
              <Phone className="w-4 h-4 text-[#6B9B89]" />
              {appointment.patientPhone}
            </div>

            <div className="flex items-center gap-2 text-[#526E64] sm:col-span-2">
              <Mail className="w-4 h-4 text-[#6B9B89]" />
              {appointment.patientEmail}
            </div>
          </div>

          <div className="bg-[#E8EFEB] border border-[#DCE8E1] rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium text-[#315F55]">
              <CreditCard className="w-4 h-4" />
              Payment Details
            </div>

            <div className="grid sm:grid-cols-2 gap-2 text-sm">
              <div className="text-[#526E64]">
                <span className="text-[#6B8278]">Amount: </span>
                <span className="font-semibold text-[#243D35]">
                  {formatCurrency(appointment.consultationFee)}
                </span>
              </div>

              <div className="text-[#526E64]">
                <span className="text-[#6B8278]">Method: </span>
                <span className="font-medium">
                  {getPaymentMethodLabel(appointment.paymentMethod)}
                </span>
              </div>

              <div className="text-[#526E64]">
                <span className="text-[#6B8278]">Status: </span>
                <Badge className={getPaymentStatusColor(appointment.paymentStatus)}>
                  {getPaymentStatusLabel(appointment.paymentStatus)}
                </Badge>
              </div>
            </div>

            {appointment.paymentStatus === "pending" &&
              appointment.status !== "cancelled" && (
                <Button
                  size="sm"
                  variant="secondary"
                  className="mt-2 !bg-[#315F55] hover:!bg-[#264C43] !text-white !border-[#315F55]"
                  disabled={updating}
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePayment();
                  }}
                >
                  Mark Payment as Received
                </Button>
              )}
          </div>

          {appointment.symptoms && (
            <div className="bg-[#F0F4F0] border border-[#DCE8E1] rounded-xl p-3 text-sm">
              <span className="font-medium text-[#315F55]">Symptoms: </span>
              <span className="text-[#526E64]">
                {appointment.symptoms}
              </span>
            </div>
          )}

          {actions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {actions.map((action) => (
                <Button
                  key={action.next}
                  size="sm"
                  disabled={updating}
                  variant={
                    action.next === "cancelled"
                      ? "danger"
                      : action.next === "completed"
                      ? "secondary"
                      : "primary"
                  }
                  className={
                    action.next === "cancelled"
                      ? ""
                      : "!bg-[#315F55] hover:!bg-[#264C43] !text-white !border-[#315F55]"
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    if (action.next) handleStatus(action.next);
                  }}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
