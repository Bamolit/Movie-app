import { get, put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";

const STAFF_PIN = process.env.STAFF_PIN ?? "1234";

export async function PATCH(request: NextRequest, context: { params: Promise<{ ticketId: string }> }) {
  const { ticketId } = await context.params;
  const body = await request.json().catch(() => null);
  const pin = typeof body?.pin === "string" ? body.pin.trim() : "";

  if (pin !== STAFF_PIN) return NextResponse.json({ error: "WRONG PIN" }, { status: 401 });
  if (!ticketId) return NextResponse.json({ error: "Missing ticketId" }, { status: 400 });

  try {
    const blobResult = await get(`ticketData/${ticketId}.json`, { access: "private" });
    if (!blobResult?.stream) return NextResponse.json({ error: "Ticket not found" }, { status: 404 });

    const ticketData = await new Response(blobResult.stream).json();
    if (ticketData.status === "checked_in") {
      return NextResponse.json({ error: "Ticket is already checked in", checkedInAt: ticketData.checkedInAt }, { status: 409 });
    }

    const checkedInAt = new Date().toISOString();
    await put(`ticketData/${ticketId}.json`, JSON.stringify({ ...ticketData, status: "checked_in", checkedInAt }), {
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
