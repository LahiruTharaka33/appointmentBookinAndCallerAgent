"use client";

import { Service } from "@/types";
import { formatPrice, formatDuration } from "@/lib/utils";

interface ServiceCardProps {
  service: Service;
  selected: boolean;
  onSelect: (service: Service) => void;
}

export default function ServiceCard({
  service,
  selected,
  onSelect,
}: ServiceCardProps) {
  return (
    <button
      onClick={() => onSelect(service)}
      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 group ${
        selected
          ? "border-primary-500 bg-primary-50 shadow-sm ring-2 ring-primary-500/20"
          : "border-surface-200 hover:border-primary-200 hover:bg-surface-50"
      }`}
    >
      <div className="flex justify-between items-start gap-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-surface-900 group-hover:text-primary-700 transition-colors">
            {service.name}
          </h4>
          {service.description && (
            <p className="text-sm text-surface-500 mt-0.5 line-clamp-2">{service.description}</p>
          )}
          <div className="flex items-center gap-2 mt-2">
            <svg className="w-3.5 h-3.5 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-xs text-surface-500">{formatDuration(service.duration)}</span>
          </div>
        </div>
        <span className="text-lg font-bold text-primary-600 whitespace-nowrap">
          {formatPrice(service.price)}
        </span>
      </div>
    </button>
  );
}
