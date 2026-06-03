import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { generateTimeSlots, getDayOfWeek } from "@/lib/utils";
import { format, parse } from "date-fns";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const serviceId = searchParams.get("service_id");
    const dateStr = searchParams.get("date");
    const staffId = searchParams.get("staff_id");

    if (!serviceId || !dateStr) {
      return NextResponse.json(
        { success: false, error: "service_id and date are required" },
        { status: 400 }
      );
    }

    const service = await prisma.service.findUnique({ where: { id: serviceId } });
    if (!service) {
      return NextResponse.json(
        { success: false, error: "Service not found" },
        { status: 404 }
      );
    }

    const date = new Date(dateStr);
    const dayOfWeek = getDayOfWeek(date);

    const staffWhere: Record<string, unknown> = { isActive: true };
    if (staffId) staffWhere.id = staffId;

    const staffMembers = await prisma.staff.findMany({ where: staffWhere });

    const dayStart = new Date(dateStr);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(dateStr);
    dayEnd.setHours(23, 59, 59, 999);

    const results = await Promise.all(
      staffMembers.map(async (staff) => {
        const workingHours = JSON.parse(staff.workingHours as string || "{}");
        const daySchedule = workingHours[dayOfWeek];

        if (!daySchedule) {
          return {
            staffId: staff.id,
            staffName: staff.name,
            date: dateStr,
            slots: [],
          };
        }

        const allSlots = generateTimeSlots(
          daySchedule.start,
          daySchedule.end,
          service.duration
        );

        const existingAppointments = await prisma.appointment.findMany({
          where: {
            staffId: staff.id,
            appointmentDateTime: { gte: dayStart, lte: dayEnd },
            status: { in: ["scheduled", "completed"] },
          },
          include: { service: true },
        });

        const bookedSlots = existingAppointments.map((apt) => {
          const aptTime = new Date(apt.appointmentDateTime);
          const startTime = format(aptTime, "HH:mm");
          const endDate = new Date(aptTime.getTime() + apt.service.duration * 60000);
          const endTime = format(endDate, "HH:mm");
          return { startTime, endTime };
        });

        const slots = allSlots.map((slot) => {
          const isBooked = bookedSlots.some((booked) => {
            const slotStart = parse(slot.startTime, "HH:mm", new Date());
            const slotEnd = parse(slot.endTime, "HH:mm", new Date());
            const bookedStart = parse(booked.startTime, "HH:mm", new Date());
            const bookedEnd = parse(booked.endTime, "HH:mm", new Date());
            return slotStart < bookedEnd && slotEnd > bookedStart;
          });

          return { ...slot, available: !isBooked };
        });

        return {
          staffId: staff.id,
          staffName: staff.name,
          date: dateStr,
          slots,
        };
      })
    );

    return NextResponse.json({ success: true, data: results });
  } catch (error) {
    console.error("Error checking availability:", error);
    return NextResponse.json(
      { success: false, error: "Failed to check availability" },
      { status: 500 }
    );
  }
}
