"use client";
import { Nameinput } from "@/app/input/Nameinput";
import { PhoneNumberinput } from "@/app/input/PhoneNumberinput";
import { Armchair, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { addDays, format } from "date-fns";
import { HALLS, HallId } from "@/constants/halls";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useForm } from "react-hook-form";
import { UserInput } from "../../../../schema/register.schema";
type PaymentProps = {
  date: number | null;
  time: string;
  seat: string[];
  hall: string;
  movieTitle: string;
};

const REGULAR_TICKET_PRICE = 20000;
const VIP_TICKET_PRICE = 40000;
const MAX_SEATS = 8;

function getSeatPrice(seatCode: string, vipRows: string[]): number {
  const rowLetter = seatCode.match(/^[A-Za-z]+/)?.[0]?.toUpperCase() ?? "";
  return vipRows.includes(rowLetter) ? VIP_TICKET_PRICE : REGULAR_TICKET_PRICE;
}

export const payment = ({ date, time, seat, hall, movieTitle }: PaymentProps) => {
  const { control } = useForm<UserInput>({
    defaultValues: { name: "", phoneNumber: "" },
  });
  const hallConfig = hall in HALLS ? HALLS[hall as HallId] : undefined;
  const vipRows = hallConfig?.vipRows ?? [];

  const selectedDateLabel = date !== null ? format(addDays(new Date(), date), "MMM d y") : "Select date";

  const selectedTimeLabel = time;

  const isOverLimit = seat.length > MAX_SEATS;
  const activeSeats = seat.slice(0, MAX_SEATS);

  const totalPrice = activeSeats.reduce((sum, seatCode) => sum + getSeatPrice(seatCode, vipRows), 0);

  return (
    <div>
      <div className="w-75 min-h-84 border lg-w-74 border-[#E5E5E5] rounded-xl p-4 flex-col">
        <div className="font-semibold text-sm flex gap-3">
          <Armchair className="text-red-500" size={18} /> Your selection
        </div>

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
                <div key={seatCode} className="flex items-center gap-5 border border-red-500 rounded-lg justify-center text-[14px]">
                  <div className="flex items-center ">
                    <span className="font-semibold text-black dark:text-white">{seatCode}</span>

                    {isVip && <span className="text-[9px] font-medium px-1 rounded bg-amber-100 text-amber-800">VIP</span>}
                  </div>
                  <span className="font-medium text-black dark:text-white shrink-0">₮{seatPrice}</span>
                </div>
              );
            })
          ) : (
            <div className="col-span-2 text-[#A1A1A1] text-sm">Your perfect seats are waiting</div>
          )}
        </div>

        {isOverLimit && <div className="text-xs text-red-500 mt-2">Хамгийн ихдээ {MAX_SEATS} суудал сонгох боломжтой.</div>}

        <div className="border border-[#A1A1A1] mt-5"></div>

        <div className="mt-5 flex justify-between items-baseline">
          <div className="text-[#A1A1A1] text-sm">{activeSeats.length} Seats</div>
          <div className="text-2xl font-semibold">₮{totalPrice.toLocaleString()}</div>
        </div>
        <Popover>
          <PopoverTrigger
            render={
              <Button
                disabled={activeSeats.length === 0 || date === null}
                className="flex w-full text-sm gap-2 text-white dark:text-black bg-black dark:bg-white disabled:opacity-40 rounded-xl items-center justify-center mt-5 px-4 py-4"
              >
                Continue <ArrowRight size={18} />
              </Button>
            }
          />
          <PopoverContent className="w-lg h-135 flex flex-col p-4">
            <div className="text-2xl font-semibold">You're almost there</div>
            <div className="text-sm text-[#737373]">Add your details to reserve these seats. No payment is collected in this</div>
            <div className="text-sm text-[#737373]">learning app</div>
            <div className="w-120 border rounded-xl h-30 p-3">
              <div className="font-semibold text-sm mt-1">{movieTitle}</div>
              <div className="text-[#737373] text-xs mt-1">
                {selectedDateLabel} {time} Seats {hall}
              </div>
              <div className="w-full border border-[#737373] mt-5"></div>
              <div className="flex justify-between mt-2 items-center">
                <div>{seat.length} tickets</div>
                <div>{totalPrice} ₮</div>
              </div>
            </div>
            <Nameinput control={control} />
            <PhoneNumberinput control={control} />
            <Button className="mt-4 h-12 flex gap-2">
              <ShieldCheck size={12} /> Confirm booking.₮ {totalPrice}
            </Button>
            <div className="text-sm text-[#737373] text-center">Keep your ticket link private. Your QR code is your entry pass.</div>
          </PopoverContent>
        </Popover>

        <div className="text-xs text-[#737373] text-center mt-5">Seats are reserved when you confirm your booking.</div>
      </div>
    </div>
  );
};
