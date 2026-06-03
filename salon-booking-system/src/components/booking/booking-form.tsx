"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Service, Staff, TimeSlot, AvailabilityResponse } from "@/types";
import ServiceSelection from "./service-selection";
import ConfirmationModal from "./confirmation-modal";
import Calendar from "@/components/ui/calendar";
import TimeSlots from "@/components/ui/time-slots";
import StaffSelector from "@/components/ui/staff-selector";

const STEPS = ["Service", "Staff", "Date & Time", "Your Info", "Confirm"];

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
      // Create or get customer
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
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold text-green-600 mb-2">
          Booking Confirmed!
        </h3>
        <p className="text-gray-600 mb-6">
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
      <div className="flex items-center justify-center mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                i <= step
                  ? "bg-primary-600 text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {i + 1}
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`w-12 h-0.5 ${
                  i < step ? "bg-primary-600" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="min-h-[400px]">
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
            <h3 className="text-lg font-semibold mb-4">Choose a Stylist</h3>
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
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Select a Date</h3>
              <Calendar
                selectedDate={selectedDate}
                onDateSelect={(date) => {
                  setSelectedDate(date);
                  setSelectedTime(null);
                }}
              />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Available Times</h3>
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
                <p className="text-gray-500">Please select a date first</p>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="max-w-md mx-auto">
            <h3 className="text-lg font-semibold mb-4">Your Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="input"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="input"
                  placeholder="Enter your phone number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email (optional)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="input"
                  placeholder="Enter your email"
                />
              </div>
              <button
                onClick={() => {
                  if (customerName && customerPhone) {
                    setShowConfirmation(true);
                  }
                }}
                disabled={!customerName || !customerPhone}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Review Booking
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      {step > 0 && (
        <div className="mt-6 flex justify-between">
          <button onClick={() => setStep(step - 1)} className="btn-secondary">
            Back
          </button>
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
