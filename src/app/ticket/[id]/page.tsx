import { get } from "@vercel/blob";
import { notFound } from "next/navigation";
import { TicketView, type TicketBooking } from "@/app/movie/[id]/TicketView";
import { requestMovieDetail } from "@/lib/tmdb";

export const instant = false;

export default async function TicketPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    notFound();
  }

  let ticket: TicketBooking | null = null;

  try {
    const blob = await get(`ticketData/${id}.json`, { access: "private" });
    if (blob?.statusCode === 200) {
      ticket = (await new Response(blob.stream).json()) as TicketBooking;
      if (!ticket.movieImage) {
        try {
          const movie = await requestMovieDetail(String(ticket.movieId));
          ticket.movieImage = movie.posterPath ?? null;
        } catch (error) {
          console.error("Could not load ticket poster", error);
        }
      }
    }
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error) {
      throw error;
    }
  }

  if (!ticket) notFound();

  return <TicketView ticket={ticket} />;
}
