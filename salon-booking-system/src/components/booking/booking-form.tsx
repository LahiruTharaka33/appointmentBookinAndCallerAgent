"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Service, Staff, TimeSlot, AvailabilityResponse } from "@/types";
import ServiceSelection from "./service-selection";
import ConfirmationModal from "./confirmation-modal";
import Calendar from "@/components/ui/calendar";
import TimeSlots from "@/components/ui/time-slots";
import StaffSelector from "@/components/ui/staff-selector";

const STEPS = ["Service", "Stylist", "Date & Time", "Details", "Confirm"];

export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [services, setServices] = useState<Service[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStaffId, setSelectedStaffId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [availability, setAvailability] = useState<AvailabilityResponse[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    fetch("/api/services")
      .then((r) => r.json())
      .then((d) => d.success && setServices(d.data));
    fetch("/api/staff")
      .then((r) => r.json())
      .then((d) => d.success && setStaff(d.data));
  }, []);

  useEffect(() => {
    if (selectedService && selectedDate) {
      const dateStr = format(selectedDate, "yyyy-MM-dd");
      const params = new URLSearchParams({
        service_id: selectedService.id,
        date: dateStr,
      });
      if (selectedStaffId) params.set("staff_id", selectedStaffId);

      fetch(`/api/availability?${params}`)
        .then((r) => r.json())
        .then((d) => d.success && setAvailability(d.data));
    }
  }, [selectedService, selectedDate, selectedStaffId]);

  const handleBooking = async () => {
    if (!selectedService || !selectedDate || !selectedTime) return;
    setLoading(true);

    try {
      const custRes = await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: customerName,
          phone: customerPhone,
          email: customerEmail || undefined,
        }),
      });
      const custData = await custRes.json();
      if (!custData.success) throw new Error(custData.error);

      const staffToBook = selectedStaffId || availability[0]?.staffId;
      if (!staffToBook) throw new Error("No staff available");

      const dateTime = new Date(selectedDate);
      const [hours, minutes] = selectedTime.split(":").map(Number);
      dateTime.setHours(hours, minutes, 0, 0);

      const aptRes = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: custData.data.id,
          staffId: staffToBook,
          serviceId: selectedService.id,
          appointmentDateTime: dateTime.toISOString(),
        }),
      });
      const aptData = await aptRes.json();
      if (!aptData.success) throw new Error(aptData.error);

      setBookingSuccess(true);
      setShowConfirmation(false);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  if (bookingSuccess) {
    return (
      <div className="text-center py-12 animate-scale-in">
        <div className="w-20 h-20 mx-auto mb-6 bg-green-50 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-surface-900 mb-2">
          Booking Confirmed!
        </h3>
        <p className="text-surface-500 mb-8 max-w-sm mx-auto">
          Your appointment has been successfully booked. We&apos;ll see you soon!
        </p>
        <button
          onClick={() => {
            setStep(0);
            setSelectedService(null);
            setSelectedStaffId(null);
            setSelectedDate(null);
            setSelectedTime(null);
            setCustomerName("");
            setCustomerPhone("");
            setCustomerEmail("");
            setBookingSuccess(false);
          }}
          className="btn-primary"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  const allSlots: TimeSlot[] = availability.flatMap((a) => a.slots);
  const selectedStaffMember = staff.find((s) => s.id === selectedStaffId) || null;

  return (
    <div>
      {/* Step Indicator */}
      <div className="flex items-center justify-between mb-8 px-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                  i < step
                    ? "bg-primary-600 text-white shadow-sm"
                    : i === step
                    ? "bg-primary-600 text-white shadow-glow ring-4 ring-primary-100"
                    : "bg-surface-100 text-surface-400"
                }`}
              >
                {i < step ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span className={`text-xs mt-1.5 font-medium hidden sm:block ${
                i <= step ? "text-primary-600" : "text-surface-400"
              }`}>
                {s}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 rounded-full transition-colors duration-300 ${
                i < step ? "bg-primary-600" : "bg-surface-200"
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="min-h-[350px] animate-fade-in">
        {step === 0 && (
          <ServiceSelection
            services={services}
            selectedService={selectedService}
            onSelect={(service) => {
              setSelectedService(service);
              setStep(1);
            }}
          />
        )}

        {step === 1 && (
          <div>
            <h3 className="text-lg font-semibold text-surface-900 mb-4">Choose Your Stylist</h3>
            <StaffSelector
              staff={staff}
              selectedStaffId={selectedStaffId}
              onStaffSelect={(id) => {
                setSelectedStaffId(id);
                setStep(2);
              }}
            />
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-surface-900 mb-4">Pick a Date</h3>
              <Calendar
                selectedDate={selectedDate}
                onDateSelect={(date) => {
                  setSelectedDate(date);
                  setSelectedTime(null);
                }}
              />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-surface-900 mb-4">Available Times</h3>
              {selectedDate ? (
                <TimeSlots
                  slots={allSlots}
                  selectedSlot={selectedTime}
                  onSlotSelect={(time) => {
                    setSelectedTime(time);
                    setStep(3);
                  }}
                />
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-surface-400">
                  <svg className="w-12 h-12 mb-3 text-surface-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm">Select a date to see times</span>
                </div>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="max-w-md mx-auto">
            <h3 className="text-lg font-semibold text-surface-900 mb-5">Your Information</h3>
            <div className="space-y-4">
              <div>
                <label className="label">Full Name *</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="input"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="label">Phone Number *</label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="input"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div>
                <label className="label">Email (optional)</label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="input"
                  placeholder="john@example.com"
                />
              </div>
              <button
                onClick={() => {
                  if (customerName && customerPhone) {
                    setShowConfirmation(true);
                  }
                }}
                disabled={!customerName || !customerPhone}
                className="w-full btn-primary py-3 mt-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
              >
                Review Booking
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      {step > 0 && (
        <div className="mt-8 pt-5 border-t border-surface-100 flex justify-between items-center">
          <button onClick={() => setStep(step - 1)} className="btn-ghost">
            <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <span className="text-xs text-surface-400">Step {step + 1} of {STEPS.length}</span>
        </div>
      )}

      {/* Confirmation Modal */}
      {selectedService && selectedDate && selectedTime && (
        <ConfirmationModal
          isOpen={showConfirmation}
          onClose={() => setShowConfirmation(false)}
          onConfirm={handleBooking}
          loading={loading}
          service={selectedService}
          staff={selectedStaffMember}
          date={selectedDate}
          time={selectedTime}
          customerName={customerName}
          customerPhone={customerPhone}
        />
      )}
    </div>
  );
}
