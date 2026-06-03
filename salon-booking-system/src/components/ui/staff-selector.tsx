"use client";

import { Staff } from "@/types";

interface StaffSelectorProps {
  staff: Staff[];
  selectedStaffId: string | null;
  onStaffSelect: (staffId: string | null) => void;
}

export default function StaffSelector({
  staff,
  selectedStaffId,
  onStaffSelect,
}: StaffSelectorProps) {
  return (
    <div className="space-y-2">
      <button
        onClick={() => onStaffSelect(null)}
        className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
          selectedStaffId === null
            ? "border-primary-500 bg-primary-50"
            : "border-gray-200 hover:border-primary-200"
        }`}
      >
        <span className="font-medium">No preference</span>
        <p className="text-sm text-gray-500">Any available stylist</p>
      </button>
      {staff.map((member) => (
        <button
          key={member.id}
          onClick={() => onStaffSelect(member.id)}
          className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
            selectedStaffId === member.id
              ? "border-primary-500 bg-primary-50"
              : "border-gray-200 hover:border-primary-200"
          }`}
        >
          <span className="font-medium">{member.name}</span>
          {member.specialization && (
            <p className="text-sm text-gray-500">{member.specialization}</p>
          )}
        </button>
      ))}
    </div>
  );
}
