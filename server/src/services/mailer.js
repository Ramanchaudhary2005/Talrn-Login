import nodemailer from 'nodemailer';

const smtpUser = process.env.GMAIL_USER;
const smtpPass = process.env.GMAIL_APP_PASSWORD; // Use App Password, not account password

let transporter;
export function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: smtpUser,
        pass: smtpPass
      }
    });
  }
  return transporter;
}

export async function sendOtpEmail(to, code) {
  const tx = getTransporter();
  const info = await tx.sendMail({
    from: `Talrn Auth <${smtpUser}>`,
    to,
    subject: 'Your Talrn verification code',
    text: `Your verification code is ${code}. It expires in 10 minutes.`,
    html: `<p>Your verification code is <strong>${code}</strong>. It expires in 10 minutes.</p>`
  });
  return info.messageId;
}


