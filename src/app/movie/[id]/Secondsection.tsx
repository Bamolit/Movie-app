"use client";

import { useEffect, useState } from "react";
import { addDays, format } from "date-fns";
import { Booking } from "./Booking";
import { Seats } from "./Seats";
import { Payment } from "./payment";
import { useCustomfilter } from "./hook/useCustomfilter";

type SecondsectionProps = {
  hall: string;
  movieTitle: string;
  movieId: number;
  posterPath: string | null;
};

export const Secondsection = ({ hall, movieTitle, movieId, posterPath }: SecondsectionProps) => {
  const { date, time, seat, handleDate, handleTime, handleSeat } = useCustomfilter();
  const [takenSeatState, setTakenSeatState] = useState<{ key: string; seats: string[] }>({ key: "", seats: [] });

  useEffect(() => {
    if (date === null || !time) return;

    let cancelled = false;
    const bookingDate = format(addDays(new Date(), date), "yyyy-MM-dd");
    const key = `${movieId}|${bookingDate}|${time}|${hall}`;

    const loadTakenSeats = async () => {
      const params = new URLSearchParams({
        movieId: String(movieId),
        date: bookingDate,
        time: String(time),
        hall,
      });

      const response = await fetch(`/api/takenSeat?${params.toString()}`);

      if (!response.ok) {
        console.error("Failed to load taken seats");
        return;
      }

      const data = await response.json();
      if (!cancelled) {
        setTakenSeatState({
          key,
          seats: Array.isArray(data.takenSeats) ? data.takenSeats : [],
        });
      }
    };

    loadTakenSeats();

    const refreshTakenSeats = () => {
      if (document.visibilityState === "visible") loadTakenSeats();
    };

    window.addEventListener("focus", refreshTakenSeats);
    document.addEventListener("visibilitychange", refreshTakenSeats);

    return () => {
      cancelled = true;
      window.removeEventListener("focus", refreshTakenSeats);
      document.removeEventListener("visibilitychange", refreshTakenSeats);
    };
  }, [movieId, date, time, hall]);

  const currentKey = date !== null && time ? `${movieId}|${format(addDays(new Date(), date), "yyyy-MM-dd")}|${time}|${hall}` : "";
  const takenSeats = takenSeatState.key === currentKey ? takenSeatState.seats : [];
  const availableSelectedSeats = seat.filter((seatId) => !takenSeats.includes(seatId));

  return (
    <div className="mx-auto w-full max-w-fit px-4 sm:px-0 flex flex-col items-start">
      <Booking date={date} time={time} handleDate={handleDate} handleTime={handleTime} />

      <div className="flex flex-col lg:flex-row items-stretch lg:items-start gap-4 mt-5 w-full">
        <Seats movie={{ hall }} date={date} time={time} seat={availableSelectedSeats} handleSeat={handleSeat} takenSeats={takenSeats} />
        <Payment
          date={date}
          time={time}
          seat={availableSelectedSeats}
          hall={hall}
          movieTitle={movieTitle}
          movieId={movieId}
          posterPath={posterPath}
          onBookingConfirmed={(confirmedSeats) => {
            setTakenSeatState((previous) => ({
              key: currentKey,
              seats: [...new Set([...(previous.key === currentKey ? previous.seats : []), ...confirmedSeats])],
            }));
            handleSeat(seat.filter((seatId) => !confirmedSeats.includes(seatId)));
          }}
        />
      </div>
    </div>
  );
};
