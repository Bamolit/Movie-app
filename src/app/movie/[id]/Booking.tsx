"use client";
import { Button } from "@base-ui/react";
import { addDays, format, set } from "date-fns";

type BookingProps = {
  date: number | null;
  time: string;
  handleDate: (value: number | null) => void;
  handleTime: (value: string) => void;
};

const SHOWTIMES = ["10:00"];

function isSlotPast(dayIndex: number | null, slot: string, now: Date): boolean {
  if (dayIndex === null || dayIndex < 0) return false;
  if (dayIndex > 0) return false;

  const [hoursStr, minutesStr] = slot.split(":");
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr ?? 0);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return false;

  const slotDateTime = set(now, {
    hours,
    minutes,
    seconds: 0,
    milliseconds: 0,
  });

  return now.getTime() >= slotDateTime.getTime();
}

export const Booking = ({ date, time, handleDate, handleTime }: BookingProps) => {
  const now = new Date();
  const days = Array.from({ length: 7 }, (_, i) => addDays(now, i));

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-3 items-center">
          <div className="flex items-center text-xs justify-center w-6 h-6 rounded-full text-white bg-[black] dark:bg-white dark:text-black">01</div>
          <span className="text-xl">Pick Your Moment</span>
        </div>
        <div className="text-sm text-[#737373]">Asia/Ulaanbaatar</div>
      </div>

      <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2 mt-6">
        {days.map((day, idx) => {
          const isSelected = date === idx;
          return (
            <Button
              key={day.toISOString()}
              onClick={() => handleDate(idx)}
              className={`border-2 w-full sm:w-21 h-13 p-2 text-xs rounded-xl flex flex-col cursor-pointer transition-colors ${
                isSelected ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white" : "border-neutral-200 dark:border-neutral-800"
              }`}
            >
              {idx === 0 ? "Today" : idx === 1 ? "Tomorrow" : format(day, "eee")}
              <div className="text-sm">{format(day, "LLL d")}</div>
            </Button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2 mt-6">
        {SHOWTIMES.map((slot) => {
          const isPast = isSlotPast(date, slot, now);
          const isTimeSelected = !isPast && time === slot;

          return (
            <Button
              key={slot}
              disabled={isPast}
              onClick={() => handleTime(isTimeSelected ? "" : slot)}
              className={`border-2 px-3 py-2 rounded-xl flex items-center gap-1.5 transition-colors ${
                isPast
                  ? "opacity-40 cursor-not-allowed border-neutral-200 dark:border-neutral-800"
                  : isTimeSelected
                    ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white cursor-pointer"
                    : "border-neutral-200 dark:border-neutral-800 cursor-pointer"
              }`}
            >
              <span>{slot}</span>
              {isPast && <span className="text-xs font-medium">Started</span>}
            </Button>
          );
        })}
      </div>
    </div>
  );
};
