"use client";

import { useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
  isSameDay,
  isBefore,
  startOfDay,
} from "date-fns";

interface CalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  minDate?: Date;
}

export default function Calendar({
  selectedDate,
  onDateSelect,
  minDate = new Date(),
}: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const renderHeader = () => (
    <div className="flex items-center justify-between mb-4">
      <button
        onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
        className="p-2 hover:bg-gray-100 rounded-lg"
      >
        &lt;
      </button>
      <h3 className="text-lg font-semibold">
        {format(currentMonth, "MMMM yyyy")}
      </h3>
      <button
        onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
        className="p-2 hover:bg-gray-100 rounded-lg"
      >
        &gt;
      </button>
    </div>
  );

  const renderDays = () => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return (
      <div className="grid grid-cols-7 mb-2">
        {days.map((day) => (
          <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
            {day}
          </div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const calStart = startOfWeek(monthStart);
    const calEnd = endOfWeek(monthEnd);

    const rows: JSX.Element[] = [];
    let days: JSX.Element[] = [];
    let day = calStart;

    while (day <= calEnd) {
      for (let i = 0; i < 7; i++) {
        const currentDay = day;
        const isDisabled = isBefore(currentDay, startOfDay(minDate));
        const isSelected = selectedDate ? isSameDay(currentDay, selectedDate) : false;
        const isCurrentMonth = isSameMonth(currentDay, monthStart);

        days.push(
          <button
            key={day.toString()}
            onClick={() => !isDisabled && onDateSelect(currentDay)}
            disabled={isDisabled}
            className={`p-2 text-center text-sm rounded-lg transition-colors ${
              isSelected
                ? "bg-primary-600 text-white"
                : isDisabled
                ? "text-gray-300 cursor-not-allowed"
                : isCurrentMonth
                ? "text-gray-700 hover:bg-primary-50"
                : "text-gray-400"
            }`}
          >
            {format(currentDay, "d")}
          </button>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div key={day.toString()} className="grid grid-cols-7">
          {days}
        </div>
      );
      days = [];
    }

    return <div>{rows}</div>;
  };

  return (
    <div className="bg-white rounded-xl p-4 border border-gray-200">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
    </div>
  );
}
