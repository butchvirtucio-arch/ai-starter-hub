import type { Env } from "./env";

export type ClaimNotify = {
  uid: string;
  email: string;
  displayName?: string;
  method?: string;
  note?: string;
  amountLabel?: string;
};

const METHOD_LABELS: Record<string, string> = {
  gcash: "GCash",
  bank: "BPI / InstaPay",
  bdo: "BDO / InstaPay",
  maya: "Maya",
  paypal: "PayPal",
  stripe: "Card (Stripe)",
};

export function methodLabel(id: string | undefined): string {
  const key = (id || "").trim().toLowerCase();
  return METHOD_LABELS[key] || id || "QR payment";
}

function contactEmail(env: Env): string {
  return env.MAIL_CONTACT?.trim() || "hello@fixnowhelp.com";
}

function fromAddress(env: Env): { email: string; name: string } {
  return {
    email: env.MAIL_FROM?.trim() || "hello@fixnowhelp.com",
    name: env.MAIL_FROM_NAME?.trim() || "AI Starter Hub",
  };
}

export function adminNotifyEmail(env: Env): string {
  return env.ADMIN_NOTIFY_EMAIL?.trim() || "butchvirtucio@gmail.com";
}

function siteUrl(env: Env): string {
  return (env.FRONTEND_ORIGIN || "https://aistarterhub.fixnowhelp.com").replace(
    /\/+$/,
    "",
  );
}

function wrap(
  title: string,
  bodyHtml: string,
  text: string,
  contact?: string,
): { html: string; text: string } {
  const footerHtml = contact
    ? `<p style="margin:20px 0 0;padding-top:16px;border-top:1px solid #d7e2de;font-size:13px;line-height:1.5;color:#3d524c;">Questions? Email <a href="mailto:${contact}" style="color:#0f766e;font-weight:600;">${contact}</a>.</p>`
    : "";
  const footerText = contact ? `\n\nQuestions? Email ${contact}.` : "";
  return {
    html: `<!doctype html>
<html><body style="margin:0;background:#f4f7f6;padding:24px;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif;color:#12201c;">
  <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #d7e2de;border-radius:20px;padding:28px 24px;">
    <p style="margin:0 0 8px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#0f766e;font-weight:700;">AI Starter Hub</p>
    <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;">${title}</h1>
    ${bodyHtml}
    ${footerHtml}
  </div>
</body></html>`,
    text: `${text}${footerText}`,
  };
}

async function sendOne(
  env: Env,
  to: string,
  subject: string,
  html: string,
  text: string,
): Promise<{ ok: boolean; error?: string }> {
  if (!env.EMAIL) return { ok: false, error: "Email binding is not configured." };
  const trimmed = to.trim();
  if (!trimmed.includes("@")) return { ok: false, error: "Invalid recipient." };
  try {
    await env.EMAIL.send({
      to: trimmed,
      from: fromAddress(env),
      replyTo: contactEmail(env),
      subject,
      html,
      text,
    });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Send failed." };
  }
}

export async function sendClaimEmails(
  env: Env,
  claim: ClaimNotify,
): Promise<{ client: boolean; admin: boolean; errors: string[] }> {
  const amount = claim.amountLabel || "₱50";
  const method = methodLabel(claim.method);
  const name = claim.displayName || claim.email;
  const note = claim.note?.trim();
  const origin = siteUrl(env);
  const contact = contactEmail(env);
  const errors: string[] = [];

  const clientCopy = wrap(
    "Payment is being verified",
    `<p style="margin:0 0 12px;font-size:15px;line-height:1.55;color:#3d524c;">Hi ${escapeHtml(name)},</p>
     <p style="margin:0 0 12px;font-size:15px;line-height:1.55;color:#3d524c;">We received your <strong>${escapeHtml(amount)}</strong> unlock request via <strong>${escapeHtml(method)}</strong>. An admin still has to confirm the transfer — this is not instant.</p>
     <p style="margin:0 0 16px;font-size:15px;line-height:1.55;color:#3d524c;">You will get another email at this address when access is approved. You can also open Account and tap Refresh status.</p>
     <p><a href="${origin}/account/" style="display:inline-block;background:#0f766e;color:#fff;text-decoration:none;font-weight:600;padding:10px 18px;border-radius:999px;">Check account status</a></p>`,
    `Hi ${name},\n\nWe received your ${amount} unlock request via ${method}. An admin still has to confirm the transfer — this is not instant.\n\nYou will get another email when access is approved.\n\n${origin}/account/`,
    contact,
  );

  const adminCopy = wrap(
    "Unlock to verify",
    `<p style="margin:0 0 12px;font-size:15px;line-height:1.55;color:#3d524c;"><strong>${escapeHtml(name)}</strong> (${escapeHtml(claim.email)}) submitted a ${escapeHtml(amount)} ${escapeHtml(method)} claim.</p>
     ${note ? `<p style="margin:0 0 12px;font-size:15px;line-height:1.55;color:#3d524c;">Reference: ${escapeHtml(note)}</p>` : ""}
     <p style="margin:0 0 16px;font-size:15px;line-height:1.55;color:#3d524c;">Confirm the transfer, then mark the user paid in Admin → Users. The client will be emailed when you approve.</p>
     <p><a href="${origin}/admin/" style="display:inline-block;background:#0f766e;color:#fff;text-decoration:none;font-weight:600;padding:10px 18px;border-radius:999px;">Open admin users</a></p>`,
    `${name} (${claim.email}) submitted a ${amount} ${method} claim.${note ? `\nReference: ${note}` : ""}\n\nMark paid in Admin → Users:\n${origin}/admin/`,
  );

  const client = await sendOne(
    env,
    claim.email,
    `Payment received — ${amount} is being verified`,
    clientCopy.html,
    clientCopy.text,
  );
  const admin = await sendOne(
    env,
    adminNotifyEmail(env),
    `[Hub] Verify ${amount} from ${claim.email}`,
    adminCopy.html,
    adminCopy.text,
  );
  if (!client.ok && client.error) errors.push(`client: ${client.error}`);
  if (!admin.ok && admin.error) errors.push(`admin: ${admin.error}`);
  return { client: client.ok, admin: admin.ok, errors };
}

export async function sendApprovedEmails(
  env: Env,
  claim: ClaimNotify,
): Promise<{ client: boolean; admin: boolean; errors: string[] }> {
  const amount = claim.amountLabel || "₱50";
  const name = claim.displayName || claim.email;
  const origin = siteUrl(env);
  const contact = contactEmail(env);
  const errors: string[] = [];

  const clientCopy = wrap(
    "Materials unlocked",
    `<p style="margin:0 0 12px;font-size:15px;line-height:1.55;color:#3d524c;">Hi ${escapeHtml(name)},</p>
     <p style="margin:0 0 12px;font-size:15px;line-height:1.55;color:#3d524c;">Your ${escapeHtml(amount)} payment was confirmed. Training pack and deck downloads are now unlocked on your Gmail account.</p>
     <p><a href="${origin}/materials/" style="display:inline-block;background:#0f766e;color:#fff;text-decoration:none;font-weight:600;padding:10px 18px;border-radius:999px;">Open materials</a></p>`,
    `Hi ${name},\n\nYour ${amount} payment was confirmed. Materials are unlocked.\n\n${origin}/materials/`,
    contact,
  );

  const adminCopy = wrap(
    "Client marked paid",
    `<p style="margin:0 0 12px;font-size:15px;line-height:1.55;color:#3d524c;">${escapeHtml(name)} (${escapeHtml(claim.email)}) is now paid. They were emailed that materials are unlocked.</p>
     <p><a href="${origin}/admin/" style="display:inline-block;background:#0f766e;color:#fff;text-decoration:none;font-weight:600;padding:10px 18px;border-radius:999px;">Open admin</a></p>`,
    `${name} (${claim.email}) marked paid. Client notified.\n${origin}/admin/`,
  );

  const client = await sendOne(
    env,
    claim.email,
    `Your AI Starter Hub materials are unlocked`,
    clientCopy.html,
    clientCopy.text,
  );
  const admin = await sendOne(
    env,
    adminNotifyEmail(env),
    `[Hub] Paid — ${claim.email}`,
    adminCopy.html,
    adminCopy.text,
  );
  if (!client.ok && client.error) errors.push(`client: ${client.error}`);
  if (!admin.ok && admin.error) errors.push(`admin: ${admin.error}`);
  return { client: client.ok, admin: admin.ok, errors };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
