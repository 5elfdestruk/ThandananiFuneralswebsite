import "server-only";

export type Enquiry = {
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
};

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

function receivedAt() {
  return new Intl.DateTimeFormat("en-ZA", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Africa/Johannesburg",
  }).format(new Date());
}

export function enquirySubject(e: Enquiry) {
  return `New enquiry: ${e.topic} from ${e.name}`;
}

export function enquiryText(e: Enquiry) {
  return [
    "NEW WEBSITE ENQUIRY: THANDANANI FUNERALS",
    "",
    `Received: ${receivedAt()}`,
    `Enquiry:  ${e.topic}`,
    `Name:     ${e.name}`,
    `Phone:    ${e.phone}`,
    `Email:    ${e.email || "(not given)"}`,
    "",
    "Message:",
    e.message,
    "",
    "Sent from the contact form on the Thandanani Funerals website.",
  ].join("\n");
}

export function enquiryHtml(e: Enquiry) {
  const tel = e.phone.replace(/[^\d+]/g, "");
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 0;width:120px;vertical-align:top;font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#5a6478;">${label}</td>
      <td style="padding:10px 0;font-size:16px;color:#16203a;">${value}</td>
    </tr>`;

  return `<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fb;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e6eaf0;">
        <tr>
          <td style="height:6px;font-size:0;line-height:0;background:#243f9c;background-image:linear-gradient(90deg,#243f9c,#2bcfd0,#ffc400,#ff4a1c);">&nbsp;</td>
        </tr>
        <tr>
          <td style="padding:28px 32px 8px;">
            <div style="font-size:13px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#ff4a1c;">New website enquiry</div>
            <h1 style="margin:8px 0 4px;font-size:24px;line-height:1.3;color:#16203a;">${escape(e.topic)}</h1>
            <div style="font-size:14px;color:#5a6478;">${escape(receivedAt())}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:8px 32px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e6eaf0;">
              ${row("Name", escape(e.name))}
              ${row("Phone", `<a href="tel:${escape(tel)}" style="color:#243f9c;text-decoration:none;font-weight:600;">${escape(e.phone)}</a>`)}
              ${row("Email", e.email ? `<a href="mailto:${escape(e.email)}" style="color:#243f9c;text-decoration:none;">${escape(e.email)}</a>` : '<span style="color:#5a6478;">Not given</span>')}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:8px 32px 28px;">
            <div style="font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#5a6478;margin-bottom:8px;">Message</div>
            <div style="background:#f4f7fb;border-left:4px solid #2bcfd0;border-radius:8px;padding:16px 18px;font-size:16px;line-height:1.6;color:#16203a;white-space:pre-wrap;">${escape(e.message)}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:0 32px 32px;">
            <a href="tel:${escape(tel)}" style="display:inline-block;background:#ffb000;background-image:linear-gradient(90deg,#ffc400,#ff4a1c);color:#16203a;font-weight:700;font-size:15px;text-decoration:none;padding:12px 22px;border-radius:999px;">Call ${escape(e.name.split(" ")[0])} back</a>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 32px;background:#f4f7fb;font-size:12px;color:#5a6478;text-align:center;">
            Sent from the contact form on the Thandanani Funerals website.${e.email ? " Reply to this email to answer them directly." : ""}
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}
