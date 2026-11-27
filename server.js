const express = require("express");
const nodemailer = require("nodemailer");
const crypto = require("crypto");
const path = require("path");
require("dotenv").config();
const app = express();
app.use(express.json({ limit: "10kb" }));
app.use(express.static(__dirname));
const otpStore = new Map();
const sendCooldown = new Map();
const hasSmtp = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_FROM);
const transporter = hasSmtp ? nodemailer.createTransport({
  host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587),
  secure: String(process.env.SMTP_SECURE || "false") === "true",
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
}) : null;
const hash = value => crypto.createHash("sha256").update(value).digest("hex");
// Fixed OTP for this classroom demo only. Never use a fixed OTP on a public/production site.
const DEMO_OTP = "0515";
app.post("/api/otp/send", async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "Enter a valid email address." });
  const last = sendCooldown.get(email) || 0;
  if (Date.now() - last < 30000) return res.status(429).json({ error: "Please wait 30 seconds before requesting another OTP." });
  const code = DEMO_OTP;
  otpStore.set(email, { digest: hash(code), expires: Date.now() + 5 * 60 * 1000, attempts: 0 });
  sendCooldown.set(email, Date.now());
  try {
    if (transporter) {
      await transporter.sendMail({ from: process.env.SMTP_FROM, to: email, subject: "Your FoodExpress login OTP", text: `Your FoodExpress OTP is ${code}. It expires in 5 minutes. Do not share this code.` });
      return res.json({ ok: true, demo: true, demoCode: DEMO_OTP });
    }
    console.log(`[FoodExpress demo OTP] ${email}: ${code}`);
    return res.json({ ok: true, demo: true, demoCode: code });
  } catch (error) {
    otpStore.delete(email);
    return res.status(500).json({ error: "Could not send OTP email. Check SMTP settings." });
  }
});
app.post("/api/otp/verify", (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const code = String(req.body.code || "");
  const record = otpStore.get(email);
  if (!record || Date.now() > record.expires) { otpStore.delete(email); return res.status(400).json({ error: "OTP expired. Request a new one." }); }
  record.attempts += 1;
  if (record.attempts > 5) { otpStore.delete(email); return res.status(429).json({ error: "Too many attempts. Request a new OTP." }); }
  if (!/^\d{4}$/.test(code) || hash(code) !== record.digest) return res.status(400).json({ error: "Incorrect OTP. Please try again." });
  otpStore.delete(email);
  res.json({ ok: true });
});
const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`FoodExpress running at http://localhost:${port}`));
