import { get, put } from "@vercel/blob";
import { NextResponse } from "next/server";

const STAFF_PIN = process.env.STAFF_PIN ?? "1234";

export async function PATCH(request: Request, context: { params: Promise<{ ticketId: string }> }) {
  const { ticketId } = await context.params;
  const body = await request.json().catch(() => null);
  const pin = typeof body?.pin === "string" ? body.pin.trim() : "";

  if (pin !== STAFF_PIN) {
    return NextResponse.json({ error: "WRONG PIN" }, { status: 401 });
  }

  const pathname = `ticketData/${ticketId}.json`;

  try {
    const blobResult = await get(pathname, { access: "private" });
    if (!blobResult || blobResult.statusCode !== 200 || !blobResult.stream) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
    }

    const rawText = await new Response(blobResult.stream).text();
    const ticketData = JSON.parse(rawText);

    if (ticketData.status === "checked_in") {
      return NextResponse.json({ error: "Ticket is already checked in", checkedInAt: ticketData.checkedInAt }, { status: 409 });
    }

    const checkedInAt = new Date().toISOString();
    const updatedTicket = {
      ...ticketData,
      status: "checked_in",
      checkedInAt,
    };

    await put(pathname, JSON.stringify(updatedTicket), {
      access: "private",
      contentType: "application/json",
      allowOverwrite: true,
    });

    return NextResponse.json({ status: "checked_in", checkedInAt });
  } catch (error) {
    console.error("Failed to check in ticket:", error);
    return NextResponse.json({ error: "Could not check in ticket" }, { status: 500 });
  }
}
