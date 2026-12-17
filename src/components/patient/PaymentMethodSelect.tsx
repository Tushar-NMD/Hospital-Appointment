
"use client";

import { Banknote, Smartphone } from "lucide-react";
import { PaymentMethod } from "@/types";
import { cn, formatCurrency } from "@/lib/utils";

interface PaymentMethodSelectProps {
  value: PaymentMethod | "";
  onChange: (method: PaymentMethod) => void;
  fee: number;
}

const methods: {
  id: PaymentMethod;
  label: string;
  description: string;
  icon: typeof Banknote;
}[] = [
  {
    id: "cash",
    label: "Cash on Visit",
    description: "Pay at the clinic on appointment day",
    icon: Banknote,
  },
  {
    id: "upi",
    label: "UPI",
    description: "Pay via UPI — doctor will confirm receipt",
    icon: Smartphone,
  },
];

export default function PaymentMethodSelect({
  value,
  onChange,
  fee,
}: PaymentMethodSelectProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#172D35] mb-1.5">
        Payment Method <span className="text-red-500">*</span>
      </label>

      <p className="text-sm text-[#75827B] mb-3">
        Consultation fee:{" "}
        <span className="font-semibold text-[#315F55]">
          {formatCurrency(fee)}
        </span>
      </p>

      <div className="grid grid-cols-1 gap-2">
        {methods.map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => onChange(method.id)}
            className={cn(
              "flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-200",
              value === method.id
                ? "border-[#315F55] bg-[#E8EFEB] ring-1 ring-[#315F55]"
                : "border-[#DCE5DF] hover:border-[#4D8276] hover:bg-[#F7F8F4] bg-white"
            )}
          >
            <div
              className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                value === method.id
                  ? "bg-[#315F55] text-white"
                  : "bg-[#E8EFEB] text-[#315F55]"
              )}
            >
              <method.icon className="w-5 h-5" />
            </div>

            <div className="min-w-0">
              <p className="font-semibold text-[#172D35] text-sm">
                {method.label}
              </p>

              <p className="text-xs text-[#75827B]">
                {method.description}
              </p>
            </div>

            {value === method.id && (
              <div className="ml-auto shrink-0">
                <div className="w-5 h-5 rounded-full bg-[#315F55] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
