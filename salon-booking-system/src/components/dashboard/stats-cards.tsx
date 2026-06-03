"use client";

interface StatsCardsProps {
  stats: {
    todayAppointments: number;
    totalCustomers: number;
    totalRevenue: number;
    activeServices: number;
  };
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      label: "Today's Appointments",
      value: stats.todayAppointments,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Total Customers",
      value: stats.totalCustomers,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Total Revenue",
      value: `$${stats.totalRevenue.toFixed(2)}`,
      color: "text-primary-600",
      bg: "bg-primary-50",
    },
    {
      label: "Active Services",
      value: stats.activeServices,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.label} className={`card ${card.bg}`}>
          <p className="text-sm text-gray-600">{card.label}</p>
          <p className={`text-2xl font-bold mt-1 ${card.color}`}>
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}
