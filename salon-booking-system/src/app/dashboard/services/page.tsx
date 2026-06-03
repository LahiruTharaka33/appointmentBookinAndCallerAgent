"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Service } from "@/types";
import { formatPrice, formatDuration } from "@/lib/utils";

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    duration: 30,
    price: 0,
    category: "",
  });

  useEffect(() => {
    fetch("/api/services?active=false")
      .then((r) => r.json())
      .then((d) => d.success && setServices(d.data));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    if (data.success) {
      setServices([...services, data.data]);
      setShowForm(false);
      setFormData({ name: "", description: "", duration: 30, price: 0, category: "" });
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
              <Link href="/dashboard/services" className="nav-link-active">Services</Link>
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
            <Link href="/dashboard/appointments" className="block py-2 px-3 rounded-lg text-sm font-medium text-surface-700 hover:bg-surface-50">Appointments</Link>
            <Link href="/dashboard/services" className="block py-2 px-3 rounded-lg text-sm font-medium text-primary-600 bg-primary-50">Services</Link>
            <Link href="/dashboard/staff" className="block py-2 px-3 rounded-lg text-sm font-medium text-surface-700 hover:bg-surface-50">Staff</Link>
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="section-title">Services</h2>
          <button onClick={() => setShowForm(!showForm)} className={showForm ? "btn-secondary" : "btn-primary"}>
            {showForm ? "Cancel" : "Add Service"}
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
                  <label className="label">Category *</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="input"
                    placeholder="e.g., Haircut, Color, Spa"
                    required
                  />
                </div>
                <div>
                  <label className="label">Duration (minutes) *</label>
                  <input
                    type="number"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
                    className="input"
                    min={15}
                    step={15}
                    required
                  />
                </div>
                <div>
                  <label className="label">Price ($) *</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="input"
                    min={0}
                    step={0.01}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="label">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input"
                  rows={2}
                />
              </div>
              <button type="submit" className="btn-primary">
                Save Service
              </button>
            </form>
          </div>
        )}

        <div className="grid gap-4">
          {services.map((service) => (
            <div key={service.id} className="card flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-surface-900">{service.name}</h4>
                <p className="text-sm text-surface-500">
                  {service.category} &bull; {formatDuration(service.duration)}
                </p>
                {service.description && (
                  <p className="text-sm text-surface-400 mt-1 line-clamp-1">{service.description}</p>
                )}
              </div>
              <div className="flex items-center gap-3 sm:text-right">
                <p className="text-lg font-bold text-primary-600">
                  {formatPrice(service.price)}
                </p>
                <span
                  className={`badge ${
                    service.isActive
                      ? "bg-green-50 text-green-700 border border-green-100"
                      : "bg-surface-100 text-surface-500"
                  }`}
                >
                  {service.isActive ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
