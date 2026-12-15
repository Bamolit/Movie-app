import { get, put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";

const STAFF_PIN = process.env.STAFF_PIN ?? "1234";

type CheckinContext = {
  params: Promise<{ ticketId: string }>;
};

export async function PATCH(request: NextRequest, context: CheckinContext) {
  const { ticketId } = await context.params;
  const body = await request.json().catch(() => null);
  const pin = typeof body?.pin === "string" ? body.pin.trim() : "";

  if (pin !== STAFF_PIN) {
    return NextResponse.json({ error: "WRONG PIN" }, { status: 401 });
  }

  if (!ticketId) {
    return NextResponse.json({ error: "Missing ticketId" }, { status: 400 });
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
    await put(pathname, JSON.stringify({ ...ticketData, status: "checked_in", checkedInAt }), {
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
