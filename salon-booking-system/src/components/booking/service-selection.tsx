"use client";

import { Service } from "@/types";
import ServiceCard from "@/components/ui/service-card";

interface ServiceSelectionProps {
  services: Service[];
  selectedService: Service | null;
  onSelect: (service: Service) => void;
}

export default function ServiceSelection({
  services,
  selectedService,
  onSelect,
}: ServiceSelectionProps) {
  const categories = [...new Set(services.map((s) => s.category))];

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-surface-900">Select a Service</h3>
      {categories.map((category) => (
        <div key={category}>
          <h4 className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-3">
            {category}
          </h4>
          <div className="space-y-2">
            {services
              .filter((s) => s.category === category)
              .map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  selected={selectedService?.id === service.id}
                  onSelect={onSelect}
                />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
