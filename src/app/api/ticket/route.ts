import { del, head, put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { z } from "zod";
import { HALLS, SHOWTIMES, type HallId } from "@/constants/halls";
import { userSchema } from "../../../../schema/register.schema";

const bookingSchema = userSchema.extend({
  movieId: z.union([z.number().int().positive(), z.string().regex(/^\d+$/)]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().refine((value) => SHOWTIMES.includes(value)),
  seat: z
    .array(z.string().regex(/^[A-J]\d{1,2}$/))
    .min(1)
    .max(8),
  Title: z.string().trim().min(1).max(200),
  movieImage: z.string().max(2048).nullable().optional(),
  movieHall: z.string().refine((value) => value in HALLS),
});

const REGULAR_TICKET_PRICE = 20000;
const VIP_TICKET_PRICE = 40000;

function isValidDate(value: string): boolean {
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function getSeatPath(movieId: string | number, date: string, time: string, hall: HallId, seat: string): string {
  return `seatData/${movieId}/${date}/${time.replace(":", "-")}/${hall}/${seat}.json`;
}

async function releaseSeatBlobs(pathnames: string[]): Promise<void> {
  if (pathnames.length > 0) {
    await del(pathnames);
  }
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = bookingSchema.safeParse(body);

  if (!parsed.success || !isValidDate(parsed.data?.date ?? "")) {
    return NextResponse.json({ error: "Invalid booking data" }, { status: 400 });
  }

  const booking = parsed.data;
  const hallId = booking.movieHall as HallId;
  const hall = HALLS[hallId];
  const uniqueSeats = new Set(booking.seat);
  const validSeats = booking.seat.every((seatId) => {
    const match = /^([A-J])(\d{1,2})$/.exec(seatId);
    if (!match) return false;

    const rowIndex = match[1].charCodeAt(0) - 65;
    const seatNumber = Number(match[2]);
    return rowIndex < hall.rows && seatNumber >= 1 && seatNumber <= hall.columns && !hall.removed.includes(seatId);
  });

  if (uniqueSeats.size !== booking.seat.length || !validSeats) {
    return NextResponse.json({ error: "Invalid seat selection" }, { status: 400 });
  }

  const ticketId = crypto.randomUUID();
  const createdSeatPaths: string[] = [];
  const vipRows = hall.vipRows;
  const total = booking.seat.reduce((sum, seatId) => {
    const row = seatId.match(/^[A-Za-z]+/)?.[0]?.toUpperCase() ?? "";
    return sum + (vipRows.includes(row) ? VIP_TICKET_PRICE : REGULAR_TICKET_PRICE);
  }, 0);

  const ticketData = {
    name: booking.name,
    phoneNumber: booking.phoneNumber,
    seat: booking.seat,
    date: booking.date,
    time: booking.time,
    movieId: booking.movieId,
    Title: booking.Title,
    movieImage: booking.movieImage ?? null,
    movieHall: hallId,
    total,
    ticketId,
  };

  try {
    for (const seatId of booking.seat) {
      const pathname = getSeatPath(booking.movieId, booking.date, booking.time, hallId, seatId);

      try {
        await put(pathname, JSON.stringify({ movieId: booking.movieId, date: booking.date, time: booking.time, hall: hallId, seat: seatId, ticketId }), {
          access: "private",
          contentType: "application/json",
        });
        createdSeatPaths.push(pathname);
      } catch (error) {
        const seatAlreadyExists = await head(pathname).then(
          () => true,
          () => false,
        );
        if (seatAlreadyExists) {
          await releaseSeatBlobs(createdSeatPaths);
          return NextResponse.json({ error: "Some seats are already taken", conflicts: [seatId] }, { status: 409 });
        }
        throw error;
      }
    }

    await put(`ticketData/${ticketId}.json`, JSON.stringify(ticketData), {
      access: "private",
      contentType: "application/json",
    });

    return NextResponse.json({ ticketId }, { status: 201 });
  } catch (error) {
    try {
      await releaseSeatBlobs(createdSeatPaths);
    } catch (cleanupError) {
      console.error("Failed to release seat data after booking error", cleanupError);
    }
    console.error("Failed to save booking data to Blob", error);
    return NextResponse.json({ error: "Could not save booking data" }, { status: 500 });
  }
}
