"use client";

import { Service, Staff } from "@/types";
import { formatPrice, formatDuration } from "@/lib/utils";
import { format } from "date-fns";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading: boolean;
  service: Service;
  staff: Staff | null;
  date: Date;
  time: string;
  customerName: string;
  customerPhone: string;
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  loading,
  service,
  staff,
  date,
  time,
  customerName,
  customerPhone,
}: ConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6">
        <h3 className="text-xl font-bold mb-4">Confirm Your Booking</h3>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between">
            <span className="text-gray-500">Service</span>
            <span className="font-medium">{service.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Duration</span>
            <span>{formatDuration(service.duration)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Price</span>
            <span className="font-semibold text-primary-600">
              {formatPrice(service.price)}
            </span>
          </div>
          {staff && (
            <div className="flex justify-between">
              <span className="text-gray-500">Stylist</span>
              <span>{staff.name}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-gray-500">Date</span>
            <span>{format(date, "EEEE, MMMM d, yyyy")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Time</span>
            <span>{time}</span>
          </div>
          <hr />
          <div className="flex justify-between">
            <span className="text-gray-500">Name</span>
            <span>{customerName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Phone</span>
            <span>{customerPhone}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 btn-secondary"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 btn-primary"
          >
            {loading ? "Booking..." : "Confirm Booking"}
          </button>
        </div>
      </div>
    </div>
  );
}
