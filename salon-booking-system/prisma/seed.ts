import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Seed Services
  const services = await Promise.all([
    prisma.service.create({
      data: {
        name: "Women's Haircut",
        description: "Professional haircut including wash and blow-dry",
        duration: 60,
        price: 65.0,
        category: "Haircut",
      },
    }),
    prisma.service.create({
      data: {
        name: "Men's Haircut",
        description: "Classic men's cut with styling",
        duration: 30,
        price: 35.0,
        category: "Haircut",
      },
    }),
    prisma.service.create({
      data: {
        name: "Hair Coloring",
        description: "Full color treatment with premium products",
        duration: 120,
        price: 150.0,
        category: "Color",
      },
    }),
    prisma.service.create({
      data: {
        name: "Highlights",
        description: "Partial or full highlights",
        duration: 90,
        price: 120.0,
        category: "Color",
      },
    }),
    prisma.service.create({
      data: {
        name: "Blowout",
        description: "Professional blow-dry and styling",
        duration: 45,
        price: 45.0,
        category: "Styling",
      },
    }),
    prisma.service.create({
      data: {
        name: "Deep Conditioning Treatment",
        description: "Intensive moisture and repair treatment",
        duration: 30,
        price: 40.0,
        category: "Treatment",
      },
    }),
    prisma.service.create({
      data: {
        name: "Balayage",
        description: "Hand-painted highlights for a natural look",
        duration: 150,
        price: 200.0,
        category: "Color",
      },
    }),
    prisma.service.create({
      data: {
        name: "Updo / Special Occasion",
        description: "Elegant styling for events and weddings",
        duration: 75,
        price: 85.0,
        category: "Styling",
      },
    }),
  ]);

  // Seed Staff
  const staffMembers = await Promise.all([
    prisma.staff.create({
      data: {
        name: "Sarah Johnson",
        specialization: "Color Specialist",
        phone: "+1-555-0101",
        email: "sarah@salon.com",
        workingHours: JSON.stringify({
          monday: { start: "09:00", end: "17:00" },
          tuesday: { start: "09:00", end: "17:00" },
          wednesday: { start: "09:00", end: "17:00" },
          thursday: { start: "09:00", end: "19:00" },
          friday: { start: "09:00", end: "17:00" },
          saturday: { start: "10:00", end: "16:00" },
          sunday: null,
        }),
      },
    }),
    prisma.staff.create({
      data: {
        name: "Mike Chen",
        specialization: "Men's Styling",
        phone: "+1-555-0102",
        email: "mike@salon.com",
        workingHours: JSON.stringify({
          monday: { start: "10:00", end: "18:00" },
          tuesday: { start: "10:00", end: "18:00" },
          wednesday: null,
          thursday: { start: "10:00", end: "18:00" },
          friday: { start: "10:00", end: "18:00" },
          saturday: { start: "09:00", end: "15:00" },
          sunday: null,
        }),
      },
    }),
    prisma.staff.create({
      data: {
        name: "Emma Williams",
        specialization: "Balayage & Extensions",
        phone: "+1-555-0103",
        email: "emma@salon.com",
        workingHours: JSON.stringify({
          monday: { start: "09:00", end: "17:00" },
          tuesday: { start: "09:00", end: "17:00" },
          wednesday: { start: "09:00", end: "17:00" },
          thursday: { start: "09:00", end: "17:00" },
          friday: { start: "09:00", end: "17:00" },
          saturday: null,
          sunday: null,
        }),
      },
    }),
  ]);

  // Seed Customers
  const customers = await Promise.all([
    prisma.customer.create({
      data: {
        name: "Alice Brown",
        phone: "+1-555-1001",
        email: "alice@example.com",
      },
    }),
    prisma.customer.create({
      data: {
        name: "Bob Wilson",
        phone: "+1-555-1002",
        email: "bob@example.com",
      },
    }),
    prisma.customer.create({
      data: {
        name: "Carol Davis",
        phone: "+1-555-1003",
        email: "carol@example.com",
      },
    }),
  ]);

  // Seed a few appointments
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(10, 0, 0, 0);

  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 2);
  dayAfter.setHours(14, 0, 0, 0);

  await Promise.all([
    prisma.appointment.create({
      data: {
        customerId: customers[0].id,
        staffId: staffMembers[0].id,
        serviceId: services[0].id,
        appointmentDateTime: tomorrow,
        status: "scheduled",
      },
    }),
    prisma.appointment.create({
      data: {
        customerId: customers[1].id,
        staffId: staffMembers[1].id,
        serviceId: services[1].id,
        appointmentDateTime: dayAfter,
        status: "scheduled",
      },
    }),
  ]);

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
