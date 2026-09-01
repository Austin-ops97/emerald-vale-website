import { NextResponse } from "next/server";

const recipients = [
  "austin@emeraldvalestudios.com",
  "ryan@emeraldvalestudios.com",
  "connect@emeraldvalestudios.com",
];

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
  }

  const body = await request.json();
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const company = String(body.company ?? "").trim();
  const projectType = String(body.projectType ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !email || !projectType || !message) {
    return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company || "Not provided");
  const safeProjectType = escapeHtml(projectType);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const resendResponse = await fetch("https://api.resend.com/emails", {
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL || "Emerald Vale <connect@emeraldvalestudios.online>",
      to: recipients,
      reply_to: email,
      subject: `New Emerald Vale project inquiry from ${name}`,
      html: `
        <h2>New project inquiry</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Work email:</strong> ${safeEmail}</p>
        <p><strong>Company:</strong> ${safeCompany}</p>
        <p><strong>Project type:</strong> ${safeProjectType}</p>
        <p><strong>Project context:</strong></p>
        <p>${safeMessage}</p>
      `,
    }),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  if (!resendResponse.ok) {
    return NextResponse.json({ error: "Email service rejected the inquiry." }, { status: 502 });
  }

  return NextResponse.json({ sent: true });
}
