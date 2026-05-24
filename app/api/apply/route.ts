import { NextRequest, NextResponse } from "next/server";
import { saveApplication } from "@/lib/store";

type AppData = {
  name: string; email: string; college: string; gradYear: string;
  tiktok: string; instagram: string; videoUrl: string;
  experienced: boolean; pitch: string;
};

async function saveToNotion(data: AppData) {
  const res = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
      "Content-Type": "application/json",
      "Notion-Version": "2022-06-28",
    },
    body: JSON.stringify({
      parent: { database_id: process.env.NOTION_DATABASE_ID },
      properties: {
        Name:        { title:     [{ text: { content: data.name } }] },
        Email:       { email:     data.email },
        College:     { rich_text: [{ text: { content: data.college } }] },
        "Grad Year": { rich_text: [{ text: { content: data.gradYear } }] },
        TikTok:      { rich_text: [{ text: { content: data.tiktok } }] },
        Instagram:   { rich_text: [{ text: { content: data.instagram } }] },
        "Video URL": { url:       data.videoUrl },
        Experienced: { checkbox:  data.experienced },
        Pitch:       { rich_text: [{ text: { content: data.pitch } }] },
        Submitted:   { date:      { start: new Date().toISOString() } },
      },
    }),
  });
  if (!res.ok) throw new Error(`Notion error: ${await res.text()}`);
}

async function sendEmail(data: AppData) {
  const html = `
    <h2>New Creator Application 💋</h2>
    <p><strong>${data.name}</strong> — ${data.email}</p>
    <p>${data.college}${data.gradYear ? `, Class of ${data.gradYear}` : ""}</p>
    <hr/>
    <p>TikTok: ${data.tiktok || "—"} &nbsp;|&nbsp; Instagram: ${data.instagram || "—"}</p>
    <p><a href="${data.videoUrl}">Video sample ↗</a></p>
    <p>Ditto experience: ${data.experienced ? "Yes ✅" : "Not yet"}</p>
    <hr/>
    <h3>Pitch</h3>
    <p style="white-space:pre-wrap">${data.pitch}</p>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Ditto Applications <onboarding@resend.dev>",
      to:   [process.env.NOTIFY_EMAIL ?? "jane@ditto.ai"],
      subject: `New application: ${data.name} (${data.college})`,
      html,
    }),
  });
  if (!res.ok) throw new Error(`Resend error: ${await res.text()}`);
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  const { name, email, college, gradYear, tiktok, instagram, videoUrl, experienced, pitch } = body;

  if (!name?.trim() || !email?.trim() || !college?.trim() || !videoUrl?.trim() || !pitch?.trim()) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const data: AppData = {
    name:       name.trim(),
    email:      email.trim(),
    college:    college.trim(),
    gradYear:   gradYear?.trim() ?? "",
    tiktok:     tiktok?.trim() ?? "",
    instagram:  instagram?.trim() ?? "",
    videoUrl:   videoUrl.trim(),
    experienced: experienced === true,
    pitch:      pitch.trim(),
  };

  const notionConfigured = process.env.NOTION_TOKEN && process.env.NOTION_DATABASE_ID;
  const resendConfigured = process.env.RESEND_API_KEY;

  // Run both in parallel; swallow errors so the user still gets success UX
  await Promise.allSettled([
    notionConfigured ? saveToNotion(data) : Promise.resolve(saveApplication(data)),
    resendConfigured ? sendEmail(data)    : Promise.resolve(),
  ]);

  return NextResponse.json({ success: true });
}
