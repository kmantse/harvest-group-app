import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  const { firstName, lastName, email, phone, subject, message } = await req.json();

  if (!firstName || !lastName || !email || !subject || !message) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: Arial, sans-serif; color: #1c1c1e; margin: 0; padding: 0; background: #f5f5f5; }
        .wrapper { max-width: 600px; margin: 0 auto; background: #fff; }
        .header { background: #1a5c35; padding: 32px 40px; }
        .header h1 { color: #c9a84c; font-size: 22px; margin: 0 0 4px; font-family: Georgia, serif; }
        .header p { color: rgba(255,255,255,0.7); font-size: 13px; margin: 0; }
        .body { padding: 36px 40px; }
        .field { margin-bottom: 20px; }
        .label { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #999; margin-bottom: 4px; }
        .value { font-size: 15px; color: #1c1c1e; }
        .message-box { background: #faf8f4; border-left: 3px solid #c9a84c; padding: 16px 20px; border-radius: 4px; margin-top: 24px; }
        .footer { background: #f5f5f5; padding: 20px 40px; text-align: center; font-size: 12px; color: #999; }
        hr { border: none; border-top: 1px solid #eee; margin: 24px 0; }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="header">
          <h1>Harvest Group Ltd.</h1>
          <p>New Contact Form Submission</p>
        </div>
        <div class="body">
          <div class="field">
            <div class="label">From</div>
            <div class="value">${firstName} ${lastName}</div>
          </div>
          <div class="field">
            <div class="label">Email</div>
            <div class="value"><a href="mailto:${email}" style="color:#1a5c35">${email}</a></div>
          </div>
          ${
            phone
              ? `<div class="field">
            <div class="label">Phone</div>
            <div class="value">${phone}</div>
          </div>`
              : ""
          }
          <div class="field">
            <div class="label">Subject</div>
            <div class="value">${subject}</div>
          </div>
          <hr />
          <div class="label">Message</div>
          <div class="message-box">
            <p style="margin:0;font-size:15px;line-height:1.6;">${message.replace(/\n/g, "<br/>")}</p>
          </div>
        </div>
        <div class="footer">
          Harvest Group Ltd. &mdash; Tema, Ghana &bull; harvestgroup.com
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    await transporter.sendMail({
      from: `"Harvest Group Website" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `[Website Enquiry] ${subject} — ${firstName} ${lastName}`,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Email send error:", err);
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 });
  }
}
