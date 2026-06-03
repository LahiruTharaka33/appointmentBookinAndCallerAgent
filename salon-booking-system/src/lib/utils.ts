import { format, parse, addMinutes, isWithinInterval, isBefore, startOfDay } from "date-fns";

export function generateTimeSlots(
  startTime: string,
  endTime: string,
  duration: number
): { startTime: string; endTime: string }[] {
  const slots: { startTime: string; endTime: string }[] = [];
  const baseDate = new Date("2000-01-01");
  let current = parse(startTime, "HH:mm", baseDate);
  const end = parse(endTime, "HH:mm", baseDate);

  while (isBefore(addMinutes(current, duration), end) || addMinutes(current, duration).getTime() === end.getTime()) {
    const slotEnd = addMinutes(current, duration);
    slots.push({
      startTime: format(current, "HH:mm"),
      endTime: format(slotEnd, "HH:mm"),
    });
    current = slotEnd;
  }

  return slots;
}

export function isSlotAvailable(
  slotStart: string,
  slotEnd: string,
  bookedSlots: { startTime: string; endTime: string }[]
): boolean {
  const baseDate = new Date("2000-01-01");
  const slotStartTime = parse(slotStart, "HH:mm", baseDate);
  const slotEndTime = parse(slotEnd, "HH:mm", baseDate);

  return !bookedSlots.some((booked) => {
    const bookedStart = parse(booked.startTime, "HH:mm", baseDate);
    const bookedEnd = parse(booked.endTime, "HH:mm", baseDate);

    return (
      isWithinInterval(slotStartTime, { start: bookedStart, end: addMinutes(bookedEnd, -1) }) ||
      isWithinInterval(addMinutes(slotEndTime, -1), { start: bookedStart, end: addMinutes(bookedEnd, -1) }) ||
      (isBefore(slotStartTime, bookedStart) && isBefore(bookedEnd, slotEndTime))
    );
  });
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
}

export function getDayOfWeek(date: Date): string {
  return format(date, "EEEE").toLowerCase();
}

export function getStartOfDay(date: Date): Date {
  return startOfDay(date);
}
