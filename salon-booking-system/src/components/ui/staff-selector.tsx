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
    <div className="space-y-3">
      <button
        onClick={() => onStaffSelect(null)}
        className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
          selectedStaffId === null
            ? "border-primary-500 bg-primary-50 ring-2 ring-primary-500/20"
            : "border-surface-200 hover:border-primary-200 hover:bg-surface-50"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-surface-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-surface-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <span className="font-semibold text-surface-900">No preference</span>
            <p className="text-sm text-surface-500">Any available stylist</p>
          </div>
        </div>
      </button>
      {staff.map((member) => (
        <button
          key={member.id}
          onClick={() => onStaffSelect(member.id)}
          className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
            selectedStaffId === member.id
              ? "border-primary-500 bg-primary-50 ring-2 ring-primary-500/20"
              : "border-surface-200 hover:border-primary-200 hover:bg-surface-50"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              {member.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <span className="font-semibold text-surface-900">{member.name}</span>
              {member.specialization && (
                <p className="text-sm text-surface-500">{member.specialization}</p>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
