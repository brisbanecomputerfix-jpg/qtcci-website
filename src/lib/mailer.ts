import nodemailer from "nodemailer";

interface EmailPayload {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://qtcci.org.au").replace(
    /\/+$/,
    ""
  );
}

function getMailFrom(): string {
  return (
    process.env.MAIL_FROM || "QTCCI Secretariat <no-reply@qtcci.org.au>"
  );
}

function getAdminNotifyEmail(): string {
  return process.env.ADMIN_NOTIFY_EMAIL || "secretary@qtcci.org.au";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function wrapEmailLayout(title: string, bodyHtml: string): string {
  const siteUrl = getSiteUrl();
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px;background:#FAF9F6;font-family:Arial,Helvetica,sans-serif;color:#1E293B;">
  <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;overflow:hidden;">
    <div style="background:#0B1F3A;padding:24px 28px;border-bottom:3px solid #C89B3C;">
      <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#F3E8CE;font-weight:bold;">
        Queensland Turkish Chamber of Commerce &amp; Industry
      </div>
      <h1 style="margin:8px 0 0 0;font-size:22px;color:#FFFFFF;font-family:Georgia,serif;">
        ${escapeHtml(title)}
      </h1>
    </div>
    <div style="padding:28px;font-size:14px;line-height:1.6;">
      ${bodyHtml}
    </div>
    <div style="background:#F8FAFC;padding:18px 28px;border-top:1px solid #E2E8F0;font-size:12px;color:#64748B;">
      QTCCI Secretariat · PO Box 21 Brisbane Market, QLD 4106 ·
      <a href="${siteUrl}" style="color:#0B1F3A;font-weight:bold;text-decoration:none;">${siteUrl}</a>
    </div>
  </div>
</body>
</html>`;
}

export async function sendEmail(payload: EmailPayload): Promise<boolean> {
  const recipients = Array.isArray(payload.to) ? payload.to : [payload.to];
  const from = getMailFrom();

  // 1. Resend HTTP API
  if (process.env.RESEND_API_KEY) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: recipients,
          subject: payload.subject,
          html: payload.html,
          text: payload.text,
          ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
        }),
      });
      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        console.error("[QTCCI Mailer] Resend API error:", res.status, errBody);
        return false;
      }
      return true;
    } catch (err) {
      console.error("[QTCCI Mailer] Resend request failed:", err);
      return false;
    }
  }

  // 2. SMTP via Nodemailer
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const port = Number(process.env.SMTP_PORT || "587");
      const secure =
        process.env.SMTP_SECURE === "true" || port === 465;

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from,
        to: recipients.join(", "),
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
        ...(payload.replyTo ? { replyTo: payload.replyTo } : {}),
      });
      return true;
    } catch (err) {
      console.error("[QTCCI Mailer] SMTP delivery failed:", err);
      return false;
    }
  }

  // 3. Safe no-op fallback if no mail provider is configured
  console.warn(
    `[QTCCI Mailer] Email skipped (neither RESEND_API_KEY nor SMTP_* configured): "${payload.subject}" -> ${recipients.join(", ")}`
  );
  return false;
}

export async function sendInquiryNotificationEmails(inquiry: {
  id: string;
  source: string;
  fullName: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
}): Promise<void> {
  const siteUrl = getSiteUrl();
  const adminEmail = getAdminNotifyEmail();

  await Promise.allSettled([
    sendEmail({
      to: adminEmail,
      replyTo: inquiry.email,
      subject: `[QTCCI ${inquiry.source} Inquiry] ${inquiry.subject}`,
      html: wrapEmailLayout(
        `New ${inquiry.source} Inquiry`,
        `<p>A new inquiry has been submitted on the QTCCI website:</p>
         <table style="width:100%;border-collapse:collapse;margin:16px 0;">
           <tr><td style="padding:6px 0;color:#64748B;width:130px;"><strong>From:</strong></td><td>${escapeHtml(inquiry.fullName)} (${escapeHtml(inquiry.email)})</td></tr>
           ${inquiry.phone ? `<tr><td style="padding:6px 0;color:#64748B;"><strong>Phone:</strong></td><td>${escapeHtml(inquiry.phone)}</td></tr>` : ""}
           <tr><td style="padding:6px 0;color:#64748B;"><strong>Source:</strong></td><td>${escapeHtml(inquiry.source)}</td></tr>
           <tr><td style="padding:6px 0;color:#64748B;"><strong>Subject:</strong></td><td>${escapeHtml(inquiry.subject)}</td></tr>
         </table>
         <div style="background:#FAF9F6;border:1px solid #E2E8F0;border-radius:10px;padding:14px;white-space:pre-wrap;">${escapeHtml(inquiry.message)}</div>
         <p style="margin-top:20px;">
           <a href="${siteUrl}/admin" style="display:inline-block;padding:10px 18px;background:#C8102E;color:#FFFFFF;border-radius:8px;text-decoration:none;font-weight:bold;">Review in Admin Console</a>
         </p>`
      ),
      text: `New QTCCI ${inquiry.source} Inquiry\nFrom: ${inquiry.fullName} (${inquiry.email})\nPhone: ${inquiry.phone || "N/A"}\nSubject: ${inquiry.subject}\n\n${inquiry.message}\n\nReview: ${siteUrl}/admin`,
    }),
    sendEmail({
      to: inquiry.email,
      subject: `QTCCI Inquiry Confirmation — ${inquiry.subject}`,
      html: wrapEmailLayout(
        "We Received Your Inquiry",
        `<p>Dear ${escapeHtml(inquiry.fullName)},</p>
         <p>Thank you for contacting the Queensland Turkish Chamber of Commerce &amp; Industry (QTCCI). Your message regarding <strong>${escapeHtml(inquiry.subject)}</strong> has been logged with our Secretariat.</p>
         <p>Our team will review your inquiry and respond shortly.</p>
         <p style="color:#64748B;font-size:12px;">Reference ID: ${escapeHtml(inquiry.id)}</p>`
      ),
      text: `Dear ${inquiry.fullName},\n\nThank you for contacting QTCCI. We received your inquiry regarding "${inquiry.subject}" (Ref: ${inquiry.id}) and will respond shortly.`,
    }),
  ]);
}

export async function sendMembershipApplicationEmails(app: {
  id: string;
  tier: string;
  fullName: string;
  email: string;
  mobilePhone: string;
  companyName: string | null;
  industry: string | null;
  educationalInstitution: string | null;
}): Promise<void> {
  const siteUrl = getSiteUrl();
  const adminEmail = getAdminNotifyEmail();

  await Promise.allSettled([
    sendEmail({
      to: adminEmail,
      replyTo: app.email,
      subject: `[QTCCI Membership Application] ${app.tier} — ${app.fullName}`,
      html: wrapEmailLayout(
        "New Membership Application",
        `<p>A new <strong>${escapeHtml(app.tier)}</strong> membership application is awaiting Board review:</p>
         <table style="width:100%;border-collapse:collapse;margin:16px 0;">
           <tr><td style="padding:6px 0;color:#64748B;width:140px;"><strong>Applicant:</strong></td><td>${escapeHtml(app.fullName)}</td></tr>
           <tr><td style="padding:6px 0;color:#64748B;"><strong>Email:</strong></td><td>${escapeHtml(app.email)}</td></tr>
           <tr><td style="padding:6px 0;color:#64748B;"><strong>Mobile:</strong></td><td>${escapeHtml(app.mobilePhone)}</td></tr>
           ${app.companyName ? `<tr><td style="padding:6px 0;color:#64748B;"><strong>Company:</strong></td><td>${escapeHtml(app.companyName)}</td></tr>` : ""}
           ${app.industry ? `<tr><td style="padding:6px 0;color:#64748B;"><strong>Industry:</strong></td><td>${escapeHtml(app.industry)}</td></tr>` : ""}
           ${app.educationalInstitution ? `<tr><td style="padding:6px 0;color:#64748B;"><strong>Institution:</strong></td><td>${escapeHtml(app.educationalInstitution)}</td></tr>` : ""}
         </table>
         <p style="margin-top:20px;">
           <a href="${siteUrl}/admin" style="display:inline-block;padding:10px 18px;background:#C8102E;color:#FFFFFF;border-radius:8px;text-decoration:none;font-weight:bold;">Review &amp; Approve in Admin Console</a>
         </p>`
      ),
      text: `New ${app.tier} Membership Application\nApplicant: ${app.fullName} (${app.email})\nMobile: ${app.mobilePhone}\nCompany/Institution: ${app.companyName || app.educationalInstitution || "N/A"}\n\nReview in Admin Console: ${siteUrl}/admin`,
    }),
    sendEmail({
      to: app.email,
      subject: `QTCCI Membership Application Received (${app.tier})`,
      html: wrapEmailLayout(
        "Membership Application Received",
        `<p>Dear ${escapeHtml(app.fullName)},</p>
         <p>Thank you for applying for <strong>${escapeHtml(app.tier)}</strong> membership with the Queensland Turkish Chamber of Commerce &amp; Industry (QTCCI).</p>
         <p>Your application (Reference: <strong>${escapeHtml(app.id)}</strong>) has been queued for review by the QTCCI Board under the QTCCI Constitution. Once approved, we will email your official Member ID and Digital Member Card access details.</p>`
      ),
      text: `Dear ${app.fullName},\n\nThank you for applying for ${app.tier} membership with QTCCI.\nReference ID: ${app.id}\n\nYour application is queued for Board review and you will be notified once approved.`,
    }),
  ]);
}

export async function sendMembershipDecisionEmail(params: {
  app: {
    tier: string;
    fullName: string;
    email: string;
    status: string;
    adminNotes: string | null;
  };
  memberNumber?: string | null;
  resetUrl?: string | null;
}): Promise<void> {
  const siteUrl = getSiteUrl();
  const { app, memberNumber, resetUrl } = params;
  const approved = app.status === "APPROVED";

  if (approved) {
    await sendEmail({
      to: app.email,
      subject: `Welcome to QTCCI — Membership Approved (${memberNumber || app.tier})`,
      html: wrapEmailLayout(
        "Your QTCCI Membership Is Approved",
        `<p>Dear ${escapeHtml(app.fullName)},</p>
         <p>Congratulations! The QTCCI Board has approved your <strong>${escapeHtml(app.tier)}</strong> membership.</p>
         ${memberNumber ? `<p style="background:#FAF9F6;border:1px solid #C89B3C;border-radius:10px;padding:12px 16px;"><strong>Official Member ID:</strong> ${escapeHtml(memberNumber)}</p>` : ""}
         ${
           resetUrl
             ? `<p>To activate your Member Portal login and access your Digital Member Card, please set your password within 72 hours:</p>
                <p><a href="${resetUrl}" style="display:inline-block;padding:11px 20px;background:#C8102E;color:#FFFFFF;border-radius:8px;text-decoration:none;font-weight:bold;">Set Your Portal Password</a></p>`
             : `<p>You can now sign in to your Member Portal to view your Digital Member Card and directory listing:</p>
                <p><a href="${siteUrl}/portal" style="display:inline-block;padding:11px 20px;background:#0B1F3A;color:#FFFFFF;border-radius:8px;text-decoration:none;font-weight:bold;">Open Member Portal</a></p>`
         }`
      ),
      text: `Dear ${app.fullName},\n\nYour QTCCI ${app.tier} membership has been approved.${memberNumber ? `\nMember ID: ${memberNumber}` : ""}\n\n${resetUrl ? `Set your password (valid 72h): ${resetUrl}` : `Open Member Portal: ${siteUrl}/portal`}`,
    });
  } else {
    await sendEmail({
      to: app.email,
      subject: "QTCCI Membership Application Update",
      html: wrapEmailLayout(
        "Membership Application Update",
        `<p>Dear ${escapeHtml(app.fullName)},</p>
         <p>Thank you for your interest in the Queensland Turkish Chamber of Commerce &amp; Industry. Following Board review, we are unable to approve your current ${escapeHtml(app.tier)} application at this time.</p>
         ${app.adminNotes ? `<p><strong>Notes:</strong> ${escapeHtml(app.adminNotes)}</p>` : ""}
         <p>If you have questions, please reply to <a href="mailto:${escapeHtml(getAdminNotifyEmail())}">${escapeHtml(getAdminNotifyEmail())}</a>.</p>`
      ),
      text: `Dear ${app.fullName},\n\nFollowing Board review, we are unable to approve your current QTCCI ${app.tier} application at this time.${app.adminNotes ? `\nNotes: ${app.adminNotes}` : ""}\n\nContact ${getAdminNotifyEmail()} with any questions.`,
    });
  }
}

export async function sendPasswordResetEmail(params: {
  to: string;
  fullName: string;
  resetUrl: string;
}): Promise<void> {
  await sendEmail({
    to: params.to,
    subject: "QTCCI Member Portal — Password Reset Request",
    html: wrapEmailLayout(
      "Reset Your QTCCI Password",
      `<p>Dear ${escapeHtml(params.fullName)},</p>
       <p>We received a request to reset your QTCCI Member Portal password. Click the button below to choose a new password (this link expires in 1 hour):</p>
       <p style="margin:22px 0;">
         <a href="${params.resetUrl}" style="display:inline-block;padding:11px 22px;background:#C8102E;color:#FFFFFF;border-radius:8px;text-decoration:none;font-weight:bold;">Reset Password</a>
       </p>
       <p style="font-size:12px;color:#64748B;">If you did not request a password reset, you can safely ignore this email.</p>`
    ),
    text: `Dear ${params.fullName},\n\nReset your QTCCI Member Portal password using this link (expires in 1 hour):\n${params.resetUrl}\n\nIf you did not request this, please ignore this email.`,
  });
}
