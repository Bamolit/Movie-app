"use client";

import { HALLS, type HallId } from "@/constants/halls";
import { Button } from "@base-ui/react";
import { set } from "date-fns";
import { useEffect, useRef } from "react";
import { disable as Disable } from "./disable";

type SeatsProps = {
  movie: { id?: string | number; title?: string; Title?: string; hall: string };
  date: number | null;
  time: string;
  seat: string[];
  handleSeat: (value: string[]) => void;
};

const MAX_SEATS = 8;

function getSeatStorageKey(movie: SeatsProps["movie"], date: number | null, time: string): string | null {
  if (date === null || !time) return null;
  const movieKey = movie.id ?? movie.Title ?? movie.title ?? "movie";
  return `selected-seats:${movieKey}:${movie.hall}:day-${date}:${time}`;
}

function isTimeSlotPast(dayIndex: number | null, slot: string, now: Date): boolean {
  if (dayIndex === null || dayIndex < 0 || !slot) return true;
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

export const Seats = ({ movie, date, time, seat, handleSeat }: SeatsProps) => {
  const hall = HALLS[movie.hall as HallId];
  const storageKey = getSeatStorageKey(movie, date, time);
  const lastRestoredKeyRef = useRef<string | null>(null);

  // Өдөр, цаг эсвэл кино өөрчлөгдөхөд хадгалсан суудлыг сэргээнэ
  useEffect(() => {
    if (!storageKey || typeof window === "undefined") return;
    if (lastRestoredKeyRef.current === storageKey) return;

    lastRestoredKeyRef.current = storageKey;

    try {
      const saved = window.localStorage.getItem(storageKey);
      if (!saved) {
        handleSeat([]);
        return;
      }

      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        const validSeats = parsed.filter((item): item is string => typeof item === "string").slice(0, MAX_SEATS);
        handleSeat(validSeats);
      }
    } catch (error) {
      console.error("Failed to load saved seats:", error);
    }
  }, [storageKey, handleSeat]);

  // Сонгогдсон суудлыг localStorage-д хадгална
  useEffect(() => {
    if (!storageKey || typeof window === "undefined") return;
    if (lastRestoredKeyRef.current !== storageKey) return;

    try {
      if (seat.length > 0) {
        window.localStorage.setItem(storageKey, JSON.stringify(seat.slice(0, MAX_SEATS)));
      } else {
        window.localStorage.removeItem(storageKey);
      }
    } catch (error) {
      console.error("Failed to save selected seats:", error);
    }
  }, [seat, storageKey]);

  if (!hall) return null;

  const isPast = isTimeSlotPast(date, time, new Date());
  if (date === null || !time || isPast) {
    return <Disable />;
  }

  const toggleSeat = (seatId: string) => {
    const nextSeats = seat.includes(seatId) ? seat.filter((id) => id !== seatId) : [...seat, seatId];
    handleSeat(nextSeats.slice(0, MAX_SEATS));
  };

  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex gap-3 items-center">
          <div className="flex items-center text-xs justify-center w-6 h-6 rounded-full text-white bg-[black] dark:bg-white dark:text-black">02</div>
          <span className="text-xl">Find your favorite seat</span>
        </div>
        <div className="text-sm font-medium text-neutral-500">{"name" in hall ? String(hall.name) : movie.hall}</div>
      </div>

      <div className="mt-4 border border-[#E5E5E5] rounded-xl p-6 flex flex-col items-center gap-4">
        <div className="w-full max-w-md mx-auto">
          <svg viewBox="0 0 400 28" className="w-full h-6 overflow-visible" fill="none" aria-hidden="true">
            <path d="M 8 18 Q 200 4 392 18" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
        <div className="text-xs text-[#737373]">SCREEN THIS WAY</div>

        <div className="w-full overflow-x-auto pb-2">
          <div className="min-w-fit mx-auto flex flex-col items-center gap-2 px-1">
            {Array.from({ length: hall.rows }, (_, rowIndex) => {
              const rowLabel = String.fromCharCode(65 + rowIndex);
              const isVipRow = hall.vipRows.includes(rowLabel);

              return (
                <div className="flex items-center gap-2" key={rowLabel}>
                  <div className="w-7 flex flex-col items-center justify-center leading-none shrink-0">
                    <span className="text-xs font-medium text-neutral-500">{rowLabel}</span>
                    {isVipRow && <span className="mt-0.5 text-[9px] font-bold tracking-tight text-amber-600 dark:text-amber-400">VIP</span>}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: hall.columns }, (_, colIndex) => {
                      const seatNumber = colIndex + 1;
                      const seatId = `${rowLabel}${seatNumber}`;
                      const isRemoved = hall.removed.includes(seatId);
                      const isSelected = seat.includes(seatId);
                      const hasAisleAfter = hall.aislesAfter.includes(seatNumber);

                      const seatNode = isRemoved ? (
                        <div key={seatId} className="w-8 h-8 shrink-0" aria-hidden="true" />
                      ) : (
                        <Button
                          key={seatId}
                          type="button"
                          onClick={() => toggleSeat(seatId)}
                          className={`w-8 h-8 text-xs border-b-2 rounded-t-lg rounded-bl-xs cursor-pointer transition-colors shrink-0 ${
                            isSelected
                              ? "bg-black text-white dark:bg-white dark:text-black border-zinc-900 dark:border-zinc-200"
                              : isVipRow
                                ? "bg-amber-200/80 text-amber-950 dark:bg-amber-900/50 dark:text-amber-200 border-amber-500 hover:bg-amber-300/80 dark:hover:bg-amber-800/60"
                                : "bg-neutral-200 text-black dark:bg-neutral-800 dark:text-white border-zinc-500 hover:bg-neutral-300 dark:hover:bg-neutral-700"
                          }`}
                        >
                          {seatNumber}
                        </Button>
                      );

                      return (
                        <div key={seatId} className="flex items-center">
                          {seatNode}
                          {hasAisleAfter && <div className="w-3 shrink-0" aria-hidden="true" />}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
