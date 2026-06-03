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
      className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
        selected
          ? "border-primary-500 bg-primary-50 shadow-sm"
          : "border-gray-200 hover:border-primary-200 hover:shadow-sm"
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-semibold text-gray-900">{service.name}</h4>
          {service.description && (
            <p className="text-sm text-gray-500 mt-1">{service.description}</p>
          )}
          <p className="text-sm text-gray-400 mt-1">
            {formatDuration(service.duration)}
          </p>
        </div>
        <span className="text-lg font-bold text-primary-600">
          {formatPrice(service.price)}
        </span>
      </div>
    </button>
  );
}
