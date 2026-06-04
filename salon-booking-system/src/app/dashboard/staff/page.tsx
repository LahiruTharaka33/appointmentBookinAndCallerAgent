"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Staff } from "@/types";

export default function StaffPage() {
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    phone: "",
    email: "",
    workingHours: {
      monday: { start: "09:00", end: "17:00" },
      tuesday: { start: "09:00", end: "17:00" },
      wednesday: { start: "09:00", end: "17:00" },
      thursday: { start: "09:00", end: "17:00" },
      friday: { start: "09:00", end: "17:00" },
      saturday: { start: "10:00", end: "16:00" },
      sunday: null as { start: string; end: string } | null,
    },
  });

  useEffect(() => {
    fetch("/api/staff?active=false")
      .then((r) => r.json())
      .then((d) => d.success && setStaffList(d.data));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/staff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    if (data.success) {
      setStaffList([...staffList, data.data]);
      setShowForm(false);
      setFormData({
        name: "",
        specialization: "",
        phone: "",
        email: "",
        workingHours: {
          monday: { start: "09:00", end: "17:00" },
          tuesday: { start: "09:00", end: "17:00" },
          wednesday: { start: "09:00", end: "17:00" },
          thursday: { start: "09:00", end: "17:00" },
          friday: { start: "09:00", end: "17:00" },
          saturday: { start: "10:00", end: "16:00" },
          sunday: null,
        },
      });
    }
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
              <Link href="/dashboard/appointments" className="nav-link">Appointments</Link>
              <Link href="/dashboard/services" className="nav-link">Services</Link>
              <Link href="/dashboard/staff" className="nav-link-active">Staff</Link>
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
            <Link href="/dashboard/appointments" className="block py-2 px-3 rounded-lg text-sm font-medium text-surface-700 hover:bg-surface-50">Appointments</Link>
            <Link href="/dashboard/services" className="block py-2 px-3 rounded-lg text-sm font-medium text-surface-700 hover:bg-surface-50">Services</Link>
            <Link href="/dashboard/staff" className="block py-2 px-3 rounded-lg text-sm font-medium text-primary-600 bg-primary-50">Staff</Link>
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="section-title">Staff</h2>
          <button onClick={() => setShowForm(!showForm)} className={showForm ? "btn-secondary" : "btn-primary"}>
            {showForm ? "Cancel" : "Add Staff"}
          </button>
        </div>

        {showForm && (
          <div className="card mb-6 animate-scale-in">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="label">Specialization</label>
                  <input
                    type="text"
                    value={formData.specialization}
                    onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                    className="input"
                    placeholder="e.g., Hair Coloring, Styling"
                  />
                </div>
                <div>
                  <label className="label">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="input"
                  />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input"
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary">
                Save Staff Member
              </button>
            </form>
          </div>
        )}

        <div className="grid gap-4">
          {staffList.map((member) => (
            <div key={member.id} className="card flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-semibold text-surface-900">{member.name}</h4>
                  {member.specialization && (
                    <p className="text-sm text-surface-500">{member.specialization}</p>
                  )}
                  <div className="flex gap-4 mt-0.5 text-xs text-surface-400">
                    {member.phone && <span>{member.phone}</span>}
                    {member.email && <span>{member.email}</span>}
                  </div>
                </div>
              </div>
              <span
                className={`badge self-start sm:self-auto ${
                  member.isActive
                    ? "bg-green-50 text-green-700 border border-green-100"
                    : "bg-surface-100 text-surface-500"
                }`}
              >
                {member.isActive ? "Active" : "Inactive"}
              </span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
