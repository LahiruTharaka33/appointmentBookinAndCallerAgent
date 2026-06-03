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
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="text-xl font-bold text-primary-700">
              Salon Admin
            </Link>
            <div className="flex gap-4">
              <Link href="/dashboard/appointments" className="text-sm text-gray-600 hover:text-primary-600">
                Appointments
              </Link>
              <Link href="/dashboard/services" className="text-sm text-gray-600 hover:text-primary-600">
                Services
              </Link>
              <Link href="/dashboard/staff" className="text-sm text-gray-600 hover:text-primary-600">
                Staff
              </Link>
              <Link href="/booking" className="btn-primary text-sm">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
        <StatsCards stats={stats} />

        <div className="mt-8">
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Today&apos;s Appointments</h3>
              <Link href="/dashboard/appointments" className="text-sm text-primary-600 hover:underline">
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
