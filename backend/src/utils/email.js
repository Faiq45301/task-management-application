import dotenv from "dotenv";
dotenv.config();

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM_EMAIL = "onboarding@resend.dev";

export async function sendResetEmail({ to, name, resetUrl }) {
  if (!RESEND_API_KEY) {
    console.warn("⚠️ No RESEND_API_KEY set — skipping email send. Reset URL:", resetUrl);
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to,
      subject: "Reset your password",
      html: `
        <p>Hi ${name || ""},</p>
        <p>You requested a password reset.</p>
        <p><a href="${resetUrl}">Click here to reset your password</a></p>
        <p>This link is valid for 1 hour.</p>
      `,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("Failed to send email:", text);
  }
}
