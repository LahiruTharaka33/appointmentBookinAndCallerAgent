"use client";

import { TimeSlot } from "@/types";

interface TimeSlotsProps {
  slots: TimeSlot[];
  selectedSlot: string | null;
  onSlotSelect: (startTime: string) => void;
}

export default function TimeSlots({
  slots,
  selectedSlot,
  onSlotSelect,
}: TimeSlotsProps) {
  const availableSlots = slots.filter((s) => s.available);

  if (availableSlots.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-surface-400">
        <svg className="w-10 h-10 mb-3 text-surface-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="text-sm font-medium">No available slots</span>
        <span className="text-xs mt-1">Try another date</span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
      {slots.map((slot) => (
        <button
          key={slot.startTime}
          onClick={() => slot.available && onSlotSelect(slot.startTime)}
          disabled={!slot.available}
          className={`py-2.5 px-3 text-sm font-medium rounded-xl border-2 transition-all duration-200 ${
            selectedSlot === slot.startTime
              ? "bg-primary-600 text-white border-primary-600 shadow-sm"
              : slot.available
              ? "border-surface-200 text-surface-700 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700"
              : "border-surface-100 text-surface-300 cursor-not-allowed bg-surface-50"
          }`}
        >
          {slot.startTime}
        </button>
      ))}
    </div>
  );
}
