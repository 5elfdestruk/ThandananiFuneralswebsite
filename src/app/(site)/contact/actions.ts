"use server";

import nodemailer from "nodemailer";
import { enquiryHtml, enquirySubject, enquiryText, type Enquiry } from "@/lib/contact-email";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<keyof Enquiry, string>>;
};

const TOPICS = ["Funeral arrangements", "Funeral plan enquiry", "Request a quote", "Other"];
const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");

export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Spam trap: a hidden field real visitors never fill in. Pretend it worked.
  if (str(formData.get("company"))) {
    return { status: "success", message: "Thank you. Your message has been sent." };
  }

  const data: Enquiry = {
    name: str(formData.get("name")),
    phone: str(formData.get("phone")),
    email: str(formData.get("email")),
    topic: str(formData.get("topic")),
    message: str(formData.get("message")),
  };

  const errors: ContactState["errors"] = {};
  if (data.name.length < 2 || data.name.length > 100) errors.name = "Please enter your full name.";
  if (!/^[+\d][\d\s()-]{8,19}$/.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (data.email && (data.email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)))
    errors.email = "Please enter a valid email address, or leave it blank.";
  if (!TOPICS.includes(data.topic)) data.topic = "Other";
  if (data.message.length < 5) errors.message = "Please tell us a little about how we can help.";
  if (data.message.length > 5000) errors.message = "Please keep your message under 5000 characters.";

  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", errors };
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    console.error("[contact] Email is not configured: set SMTP_HOST, SMTP_USER, SMTP_PASS and CONTACT_TO in .env.local");
    return {
      status: "error",
      message: "Sorry, we couldn’t send your message right now. Please call or WhatsApp us instead.",
    };
  }

  const port = Number(SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: { name: "Thandanani Funerals Website", address: SMTP_USER },
      to: CONTACT_TO,
      replyTo: data.email ? { name: data.name, address: data.email } : undefined,
      subject: enquirySubject(data),
      text: enquiryText(data),
      html: enquiryHtml(data),
    });
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return {
      status: "error",
      message: "Sorry, we couldn’t send your message right now. Please call or WhatsApp us instead.",
    };
  }

  return {
    status: "success",
    message: `Thank you, ${data.name.split(" ")[0]}. Your message has been sent and we’ll be in touch soon.`,
  };
}
