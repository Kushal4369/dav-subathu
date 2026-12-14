import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useState } from "react";
import { CalendarDays } from "lucide-react";

const EventsCalendar = () => {
  const [date, setDate] = useState(new Date());

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2.5 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
            <CalendarDays className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Interactive Calendar
            </h2>
            <p className="text-xs text-slate-500">
              Select a date to view school reference
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 p-2 bg-slate-50/50">
          <Calendar
            onChange={setDate}
            value={date}
            className="!w-full !border-0 !bg-transparent !font-sans"
          />
        </div>
      </div>

      <p className="mt-4 text-sm font-medium text-slate-700 bg-blue-50 border border-blue-100 rounded-xl px-4 py-2.5">
        Selected date:{" "}
        <span className="font-bold text-blue-900">{date.toDateString()}</span>
      </p>
    </div>
  );
};

export default EventsCalendar;
