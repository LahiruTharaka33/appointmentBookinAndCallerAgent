"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import AppointmentTable from "@/components/dashboard/appointment-table";
import { Appointment } from "@/types";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [dateFilter, setDateFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const fetchAppointments = useCallback(() => {
    const params = new URLSearchParams();
    if (dateFilter) params.set("date", dateFilter);
    if (statusFilter) params.set("status", statusFilter);

    fetch(`/api/appointments?${params}`)
      .then((r) => r.json())
      .then((d) => d.success && setAppointments(d.data));
  }, [dateFilter, statusFilter]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const handleCancel = async (id: string) => {
    if (!confirm("Are you sure you want to cancel this appointment?")) return;
    const res = await fetch(`/api/appointments/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.success) fetchAppointments();
  };

  return (
    <div className="min-h-screen bg-surface-50">
      <nav className="sticky top-0 z-50 glass border-b border-surface-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-14 items-center">
            <Link href="/" className="text-lg font-bold gradient-text">
              Glamour Studio
            </Link>
            <div className="hidden sm:flex items-center gap-6">
              <Link href="/dashboard" className="nav-link">Dashboard</Link>
              <Link href="/dashboard/appointments" className="nav-link-active">Appointments</Link>
              <Link href="/dashboard/services" className="nav-link">Services</Link>
              <Link href="/dashboard/staff" className="nav-link">Staff</Link>
            </div>
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="sm:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-surface-100"
            >
              <svg className="w-5 h-5 text-surface-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileNavOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {mobileNavOpen && (
          <div className="sm:hidden border-t border-surface-100 bg-white px-4 py-3 space-y-1 animate-fade-in">
            <Link href="/dashboard" className="block py-2 px-3 rounded-lg text-sm font-medium text-surface-700 hover:bg-surface-50">Dashboard</Link>
            <Link href="/dashboard/appointments" className="block py-2 px-3 rounded-lg text-sm font-medium text-primary-600 bg-primary-50">Appointments</Link>
            <Link href="/dashboard/services" className="block py-2 px-3 rounded-lg text-sm font-medium text-surface-700 hover:bg-surface-50">Services</Link>
            <Link href="/dashboard/staff" className="block py-2 px-3 rounded-lg text-sm font-medium text-surface-700 hover:bg-surface-50">Staff</Link>
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <h2 className="section-title mb-6">Appointments</h2>

        <div className="card mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="label">Date</label>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="input"
              />
            </div>
            <div className="flex-1">
              <label className="label">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="input"
              >
                <option value="">All</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="no_show">No Show</option>
              </select>
            </div>
          </div>
        </div>

        <div className="card">
          <AppointmentTable
            appointments={appointments}
            onCancel={handleCancel}
          />
        </div>
      </main>
    </div>
  );
}
