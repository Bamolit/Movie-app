"use client";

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

  return (
    <div className="mx-auto w-fit flex flex-col items-start">
      <Booking date={date} time={time} handleDate={handleDate} handleTime={handleTime} />

      <div className="flex items-start gap-4 mt-5 w-full">
        <Seats movie={{ hall }} date={date} time={time} seat={seat} handleSeat={handleSeat} takenSeats={[]} />
        <Payment date={date} time={time} seat={seat} hall={hall} movieTitle={movieTitle} movieId={movieId} posterPath={posterPath} />
      </div>
    </div>
  );
};
