"use client";

import { Appointment } from "@/types";
import { format } from "date-fns";

interface AppointmentTableProps {
  appointments: Appointment[];
  onCancel?: (id: string) => void;
}

export default function AppointmentTable({
  appointments,
  onCancel,
}: AppointmentTableProps) {
  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      scheduled: "bg-blue-50 text-blue-700 border border-blue-100",
      completed: "bg-green-50 text-green-700 border border-green-100",
      cancelled: "bg-red-50 text-red-700 border border-red-100",
      no_show: "bg-yellow-50 text-yellow-700 border border-yellow-100",
    };
    return styles[status] || "bg-surface-100 text-surface-700";
  };

  if (appointments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-surface-400">
        <svg className="w-12 h-12 mb-3 text-surface-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span className="text-sm font-medium">No appointments found</span>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface-100">
              <th className="text-left py-3 px-4 font-semibold text-surface-500 text-xs uppercase tracking-wider">
                Date & Time
              </th>
              <th className="text-left py-3 px-4 font-semibold text-surface-500 text-xs uppercase tracking-wider">
                Customer
              </th>
              <th className="text-left py-3 px-4 font-semibold text-surface-500 text-xs uppercase tracking-wider">
                Service
              </th>
              <th className="text-left py-3 px-4 font-semibold text-surface-500 text-xs uppercase tracking-wider">
                Staff
              </th>
              <th className="text-left py-3 px-4 font-semibold text-surface-500 text-xs uppercase tracking-wider">
                Status
              </th>
              <th className="text-left py-3 px-4 font-semibold text-surface-500 text-xs uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((apt) => (
              <tr key={apt.id} className="border-b border-surface-50 hover:bg-surface-50/50 transition-colors">
                <td className="py-3 px-4 font-medium text-surface-900">
                  {format(new Date(apt.appointmentDateTime), "MMM d, yyyy")}
                  <div className="text-xs text-surface-400 mt-0.5">
                    {format(new Date(apt.appointmentDateTime), "h:mm a")}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="font-medium text-surface-900">{apt.customer?.name}</div>
                  <div className="text-xs text-surface-400">{apt.customer?.phone}</div>
                </td>
                <td className="py-3 px-4 text-surface-700">{apt.service?.name}</td>
                <td className="py-3 px-4 text-surface-700">{apt.staff?.name}</td>
                <td className="py-3 px-4">
                  <span className={`badge ${getStatusBadge(apt.status)}`}>
                    {apt.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  {apt.status === "scheduled" && onCancel && (
                    <button
                      onClick={() => onCancel(apt.id)}
                      className="text-red-500 hover:text-red-700 text-xs font-semibold hover:bg-red-50 px-2 py-1 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List */}
      <div className="md:hidden space-y-3">
        {appointments.map((apt) => (
          <div key={apt.id} className="p-4 bg-surface-50 rounded-xl border border-surface-100">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-semibold text-surface-900">{apt.customer?.name}</p>
                <p className="text-xs text-surface-400">{apt.customer?.phone}</p>
              </div>
              <span className={`badge text-[10px] ${getStatusBadge(apt.status)}`}>
                {apt.status}
              </span>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-surface-600 mt-2">
              <span>{apt.service?.name}</span>
              <span>{apt.staff?.name}</span>
            </div>
            <div className="flex justify-between items-center mt-3 pt-2 border-t border-surface-200">
              <span className="text-xs font-medium text-surface-700">
                {format(new Date(apt.appointmentDateTime), "MMM d, h:mm a")}
              </span>
              {apt.status === "scheduled" && onCancel && (
                <button
                  onClick={() => onCancel(apt.id)}
                  className="text-red-500 text-xs font-semibold"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
