"use client";

import { Booking } from "./Booking";
import { Seats } from "./Seats";
import { payment as Payment } from "./payment";
import { useCustomfilter } from "./hook/useCustomfilter";

type SecondsectionProps = {
  hall: string;
  movieTitle: string;
};

export const Secondsection = ({ hall, movieTitle }: SecondsectionProps) => {
  const { date, time, seat, handleDate, handleTime, handleSeat } = useCustomfilter();
  const hasDateAndTime = date !== null && Boolean(time);

  return (
    <div className="mx-auto w-fit flex flex-col items-start">
      <Booking date={date} time={time} handleDate={handleDate} handleTime={handleTime} />

      <div className="flex items-start gap-4 mt-5 w-full">
        <Seats movie={{ hall }} date={date} time={time} seat={seat} handleSeat={handleSeat} />
        <Payment date={date} time={time} seat={seat} hall={hall} movieTitle={movieTitle} />
      </div>
    </div>
  );
};
