import nodemailer from "nodemailer";
import ejs from "ejs";
import path from "path";

type MailTemplateData = {
  name: string;
  email?: string;
  otp?: number;
  activationLink?: string;
  companyname: string;
  companylogo: string;
};

// ================= TRANSPORTER (FIXED) =================
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GOOGLE_MAIL!,
    pass: process.env.GOOGLE_APP_PASSWORD!,
  },
});

// ================= TEMPLATE RENDER =================
const renderTemplate = async (file: string, data: MailTemplateData) => {
  try {
    const filePath = path.join(__dirname, "../templates/mail", file);
    return await ejs.renderFile(filePath, data);
  } catch (error) {
    console.error("Template error:", error);
    throw new Error("Template render failed");
  }
};

// ================= EXPORT FUNCTIONS =================

export const getForgotPasswordOtpHtml = async (data: MailTemplateData) => {
  return renderTemplate("forgotPasswordOtp.ejs", data);
};

export const getAccountActivationHtml = async (data: MailTemplateData) => {
  return renderTemplate("accountActivation.ejs", data);
};

export const sendMail = async (
  to: string,
  subject: string,
  html: string
) => {
  try {
    await transporter.sendMail({
      from: process.env.GOOGLE_MAIL,
      to,
      subject,
      html,
    });
  } catch (error) {
    console.error("Mail error:", error);
    throw new Error("Mail sending failed");
  }
};