import React, { useState } from "react";
import dayjs from "dayjs";
import CalendarHeader from "./CalendarHeader";
import eventsData from "../events/events.json";

const Calendar = () => {
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const today = dayjs();

  const startOfMonth = currentMonth.startOf("month");
  const endOfMonth = currentMonth.endOf("month");
  const startDate = startOfMonth.startOf("week");
  const endDate = endOfMonth.endOf("week");

  const days = [];
  let date = startDate;
  while (date.isBefore(endDate, "day") || date.isSame(endDate, "day")) {
    days.push(date);
    date = date.add(1, "day");
  }

  const handlePrevMonth = () => setCurrentMonth(currentMonth.subtract(1, "month"));
  const handleNextMonth = () => setCurrentMonth(currentMonth.add(1, "month"));

  // Filter events for the current month
  const monthEvents = eventsData.filter((event) =>
    dayjs(event.date).isSame(currentMonth, "month")
  );

  const hasOverlap = (eventA, eventB) => {
    const startA = dayjs(`${eventA.date} ${eventA.startTime}`);
    const endA = dayjs(`${eventA.date} ${eventA.endTime}`);
    const startB = dayjs(`${eventB.date} ${eventB.startTime}`);
    const endB = dayjs(`${eventB.date} ${eventB.endTime}`);
    return startA.isBefore(endB) && startB.isBefore(endA);
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <CalendarHeader
        currentMonth={currentMonth}
        onPrev={handlePrevMonth}
        onNext={handleNextMonth}
        events={monthEvents}
      />

      {/* Weekday names */}
      <div className="grid grid-cols-7 gap-2 text-center font-medium text-gray-600">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      {/* Dates grid */}
      <div className="grid grid-cols-7 gap-2 mt-2">
        {days.map((day, index) => {
          const isToday = day.isSame(today, "day");
          const isCurrentMonth = day.isSame(currentMonth, "month");
          const dayEvents = eventsData.filter((event) =>
            dayjs(event.date).isSame(day, "day")
          );

          return (
            <div
              key={index}
              className={`border rounded p-2 h-32 overflow-auto transition-all
                ${isToday ? "bg-blue-100 border-blue-500" : ""}
                ${!isCurrentMonth ? "text-gray-400 bg-gray-50" : ""}
              `}
            >
              <div className="font-semibold mb-1">{day.date()}</div>

              {dayEvents.map((event, i) => {
                const overlapping = dayEvents.some(
                  (other, j) => i !== j && hasOverlap(event, other)
                );

                const borderColor = overlapping ? "border-red-500" : "border-transparent";

                return (
                  <div
                    key={i}
                    className={`p-1 mb-1 text-xs rounded text-gray-800 border ${borderColor}`}
                    style={{ backgroundColor: event.color }}
                  >
                    <div className="font-semibold truncate">{event.title}</div>
                    <div className="text-[10px]">
                      {event.startTime} - {event.endTime}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
