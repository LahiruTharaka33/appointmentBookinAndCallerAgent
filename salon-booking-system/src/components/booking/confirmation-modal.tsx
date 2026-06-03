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
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-0 sm:p-4 animate-fade-in">
      <div className="bg-white rounded-t-3xl sm:rounded-2xl w-full sm:max-w-md p-6 sm:p-8 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-surface-900">Confirm Booking</h3>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-100 transition-colors">
            <svg className="w-5 h-5 text-surface-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-surface-500">Service</span>
            <span className="font-medium text-surface-900">{service.name}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-surface-500">Duration</span>
            <span className="text-surface-700">{formatDuration(service.duration)}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-surface-500">Price</span>
            <span className="font-bold text-primary-600 text-lg">
              {formatPrice(service.price)}
            </span>
          </div>
          {staff && (
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-surface-500">Stylist</span>
              <span className="text-surface-700">{staff.name}</span>
            </div>
          )}
          <div className="border-t border-surface-100 my-2" />
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-surface-500">Date</span>
            <span className="text-surface-700">{format(date, "EEE, MMM d, yyyy")}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-surface-500">Time</span>
            <span className="font-medium text-surface-900">{time}</span>
          </div>
          <div className="border-t border-surface-100 my-2" />
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-surface-500">Name</span>
            <span className="text-surface-700">{customerName}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-surface-500">Phone</span>
            <span className="text-surface-700">{customerPhone}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 btn-secondary py-3"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 btn-primary py-3"
          >
            {loading ? (
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              "Confirm Booking"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
