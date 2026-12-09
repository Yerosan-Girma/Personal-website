import { useState } from "react";
import { m, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  CheckCircle,
  AlertCircle,
  MapPin,
  Copy,
  Check,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import { toast } from "./Toast";
import { SectionHeader } from "./SectionHeader";

const DEFAULT_WEB3FORMS_KEY = "5114320f-8202-46c0-a706-f21bc385f91a";
const DEFAULT_EMAILJS_CONFIG = {
  serviceId: "service_zbdi773",
  templateId: "template_2n8n6iw",
  publicKey: "uqqy2Shg06aXNjM77",
};

function resolveEnvValue(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  if (!trimmed || trimmed.startsWith("your_")) return fallback;
  return trimmed;
}

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const contactChannels = [
  {
    name: "Email",
    value: "yerosang463@gmail.com",
    href: "mailto:yerosang463@gmail.com",
    icon: Mail,
    isExternal: false,
  },
  {
    name: "LinkedIn",
    value: "yerosan-girma",
    href: "https://www.linkedin.com/in/yerosan-girma-30005b37a",
    icon: Linkedin,
    isExternal: true,
  },
  {
    name: "GitHub",
    value: "@Yerosan-Girma",
    href: "https://github.com/Yerosan-Girma",
    icon: Github,
    isExternal: true,
  },
  {
    name: "Location",
    value: "Addis Ababa, Ethiopia",
    href: "https://maps.google.com/?q=Addis+Ababa,+Ethiopia",
    icon: MapPin,
    isExternal: true,
  },
];

const inputBase =
  "w-full px-3.5 py-2.5 min-h-[46px] rounded-xl bg-input-background border text-foreground font-medium text-sm sm:text-[15px] outline-none transition-colors duration-200 placeholder:text-ink-muted";

const inputNormal = `${inputBase} border-border focus:border-primary focus:ring-2 focus:ring-primary/20`;
const inputError = `${inputBase} border-destructive focus:border-destructive focus:ring-2 focus:ring-destructive/20`;

const labelClass =
  "block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-secondary mb-1.5";

export function Contact() {
  const reducedMotion = useReducedMotion();
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      errs.name = "Please enter your name (at least 2 characters).";
    }
    if (!form.email.trim()) {
      errs.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) {
      errs.subject = "Please enter a subject for your inquiry.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("yerosang463@gmail.com");
      setCopiedEmail(true);
      toast.success("Email copied to clipboard", {
        description: "yerosang463@gmail.com",
      });
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
      toast.error("Copy unavailable — yerosang463@gmail.com");
    }
  };

  const buildDirectEmailHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || "Full-Stack Engineering Inquiry");
    const body = encodeURIComponent(
      `Hello Yerosan,\n\n${form.message.trim() || ""}\n\nBest regards,\n${form.name.trim() || "Client / Recruiter"}\n${form.email.trim() || ""}`
    );
    return `mailto:yerosang463@gmail.com?subject=${subject}&body=${body}`;
  };

  // Primary delivery via Web3Forms with dynamic EmailJS fallback
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setErrorMessage("");

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim() || "Portfolio Inquiry",
      message: form.message.trim(),
    };

    const web3formsKey = resolveEnvValue(
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
      DEFAULT_WEB3FORMS_KEY
    );

    const emailJsConfig = {
      serviceId: resolveEnvValue(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        DEFAULT_EMAILJS_CONFIG.serviceId
      ),
      templateId: resolveEnvValue(
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        DEFAULT_EMAILJS_CONFIG.templateId
      ),
      publicKey: resolveEnvValue(
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        DEFAULT_EMAILJS_CONFIG.publicKey
      ),
    };

    try {
      let delivered = false;
      let lastError = "Unable to complete automated delivery.";

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            name: payload.name,
            email: payload.email,
            replyto: payload.email,
            subject: payload.subject,
            message: payload.message,
            from_name: `${payload.name} (Portfolio Inquiry)`,
          }),
        });

        const data = await response.json().catch(() => null);
        if (response.ok && data?.success) {
          delivered = true;
        } else {
          lastError = data?.message || `Web3Forms request failed (${response.status}).`;
        }
      } catch (err: unknown) {
        if (err instanceof Error && err.message) {
          lastError = err.message;
        }
      }

      if (!delivered) {
        try {
          const emailjs = (await import("@emailjs/browser")).default;
          await emailjs.send(
            emailJsConfig.serviceId,
            emailJsConfig.templateId,
            {
              from_name: payload.name,
              from_email: payload.email,
              reply_to: payload.email,
              subject: payload.subject,
              message: payload.message,
              to_name: "Yerosan Girma",
              to_email: "yerosang463@gmail.com",
            },
            { publicKey: emailJsConfig.publicKey }
          );
          delivered = true;
        } catch (err: unknown) {
          const emailJsMessage =
            typeof err === "object" && err !== null && "text" in err
              ? String((err as { text: unknown }).text)
              : err instanceof Error
                ? err.message
                : "";
          if (emailJsMessage) {
            lastError = emailJsMessage;
          }
        }
      }

      if (!delivered) {
        throw new Error(lastError);
      }

      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      toast.success("Message sent successfully");
      window.setTimeout(() => setStatus("idle"), 6000);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "";
      console.warn("Contact form gateway notice:", msg || err);
      setErrorMessage(
        msg ||
          "Automated form delivery was unable to complete. You can send directly via your email client."
      );
      setStatus("error");
      toast.error("Delivery failed — use the email fallback below.");
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="05"
          eyebrow="Get In Touch"
          title="Let's build something"
          titleAccent="together"
          align="left"
          lead="Hiring, internships, or project collaborations — reach out through any channel or the form."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Channels rail */}
          <div className="lg:col-span-5 text-left">
            <div className="border border-border rounded-2xl overflow-hidden bg-surface divide-y divide-border-subtle">
              {contactChannels.map((item) => {
                const Icon = item.icon;
                const isEmail = item.name === "Email";
                return (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-2 px-4 py-4 group hover:bg-surface-raised/50 transition-colors"
                  >
                    <a
                      href={item.href}
                      target={item.isExternal ? "_blank" : "_self"}
                      rel={item.isExternal ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-3.5 min-w-0 flex-1 cursor-pointer py-0.5"
                    >
                      <span className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                        <Icon size={17} className="text-primary" strokeWidth={2.1} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                          {item.name}
                        </p>
                        <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate">
                          {item.value}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-center shrink-0">
                      {isEmail && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          title="Copy email address"
                          className="w-11 h-11 md:w-9 md:h-9 rounded-lg flex items-center justify-center text-ink-secondary hover:text-primary hover:bg-surface-sunken transition-colors cursor-pointer"
                          aria-label="Copy email address"
                        >
                          {copiedEmail ? (
                            <Check size={16} className="text-accent-emerald" />
                          ) : (
                            <Copy size={15} />
                          )}
                        </button>
                      )}
                      {item.isExternal && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-11 h-11 md:w-9 md:h-9 rounded-lg flex items-center justify-center text-ink-secondary group-hover:text-primary transition-colors"
                          aria-label={`Open ${item.name}`}
                        >
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-xs font-mono font-medium text-ink-muted leading-relaxed">
              GMT+3 · Email is the fastest way to reach me.
            </p>
          </div>

          {/* Validated inquiry form */}
          <div className="lg:col-span-7 p-5 sm:p-8 rounded-2xl bg-surface border border-border text-left">
            <form onSubmit={handleSubmit} className="space-y-4" aria-busy={status === "loading"} noValidate>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Name *
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    minLength={2}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    className={errors.name ? inputError : inputNormal}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="text-destructive text-xs mt-1.5 flex items-center gap-1 font-medium"
                    >
                      <AlertCircle size={12} aria-hidden="true" /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email *
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@company.com"
                    className={errors.email ? inputError : inputNormal}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="text-destructive text-xs mt-1.5 flex items-center gap-1 font-medium"
                    >
                      <AlertCircle size={12} aria-hidden="true" /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="form-subject" className={labelClass}>
                  Subject *
                </label>
                <input
                  type="text"
                  id="form-subject"
                  name="subject"
                  required
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "form-subject-error" : undefined}
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="e.g. Full-stack role / project collaboration"
                  className={errors.subject ? inputError : inputNormal}
                />
                {errors.subject && (
                  <p
                    id="form-subject-error"
                    role="alert"
                    className="text-destructive text-xs mt-1.5 flex items-center gap-1 font-medium"
                  >
                    <AlertCircle size={12} aria-hidden="true" /> {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Describe your project, role, or question…"
                  className={`${errors.message ? inputError : inputNormal} resize-none`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="text-destructive text-xs mt-1.5 flex items-center gap-1 font-medium"
                  >
                    <AlertCircle size={12} aria-hidden="true" /> {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-60 text-primary-foreground font-bold text-sm transition-colors cursor-pointer active:scale-[0.98]"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <Send size={14} aria-hidden="true" />
                    <span>Send message</span>
                  </>
                )}
              </button>

              <AnimatePresence>
                {status === "success" && (
                  <m.div
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    aria-live="polite"
                    className="p-3.5 rounded-xl bg-accent-emerald/12 border border-accent-emerald/30 text-accent-emerald text-xs sm:text-sm font-medium flex items-center gap-2.5"
                  >
                    <CheckCircle size={16} className="shrink-0" aria-hidden="true" />
                    <span>Thank you — your message was sent. I'll reply by email shortly.</span>
                  </m.div>
                )}

                {status === "error" && (
                  <m.div
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    aria-live="assertive"
                    className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-xs sm:text-sm space-y-2.5"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle size={15} className="shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">Delivery failed.</p>
                        <p className="mt-0.5 text-ink-secondary">{errorMessage}</p>
                      </div>
                    </div>
                    <div className="pt-2.5 border-t border-destructive/20 flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-ink-secondary">Send via your email app instead:</span>
                      <a
                        href={buildDirectEmailHref()}
                        className="px-3.5 py-2 min-h-[40px] rounded-lg bg-destructive text-white font-semibold text-xs cursor-pointer inline-flex items-center gap-1.5 transition-opacity hover:opacity-90"
                      >
                        <Mail size={13} aria-hidden="true" />
                        <span>Email app</span>
                      </a>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
