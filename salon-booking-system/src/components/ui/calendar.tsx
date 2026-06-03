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
  isToday,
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
        className="w-9 h-9 flex items-center justify-center hover:bg-surface-100 rounded-lg transition-colors text-surface-600"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <h3 className="text-base font-semibold text-surface-900">
        {format(currentMonth, "MMMM yyyy")}
      </h3>
      <button
        onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
        className="w-9 h-9 flex items-center justify-center hover:bg-surface-100 rounded-lg transition-colors text-surface-600"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );

  const renderDays = () => {
    const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    return (
      <div className="grid grid-cols-7 mb-1">
        {days.map((day) => (
          <div key={day} className="text-center text-xs font-medium text-surface-400 py-2">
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
        const isTodayDate = isToday(currentDay);

        days.push(
          <button
            key={day.toString()}
            onClick={() => !isDisabled && onDateSelect(currentDay)}
            disabled={isDisabled}
            className={`relative w-full aspect-square flex items-center justify-center text-sm rounded-xl transition-all duration-200 ${
              isSelected
                ? "bg-primary-600 text-white font-semibold shadow-sm"
                : isDisabled
                ? "text-surface-300 cursor-not-allowed"
                : isCurrentMonth
                ? "text-surface-700 hover:bg-primary-50 hover:text-primary-700 font-medium"
                : "text-surface-300"
            }`}
          >
            {format(currentDay, "d")}
            {isTodayDate && !isSelected && (
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-500" />
            )}
          </button>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div key={day.toString()} className="grid grid-cols-7 gap-0.5">
          {days}
        </div>
      );
      days = [];
    }

    return <div className="space-y-0.5">{rows}</div>;
  };

  return (
    <div className="bg-white rounded-2xl p-4 border border-surface-200">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
    </div>
  );
}
