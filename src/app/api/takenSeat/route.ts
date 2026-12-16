import { list } from "@vercel/blob";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const movieId = searchParams.get("movieId")?.trim();
  const date = searchParams.get("date")?.trim();
  const time = searchParams.get("time")?.trim();
  const hall = searchParams.get("hall")?.trim();

  if (!movieId || !date || !time || !hall) {
    return NextResponse.json({ error: "Missing seat query parameters" }, { status: 400 });
  }

  const normalizedTime = time.replace(":", "-");

  try {
    const prefix = `seatData/${movieId}/${date}/${normalizedTime}/${hall}/`;
    const result = await list({ prefix });
    const takenSeats = result.blobs
      .map((blob) => blob.pathname.slice(prefix.length).replace(/\.json$/, ""))
      .filter((seat) => /^[A-J]\d{1,2}$/.test(seat));

    return NextResponse.json({ takenSeats: [...new Set(takenSeats)] });
  } catch (error) {
    console.error("Failed to load reserved seats", error);
    return NextResponse.json({ error: "Could not load reserved seats" }, { status: 500 });
  }
}
