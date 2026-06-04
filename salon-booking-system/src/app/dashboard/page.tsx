"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import StatsCards from "@/components/dashboard/stats-cards";
import AppointmentTable from "@/components/dashboard/appointment-table";
import { Appointment } from "@/types";
import { format } from "date-fns";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    todayAppointments: 0,
    totalCustomers: 0,
    totalRevenue: 0,
    activeServices: 0,
  });
  const [todayAppointments, setTodayAppointments] = useState<Appointment[]>([]);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const today = format(new Date(), "yyyy-MM-dd");

    fetch(`/api/appointments?date=${today}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success) {
          setTodayAppointments(d.data);
          setStats((s) => ({ ...s, todayAppointments: d.data.length }));
        }
      });

    fetch("/api/customers")
      .then((r) => r.json())
      .then((d) => {
        if (d.success) setStats((s) => ({ ...s, totalCustomers: d.data.length }));
      });

    fetch("/api/services")
      .then((r) => r.json())
      .then((d) => {
        if (d.success) setStats((s) => ({ ...s, activeServices: d.data.length }));
      });
  }, []);

  return (
    <div className="min-h-screen bg-surface-50">
      <nav className="sticky top-0 z-50 glass border-b border-surface-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-14 items-center">
            <Link href="/" className="text-lg font-bold gradient-text">
              Glamour Studio
            </Link>
            {/* Desktop nav */}
            <div className="hidden sm:flex items-center gap-6">
              <Link href="/dashboard" className="nav-link-active">Dashboard</Link>
              <Link href="/dashboard/appointments" className="nav-link">Appointments</Link>
              <Link href="/dashboard/services" className="nav-link">Services</Link>
              <Link href="/dashboard/staff" className="nav-link">Staff</Link>
              <Link href="/booking" className="btn-primary text-sm py-2 px-4">Book Now</Link>
            </div>
            {/* Mobile hamburger */}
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
        {/* Mobile nav dropdown */}
        {mobileNavOpen && (
          <div className="sm:hidden border-t border-surface-100 bg-white px-4 py-3 space-y-1 animate-fade-in">
            <Link href="/dashboard" className="block py-2 px-3 rounded-lg text-sm font-medium text-primary-600 bg-primary-50">Dashboard</Link>
            <Link href="/dashboard/appointments" className="block py-2 px-3 rounded-lg text-sm font-medium text-surface-700 hover:bg-surface-50">Appointments</Link>
            <Link href="/dashboard/services" className="block py-2 px-3 rounded-lg text-sm font-medium text-surface-700 hover:bg-surface-50">Services</Link>
            <Link href="/dashboard/staff" className="block py-2 px-3 rounded-lg text-sm font-medium text-surface-700 hover:bg-surface-50">Staff</Link>
            <Link href="/booking" className="block py-2 px-3 rounded-lg text-sm font-medium text-primary-600 hover:bg-primary-50">Book Now</Link>
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <h2 className="section-title mb-6">Dashboard</h2>
        <StatsCards stats={stats} />

        <div className="mt-8">
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-surface-900">Today&apos;s Appointments</h3>
              <Link href="/dashboard/appointments" className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors">
                View All
              </Link>
            </div>
            <AppointmentTable appointments={todayAppointments} />
          </div>
        </div>
      </main>
    </div>
  );
}
