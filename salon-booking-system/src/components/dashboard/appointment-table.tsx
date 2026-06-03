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
    const colors: Record<string, string> = {
      scheduled: "bg-blue-100 text-blue-700",
      completed: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
      no_show: "bg-yellow-100 text-yellow-700",
    };
    return colors[status] || "bg-gray-100 text-gray-700";
  };

  if (appointments.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No appointments found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-medium text-gray-600">
              Date & Time
            </th>
            <th className="text-left py-3 px-4 font-medium text-gray-600">
              Customer
            </th>
            <th className="text-left py-3 px-4 font-medium text-gray-600">
              Service
            </th>
            <th className="text-left py-3 px-4 font-medium text-gray-600">
              Staff
            </th>
            <th className="text-left py-3 px-4 font-medium text-gray-600">
              Status
            </th>
            <th className="text-left py-3 px-4 font-medium text-gray-600">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((apt) => (
            <tr key={apt.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-4">
                {format(new Date(apt.appointmentDateTime), "MMM d, yyyy h:mm a")}
              </td>
              <td className="py-3 px-4">
                <div>{apt.customer?.name}</div>
                <div className="text-xs text-gray-400">
                  {apt.customer?.phone}
                </div>
              </td>
              <td className="py-3 px-4">{apt.service?.name}</td>
              <td className="py-3 px-4">{apt.staff?.name}</td>
              <td className="py-3 px-4">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(apt.status)}`}
                >
                  {apt.status}
                </span>
              </td>
              <td className="py-3 px-4">
                {apt.status === "scheduled" && onCancel && (
                  <button
                    onClick={() => onCancel(apt.id)}
                    className="text-red-500 hover:text-red-700 text-xs font-medium"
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
  );
}
