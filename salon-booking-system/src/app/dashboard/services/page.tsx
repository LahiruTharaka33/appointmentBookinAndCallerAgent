"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Service } from "@/types";
import { formatPrice, formatDuration } from "@/lib/utils";

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [showForm, setShowForm] = useState(false);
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
              <Link href="/dashboard/services" className="text-sm text-primary-600 font-medium">
                Services
              </Link>
              <Link href="/dashboard/staff" className="text-sm text-gray-600 hover:text-primary-600">
                Staff
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Services</h2>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? "Cancel" : "Add Service"}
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
                    Category *
                  </label>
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Duration (minutes) *
                  </label>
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price ($) *
                  </label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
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
            <div key={service.id} className="card flex justify-between items-center">
              <div>
                <h4 className="font-semibold">{service.name}</h4>
                <p className="text-sm text-gray-500">
                  {service.category} &bull; {formatDuration(service.duration)}
                </p>
                {service.description && (
                  <p className="text-sm text-gray-400 mt-1">{service.description}</p>
                )}
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-primary-600">
                  {formatPrice(service.price)}
                </p>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    service.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-500"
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
