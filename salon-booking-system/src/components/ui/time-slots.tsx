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
      <div className="text-center py-8 text-gray-500">
        No available time slots for this date.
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
          className={`py-2 px-3 text-sm rounded-lg border transition-colors ${
            selectedSlot === slot.startTime
              ? "bg-primary-600 text-white border-primary-600"
              : slot.available
              ? "border-gray-200 hover:border-primary-300 hover:bg-primary-50"
              : "border-gray-100 text-gray-300 cursor-not-allowed bg-gray-50"
          }`}
        >
          {slot.startTime}
        </button>
      ))}
    </div>
  );
}
