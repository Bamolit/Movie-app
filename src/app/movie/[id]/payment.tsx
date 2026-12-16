"use client";

import { Nameinput } from "@/app/input/Nameinput";
import { PhoneNumberinput } from "@/app/input/PhoneNumberinput";

import { Armchair, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { addDays, format } from "date-fns";
import { HALLS, HallId } from "@/constants/halls";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useForm, useWatch } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { UserInput } from "../../../../schema/register.schema";

type PaymentProps = {
  date: number | null;
  time: string;
  seat: string[];
  hall: string;
  movieId: string | number;
  movieTitle: string;
  posterPath?: string | null;
  onBookingConfirmed?: (seats: string[]) => void;
};

const REGULAR_TICKET_PRICE = 20000;
const VIP_TICKET_PRICE = 40000;
const MAX_SEATS = 8;

function getSeatPrice(seatCode: string, vipRows: string[]): number {
  const rowLetter = seatCode.match(/^[A-Za-z]+/)?.[0]?.toUpperCase() ?? "";
  return vipRows.includes(rowLetter) ? VIP_TICKET_PRICE : REGULAR_TICKET_PRICE;
}

export const Payment = ({ date, time, seat, hall, movieId, movieTitle, posterPath = null, onBookingConfirmed }: PaymentProps) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const { control, handleSubmit } = useForm<UserInput>({
    defaultValues: { name: "", phoneNumber: "" },
  });
  const watchedValues = useWatch({ control });

  const hallConfig = hall in HALLS ? HALLS[hall as HallId] : undefined;
  const vipRows = hallConfig?.vipRows ?? [];

  const bookingDate = date !== null ? format(addDays(new Date(), date), "yyyy-MM-dd") : "";
  const selectedDateLabel = date !== null ? format(addDays(new Date(), date), "MMM d y") : "Select date";
  const selectedTimeLabel = time;

  const isOverLimit = seat.length > MAX_SEATS;
  const activeSeats = seat.slice(0, MAX_SEATS);

  const totalPrice = activeSeats.reduce((sum, seatCode) => sum + getSeatPrice(seatCode, vipRows), 0);

  const buildBookingPayload = (values: UserInput) => ({
    ...values,
    seat: activeSeats,
    date: bookingDate,
    time,
    movieId,
    Title: movieTitle,
    movieImage: posterPath,
    movieHall: hall,
    total: totalPrice,
  });

  const handleBooking = handleSubmit(
    async (values) => {
      if (date === null || !time || activeSeats.length === 0) {
        setBookingError("Өдөр, цаг болон суудлаа сонгоно уу.");
        return;
      }

      setIsSubmitting(true);
      setBookingError("");

      try {
        const response = await fetch("/api/booking", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(buildBookingPayload(values)),
        });

        const ticketResult = await response.json();

        if (!response.ok) {
          setBookingError(ticketResult.conflicts?.length ? `Seats already taken: ${ticketResult.conflicts.join(", ")}` : (ticketResult.error ?? "Could not create the ticket"));
          return;
        }

        onBookingConfirmed?.(activeSeats);
        router.push(`/ticket/${ticketResult.ticketId}`);
      } catch (error) {
        console.error(error);
        setBookingError("Could not reserve these seats. Try again.");
      } finally {
        setIsSubmitting(false);
      }
    },
    (errors) => console.log("Booking validation errors:", errors),
  );

  const isRegistrationValid = Boolean(watchedValues.name?.trim()) && Boolean(String(watchedValues.phoneNumber ?? "").trim());

  return (
    <div className="w-full lg:w-auto">
      <div className="w-full lg:w-74 min-h-84 border border-[#E5E5E5] dark:border-neutral-800 rounded-xl p-4 flex flex-col">
        <div className="font-semibold text-sm flex gap-3">
          <Armchair className="text-red-500" size={18} /> Your selection
        </div>

        <div className="font-medium text-sm mt-3">{movieTitle}</div>

        <div className="text-[#A1A1A1] text-sm mt-5">
          {selectedDateLabel}
          {selectedTimeLabel ? ` · ${selectedTimeLabel}` : ""}
          {hall ? ` · Hall ${hall}` : ""}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          {activeSeats.length > 0 ? (
            activeSeats.map((seatCode) => {
              const seatPrice = getSeatPrice(seatCode, vipRows);
              const isVip = vipRows.includes(seatCode.match(/^[A-Za-z]+/)?.[0]?.toUpperCase() ?? "");

              return (
                <div key={seatCode} className="flex items-center justify-between gap-2 border border-red-500 rounded-lg text-[14px] px-2.5 py-1.5">
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-black dark:text-white">{seatCode}</span>
                    {isVip && <span className="text-[9px] font-medium px-1 rounded bg-amber-100 text-amber-800">VIP</span>}
                  </div>
                  <span className="font-medium text-black dark:text-white shrink-0">₮{seatPrice.toLocaleString()}</span>
                </div>
              );
            })
          ) : (
            <div className="col-span-2 text-[#A1A1A1] text-sm">Your perfect seats are waiting</div>
          )}
        </div>

        {isOverLimit && <div className="text-xs text-red-500 mt-2">Хамгийн ихдээ {MAX_SEATS} суудал сонгох боломжтой.</div>}

        <div className="border-t border-[#E5E5E5] dark:border-neutral-800 mt-5"></div>

        <div className="mt-5 flex justify-between items-baseline">
          <div className="text-[#A1A1A1] text-sm">{activeSeats.length} Seats</div>
          <div className="text-2xl font-semibold">₮{totalPrice.toLocaleString()}</div>
        </div>

        <Popover>
          <PopoverTrigger
            render={
              <Button
                disabled={activeSeats.length === 0 || date === null || !time}
                className="flex w-full text-sm gap-2 text-white dark:text-black bg-black dark:bg-white disabled:opacity-40 rounded-xl items-center justify-center mt-5 px-4 py-4 cursor-pointer"
              >
                Continue <ArrowRight size={18} />
              </Button>
            }
          />
          <PopoverContent className="!fixed !left-1/2 !top-1/2 !-translate-x-1/2 !-translate-y-1/2 !transform z-50 w-[calc(100vw-2rem)] sm:w-md max-w-md max-h-[90dvh] overflow-y-auto flex flex-col gap-3 p-4 sm:p-5 rounded-2xl shadow-xl">
            <div className="text-xl sm:text-2xl font-semibold">You&apos;re almost there</div>
            <div className="text-xs sm:text-sm text-[#737373]">Add your details to reserve these seats. No payment is collected in this learning app.</div>

            <div className="w-full border border-[#E5E5E5] dark:border-neutral-800 rounded-xl p-3">
              <div className="font-semibold text-sm mt-1">{movieTitle}</div>
              <div className="text-[#737373] text-xs mt-1">
                {selectedDateLabel} {time} · Hall {hall} · Seats: {activeSeats.join(", ")}
              </div>
              <div className="w-full border-t border-[#E5E5E5] dark:border-neutral-800 mt-3 pt-2 flex justify-between items-center text-sm">
                <div>{activeSeats.length} tickets</div>
                <div className="font-semibold">₮{totalPrice.toLocaleString()}</div>
              </div>
            </div>

            <form onSubmit={handleBooking} className="flex flex-col gap-3">
              <Nameinput control={control} />
              <PhoneNumberinput control={control} />

              {bookingError && <div className="text-xs text-red-500">{bookingError}</div>}

              <Button type="submit" disabled={isSubmitting || !isRegistrationValid} className="mt-2 h-12 flex gap-2 w-full cursor-pointer">
                <ShieldCheck size={16} />
                {isSubmitting ? "Confirming..." : `Confirm booking · ₮${totalPrice.toLocaleString()}`}
              </Button>
            </form>

            <div className="text-xs text-[#737373] text-center">Keep your ticket link private. Your QR code is your entry pass.</div>
          </PopoverContent>
        </Popover>

        <div className="text-xs text-[#737373] text-center mt-5">Seats are reserved when you confirm your booking.</div>
      </div>
    </div>
  );
};
