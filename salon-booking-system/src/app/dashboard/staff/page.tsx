"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Staff } from "@/types";

export default function StaffPage() {
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [showForm, setShowForm] = useState(false);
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
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/dashboard" className="text-xl font-bold text-primary-700">
              Salon Admin
            </Link>
            <div className="flex gap-4">
              <Link href="/dashboard/appointments" className="text-sm text-gray-600 hover:text-primary-600">
                Appointments
              </Link>
              <Link href="/dashboard/services" className="text-sm text-gray-600 hover:text-primary-600">
                Services
              </Link>
              <Link href="/dashboard/staff" className="text-sm text-primary-600 font-medium">
                Staff
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Staff</h2>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? "Cancel" : "Add Staff"}
          </button>
        </div>

        {showForm && (
          <div className="card mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Specialization
                  </label>
                  <input
                    type="text"
                    value={formData.specialization}
                    onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                    className="input"
                    placeholder="e.g., Hair Coloring, Styling"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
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
            <div key={member.id} className="card flex justify-between items-center">
              <div>
                <h4 className="font-semibold">{member.name}</h4>
                {member.specialization && (
                  <p className="text-sm text-gray-500">{member.specialization}</p>
                )}
                <div className="flex gap-4 mt-1 text-xs text-gray-400">
                  {member.phone && <span>{member.phone}</span>}
                  {member.email && <span>{member.email}</span>}
                </div>
              </div>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  member.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-500"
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
