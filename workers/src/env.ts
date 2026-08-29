export type SendEmailBinding = {
  send(message: {
    to: string | string[];
    from: string | { email: string; name?: string };
    replyTo?: string | { email: string; name?: string };
    subject: string;
    html?: string;
    text?: string;
  }): Promise<{ messageId?: string }>;
};

export interface Env {
  ASH_PAYMENTS?: KVNamespace;
  EMAIL?: SendEmailBinding;
  PAYMONGO_SECRET_KEY?: string;
  PAYMONGO_WEBHOOK_SECRET?: string;
  ADMIN_PASSWORD?: string;
  FRONTEND_ORIGIN: string;
  ALLOWED_ORIGINS: string;
  MAIL_FROM?: string;
  MAIL_FROM_NAME?: string;
  MAIL_CONTACT?: string;
  ADMIN_NOTIFY_EMAIL?: string;
}
