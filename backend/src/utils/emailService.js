import nodemailer from "nodemailer";

const hasSmtpConfig = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_PORT && process.env.SMTP_USER && process.env.SMTP_PASS);

export const sendOtpEmail = async ({ email, name, otp }) => {
  if (!hasSmtpConfig()) {
    console.log(`FlowForge signup OTP for ${email}: ${otp}`);
    return { delivered: false };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: email,
    subject: "Your FlowForge verification code",
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#172026">
        <h2>Verify your FlowForge account</h2>
        <p>Hi ${name || "there"},</p>
        <p>Use this OTP to complete your signup:</p>
        <p style="font-size:28px;font-weight:700;letter-spacing:6px">${otp}</p>
        <p>This code expires in 10 minutes.</p>
      </div>
    `
  });

  return { delivered: true };
};
