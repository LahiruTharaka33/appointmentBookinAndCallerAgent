import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get("date");
    const staffId = searchParams.get("staff_id");
    const customerId = searchParams.get("customer_id");
    const status = searchParams.get("status");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    const where: Record<string, unknown> = {};

    if (date) {
      const dayStart = new Date(date);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(date);
      dayEnd.setHours(23, 59, 59, 999);
      where.appointmentDateTime = { gte: dayStart, lte: dayEnd };
    }
    if (staffId) where.staffId = staffId;
    if (customerId) where.customerId = customerId;
    if (status) where.status = status;

    const [appointments, total] = await Promise.all([
      prisma.appointment.findMany({
        where,
        include: { customer: true, staff: true, service: true },
        orderBy: { appointmentDateTime: "asc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.appointment.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: appointments,
      total,
      page,
      limit,
    });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { customerId, staffId, serviceId, appointmentDateTime, notes } = body;

    if (!customerId || !staffId || !serviceId || !appointmentDateTime) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields: customerId, staffId, serviceId, appointmentDateTime",
        },
        { status: 400 }
      );
    }

    const [customer, staff, service] = await Promise.all([
      prisma.customer.findUnique({ where: { id: customerId } }),
      prisma.staff.findUnique({ where: { id: staffId } }),
      prisma.service.findUnique({ where: { id: serviceId } }),
    ]);

    if (!customer) {
      return NextResponse.json({ success: false, error: "Customer not found" }, { status: 404 });
    }
    if (!staff) {
      return NextResponse.json({ success: false, error: "Staff not found" }, { status: 404 });
    }
    if (!service) {
      return NextResponse.json({ success: false, error: "Service not found" }, { status: 404 });
    }

    const appointment = await prisma.appointment.create({
      data: {
        customerId,
        staffId,
        serviceId,
        appointmentDateTime: new Date(appointmentDateTime),
        notes,
      },
      include: { customer: true, staff: true, service: true },
    });

    return NextResponse.json({ success: true, data: appointment }, { status: 201 });
  } catch (error) {
    console.error("Error creating appointment:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create appointment" },
      { status: 500 }
    );
  }
}
