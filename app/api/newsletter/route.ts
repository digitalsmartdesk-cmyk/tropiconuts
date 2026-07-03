import { NextResponse } from "next/server";

// Stub subscribe endpoint — swap the body for a real Mailchimp/Klaviyo call
// when an ESP is chosen. Keeping this as a route handler means the form
// component never has to change.
export async function POST(request: Request) {
  const { email } = await request.json().catch(() => ({ email: undefined }));

  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  console.log("[newsletter] subscribe request:", email);

  return NextResponse.json({ ok: true });
}
