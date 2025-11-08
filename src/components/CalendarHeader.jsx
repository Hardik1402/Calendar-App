import React from "react";

const CalendarHeader = ({ currentMonth, onPrev, onNext, events }) => {
  return (
    <div className="mb-6">
      {/* Header with month navigation */}
      <div className="flex justify-between items-center mb-3">
        <button
          onClick={onPrev}
          className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          Prev
        </button>

        <h2 className="text-2xl font-semibold">
          {currentMonth.format("MMMM YYYY")}
        </h2>

        <button
          onClick={onNext}
          className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          Next
        </button>
      </div>

      {/* Event list section */}
      <div className="bg-white p-3 rounded shadow-sm max-h-32 overflow-y-auto">
        <h3 className="text-lg font-medium mb-2">📅 All Events</h3>

        {events.length === 0 ? (
          <p className="text-gray-500 text-sm">No events this month</p>
        ) : (
          <ul className="space-y-1">
            {events.map((event, index) => (
              <li
                key={index}
                className="flex items-center gap-2 text-sm border-b border-gray-100 pb-1"
              >
                <span
                  className="inline-block w-3 h-3 rounded-full"
                  style={{ backgroundColor: event.color }}
                ></span>
                <span className="font-medium">{event.title}</span>
                <span className="text-gray-500 ml-auto">
                  {event.date} | {event.startTime} - {event.endTime}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CalendarHeader;
