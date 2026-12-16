"use client";

import { ArrowDown, CheckCircle2, Tv } from "lucide-react";
import { format, parseISO } from "date-fns";
import { QRCodeSVG } from "qrcode.react";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { toPng } from "html-to-image";

const subscribeToOrigin = () => () => {};
const getOrigin = () => window.location.origin;
const getServerOrigin = () => "";

export interface TicketBooking {
  ticketId: string;
  name: string;
  phoneNumber: string;
  seat: string[];
  date: string | number;
  time: string | number;
  movieId: string | number;
  Title: string;
  movieHall: string;
  movieImage: string | null;
  total: number;
  status?: string;
  checkedInAt?: string;
  createdAt?: string;
}

export function TicketView({ ticket, error }: { ticket: TicketBooking | null; error?: string }) {
  const origin = useSyncExternalStore(subscribeToOrigin, getOrigin, getServerOrigin);
  const posterUrl = ticket?.movieImage ? `https://image.tmdb.org/t/p/w500${ticket.movieImage}` : undefined;

  const formattedDate = ticket && typeof ticket.date === "string" ? format(parseISO(ticket.date), "EEEE, MMMM d, yyyy") : "Not selected";

  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const isStaffScan = typeof window !== "undefined" && (new URLSearchParams(window.location.search).get("qr") === "1" || new URLSearchParams(window.location.search).get("staff") === "1");

  const [staffPin, setStaffPin] = useState("");
  const [checkedIn, setCheckedIn] = useState(ticket?.status === "checked_in");
  const [checkedInAt, setCheckedInAt] = useState<string | undefined>(ticket?.checkedInAt);
  const [checkingIn, setCheckingIn] = useState(false);
  const [pinError, setPinError] = useState("");

  const handleCheckInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticket || checkedIn || checkingIn) return;

    setCheckingIn(true);
    setPinError("");

    try {
      const response = await fetch(`/api/checkin/${ticket.ticketId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: staffPin.trim() }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        setPinError(result?.error ?? "WRONG PIN");
        return;
      }

      setCheckedIn(true);
      setCheckedInAt(result?.checkedInAt ?? new Date().toISOString());
      setStaffPin("");
    } catch (err) {
      console.error("Failed to check in ticket:", err);
      setPinError("Check-in failed. Try again.");
    } finally {
      setCheckingIn(false);
    }
  };

  const download = async () => {
    if (!ticket) return;
    const node = document.getElementById(`ticket-${ticket.ticketId}`);
    if (!node) return;

    setDownloading(true);
    try {
      const dataUrl = await toPng(node, { pixelRatio: 2, cacheBust: true });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `box-office-ticket-${ticket.ticketId}.png`;
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  const share = async () => {
    if (!ticket) return;
    const url = `${window.location.origin}/ticket/${ticket.ticketId}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: `${ticket.Title} ticket`, url });
      } catch {
        return;
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full px-4 pt-6 pb-20 flex justify-center items-start">
      <div className="flex flex-col w-full max-w-[24rem] sm:max-w-[26rem]">
        <div className="text-lg sm:text-[20px] font-semibold">{isStaffScan ? "Ticket check-in" : "Booking confirmed"}</div>

        {error && <div className="mt-5 text-sm text-red-500">{error}</div>}

        {ticket && (
          <div id={`ticket-${ticket.ticketId}`} className="mt-4 sm:mt-5 border border-[#262626] rounded-[18px] flex flex-col gap-3 w-full bg-[#111111] text-white overflow-hidden">
            <div className="border-b border-[#262626] h-9 bg-[#e5e5e5] flex text-[#171717] px-3.5 text-xs sm:text-[14px] items-center justify-between">
              <div className="flex items-center gap-1.5 font-semibold">
                <Tv className="w-3.5 h-3.5" />
                Box Office
              </div>
              <div className="tracking-wider text-[11px] sm:text-[12px] font-medium">ADMIT {ticket.seat.length}</div>
            </div>

            <div className="p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex flex-row gap-3 items-start">
                {posterUrl && <Image src={posterUrl} alt={ticket.Title} width={112} height={168} className="h-32 w-22 sm:h-36 sm:w-24 shrink-0 rounded-lg object-cover" />}
                <div className="min-w-0">
                  <div className="text-lg sm:text-[22px] leading-tight font-bold break-words">{ticket.Title}</div>
                  <div className="text-xs sm:text-sm text-[#A1A1A1] mt-1">{formattedDate}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-8 text-[12px] text-[#A1A1A1] pt-2.5 border-t border-[#222222]">
                <div className="flex flex-col gap-0.5">
                  <div>Showtime</div>
                  <div className="font-semibold text-base sm:text-[18px] text-white">{ticket.time}</div>
                </div>
                <div className="flex flex-col gap-0.5">
                  <div>Hall</div>
                  <div className="font-semibold text-base sm:text-[18px] text-white">{ticket.movieHall}</div>
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <div>Seats</div>
                  <div className="flex flex-wrap gap-1.5">
                    {ticket.seat.map((a) => (
                      <span key={a} className="border border-[#404040] bg-[#1a1a1a] px-2 py-0.5 text-white rounded text-xs sm:text-[13px] font-medium">
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-1 pt-3 border-t border-[#222222] flex flex-col gap-0.5">
                <div className="text-[12px] text-[#A1A1A1]">Ticket holder</div>
                <div className="text-[15px] sm:text-[16px] font-semibold text-white break-words">{ticket.name}</div>
                <div className="text-xs sm:text-[14px] tracking-widest text-[#A1A1A1]">{ticket.phoneNumber.slice(0, 6).replace(/./g, "•").concat(ticket.phoneNumber.slice(6))}</div>
                <div className="text-sm sm:text-[15px] font-semibold text-white mt-1">
                  Total <span className="ml-2">₮ {ticket.total.toLocaleString()}</span>
                </div>
                <div className="text-[11px] text-[#737373] mt-1 tracking-wide break-all">{ticket.ticketId || "SAMPLE_TICKET_PREVIEW1"}</div>
              </div>

              {!isStaffScan && (
                <div className="flex flex-col justify-center items-center w-full pt-2">
                  {origin && <QRCodeSVG size={120} className="flex justify-center items-center w-fit p-1.5 rounded bg-white" value={`${origin}/ticket/${ticket.ticketId}?qr=1`} />}
                  <div className="text-[12px] font-semibold mt-1.5">Scan at the entrance</div>
                </div>
              )}
            </div>
          </div>
        )}

        {isStaffScan && ticket && (
          <div className="mt-4 rounded-[18px] border border-[#262626] bg-[#111111] p-4 flex flex-col gap-3 text-white">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[15px] font-semibold">Staff admission</div>
              <div className={`text-[12px] flex items-center gap-1 ${checkedIn ? "text-emerald-400 font-medium" : "text-[#A1A1A1]"}`}>
                {checkedIn && <CheckCircle2 className="w-3.5 h-3.5" />}
                {checkedIn ? "Checked in" : "Awaiting check-in"}
              </div>
            </div>

            {checkedIn ? (
              <div className="rounded-[10px] border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-3 flex flex-col gap-1">
                <div className="text-sm font-medium text-emerald-300">
                  Admitted · {ticket.seat.length} {ticket.seat.length === 1 ? "guest" : "guests"} ({ticket.seat.join(", ")})
                </div>
                {checkedInAt && <div className="text-xs text-emerald-200/70">Checked in at {format(new Date(checkedInAt), "MMM d, yyyy · HH:mm")}</div>}
              </div>
            ) : (
              <form onSubmit={handleCheckInSubmit} className="flex flex-col gap-2">
                <label htmlFor="staff-pin" className="text-[12px] text-[#A1A1A1]">
                  Staff PIN
                </label>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <input
                    id="staff-pin"
                    type="password"
                    value={staffPin}
                    onChange={(e) => {
                      setStaffPin(e.target.value);
                      if (pinError) setPinError("");
                    }}
                    disabled={checkingIn}
                    className="flex-1 min-w-0 rounded-[8px] border border-[#333333] bg-[#171717] px-3 h-10 text-sm text-white focus:outline-none focus:border-[#525252] disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={checkingIn || !staffPin.trim()}
                    className={`px-4 h-10 rounded-[8px] text-sm font-medium shrink-0 transition ${
                      staffPin.trim() && !checkingIn ? "bg-white text-black hover:bg-neutral-200 cursor-pointer" : "bg-[#3a3a3a] text-[#7a7a7a] cursor-not-allowed"
                    }`}
                  >
                    {checkingIn ? "Checking in..." : "Check in ticket"}
                  </button>
                </div>
              </form>
            )}

            {pinError && <div className="text-xs text-red-400">{pinError}</div>}

            <div className="text-[12px] text-[#737373]">{checkedIn ? "This ticket has already been used for entry." : "Checking in admits everyone on this ticket."}</div>
          </div>
        )}

        {!isStaffScan && (
          <>
            <div className="text-[14px] font-semibold mt-4">Save your ticket before you leave.</div>
            <div className="text-[14px] text-[#A1A1A1] mt-1">Download it or take a screenshot with the QR code visible.</div>
            <div className="flex gap-2 mt-4 w-full">
              <button
                type="button"
                onClick={download}
                disabled={downloading}
                className="flex flex-1 h-12 rounded-[7px] items-center justify-center gap-1.5 text-sm font-medium bg-black dark:bg-white text-white dark:text-black disabled:opacity-60 cursor-pointer"
              >
                <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5" /> {downloading ? "Saving..." : "Download ticket"}
              </button>
              <button
                type="button"
                onClick={share}
                className="w-24 sm:w-28 h-12 rounded-[7px] flex items-center justify-center text-sm font-medium border border-neutral-300 dark:border-neutral-700 shrink-0 cursor-pointer"
              >
                {copied ? "Copied" : "Share"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
