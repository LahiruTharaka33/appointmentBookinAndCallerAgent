export interface Service {
  id: string;
  name: string;
  description: string | null;
  duration: number;
  price: number;
  category: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Staff {
  id: string;
  name: string;
  specialization: string | null;
  phone: string | null;
  email: string | null;
  workingHours: WorkingHours;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WorkingHours {
  [day: string]: { start: string; end: string } | null;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  preferences: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Appointment {
  id: string;
  customerId: string;
  staffId: string;
  serviceId: string;
  appointmentDateTime: string;
  status: "scheduled" | "completed" | "cancelled" | "no_show";
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  customer?: Customer;
  staff?: Staff;
  service?: Service;
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface AvailabilityResponse {
  date: string;
  staffId: string;
  staffName: string;
  slots: TimeSlot[];
}
