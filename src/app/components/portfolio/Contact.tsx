import { useEffect, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  CheckCircle,
  AlertCircle,
  MapPin,
  Loader2,
  Copy,
  Check,
  Clock,
  WifiOff,
} from "lucide-react";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";
import { toast } from "./Toast";
import { SectionHeader } from "./SectionHeader";
import { ResponsiveContainer } from "./ResponsiveContainer";
import { SlideUp } from "./Reveal";
import { Magnetic } from "./Magnetic";

function TelegramIcon({
  size = 18,
  className = "",
}: {
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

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
    value: "Ethiopia",
    href: "https://maps.google.com/?q=Ethiopia",
    icon: MapPin,
    isExternal: true,
  },
  {
    name: "Telegram",
    value: "@PROTONPASSID16",
    href: "https://t.me/PROTONPASSID16",
    icon: TelegramIcon,
    isExternal: true,
  },
];

const inputBase =
  "block w-full min-w-0 px-4 lg:px-3.5 py-3 min-h-[52px] scroll-mt-28 scroll-mb-24 rounded-xl bg-input-background border text-foreground lg:font-medium text-base lg:text-[15px] outline-none transition-colors duration-200 placeholder:text-ink-muted";

const inputNormal = `${inputBase} border-border-strong lg:border-border focus:border-primary focus:ring-2 focus:ring-primary/20`;
const inputError = `${inputBase} border-destructive focus:border-destructive focus:ring-2 focus:ring-destructive/20`;

const labelClass =
  "block font-sans text-[15px] lg:text-sm font-semibold text-foreground mb-2";

const fieldErrorClass =
  "mt-1.5 flex items-start gap-1.5 text-sm font-medium text-destructive [&>svg]:mt-1 [&>svg]:shrink-0";

function LocalTimeClock() {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const format = () => {
      try {
        return new Intl.DateTimeFormat("en-US", {
          timeZone: "Africa/Addis_Ababa",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
      } catch {
        return "GMT+3";
      }
    };
    setTimeStr(format());
    const id = window.setInterval(() => setTimeStr(format()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-display text-lg font-bold text-primary tabular-nums">
      {timeStr || "GMT+3"}
    </span>
  );
}

export function Contact() {
  const online = useOnlineStatus();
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
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("yerosang463@gmail.com");
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: "yerosang463@gmail.com",
      });
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      toast.error("Copy unavailable — yerosang463@gmail.com");
    }
  };

  const validate = (element: HTMLFormElement): boolean => {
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
    const firstError = Object.keys(errs)[0];
    if (!firstError) return true;

    // On short screens the first invalid field can be above the fixed navbar.
    const field = element.elements.namedItem(firstError);
    if (field instanceof HTMLElement) {
      field.focus({ preventScroll: true });
      field.scrollIntoView({ block: "center", behavior: "instant" });
    }
    return false;
  };

  const buildDirectEmailHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || "Full-Stack Engineering Inquiry");
    const body = encodeURIComponent(
      `Hello Yerosan,\n\n${form.message.trim() || ""}\n\nBest regards,\n${form.name.trim() || "Client / Recruiter"}\n${form.email.trim() || ""}`
    );
    return `mailto:yerosang463@gmail.com?subject=${subject}&body=${body}`;
  };

  // Primary delivery via Web3Forms with dynamic EmailJS fallback
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!navigator.onLine || status === "loading" || !validate(e.currentTarget)) return;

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

      if (!delivered && navigator.onLine) {
        try {
          const emailjs = (await import("@emailjs/browser")).default;
          if (!navigator.onLine) {
            setStatus("idle");
            return;
          }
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
      if (!navigator.onLine) {
        setStatus("idle");
        return;
      }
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
    <section id="contact" className="relative">
      <ResponsiveContainer>
          <SectionHeader
            index="05"
            eyebrow="Get In Touch"
            title="Let's build something"
            titleAccent="together"
            align="left"
            accentTone="primary"
            lead="Open to full-stack roles, internships, and software collaborations."
          />

          {/* 2-Column Editorial Grid: Validated Form + Structured Contact Aside */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start text-left">
            {/* Left: Contact Form */}
            <div className="min-w-0 lg:col-span-7">
              <div className="lg:rounded-[22px] lg:border border-border-strong lg:border-l-4 border-l-primary lg:bg-surface lg:p-7 lg:shadow-[var(--lift-2),var(--edge-light)]">
              <form
                onSubmit={handleSubmit}
                className="space-y-5 lg:space-y-4"
                aria-busy={status === "loading"}
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-4">
                  <SlideUp delay={35}>
                    <label htmlFor="contact-name" className={labelClass}>
                      Name *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      enterKeyHint="next"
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
                        className={fieldErrorClass}
                      >
                        <AlertCircle size={13} aria-hidden="true" /> {errors.name}
                      </p>
                    )}
                  </SlideUp>

                  <SlideUp delay={95}>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email *
                    </label>
                    <input
                      type="email"
                      inputMode="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      id="contact-email"
                      name="email"
                      autoComplete="email"
                      enterKeyHint="next"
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
                        className={fieldErrorClass}
                      >
                        <AlertCircle size={13} aria-hidden="true" /> {errors.email}
                      </p>
                    )}
                  </SlideUp>
                </div>

                <SlideUp delay={140}>
                  <label htmlFor="form-subject" className={labelClass}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="form-subject"
                    name="subject"
                    enterKeyHint="next"
                    required
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "form-subject-error" : undefined}
                    value={form.subject}
                    onChange={(e) => {
                      setForm({ ...form, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: undefined });
                    }}
                    placeholder="Role or project inquiry"
                    className={errors.subject ? inputError : inputNormal}
                  />
                  {errors.subject && (
                    <p
                      id="form-subject-error"
                      role="alert"
                      className={fieldErrorClass}
                    >
                      <AlertCircle size={13} aria-hidden="true" /> {errors.subject}
                    </p>
                  )}
                </SlideUp>

                <SlideUp delay={180}>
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
                      className={fieldErrorClass}
                    >
                      <AlertCircle size={13} aria-hidden="true" /> {errors.message}
                    </p>
                  )}
                </SlideUp>

                <SlideUp delay={210} className="pt-2 scroll-mb-24">
                  {!online && (
                    <p
                      id="contact-offline"
                      role="status"
                      className="mb-3 flex items-start gap-2 text-sm leading-relaxed text-ink-secondary"
                    >
                      <WifiOff size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                      You’re offline. Reconnect to send your message.
                    </p>
                  )}
                  <Magnetic strength={0.18} className="w-full">
                    <button
                      type="submit"
                      disabled={!online || status === "loading"}
                      aria-describedby={online ? undefined : "contact-offline"}
                      aria-live="polite"
                      className="btn-primary w-full h-12"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 size={15} className="motion-safe:animate-spin" aria-hidden="true" />
                          <span>Sending…</span>
                        </>
                      ) : (
                        <>
                          <Send size={14} aria-hidden="true" />
                          <span>Send message</span>
                        </>
                      )}
                    </button>
                  </Magnetic>
                </SlideUp>

                {online && status === "success" && (
                  <m.div
                    initial={reducedMotion ? false : { y: 6 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.2 }}
                    role="status"
                    aria-live="polite"
                    className="p-3.5 rounded-xl bg-accent-emerald/12 border border-accent-emerald/30 text-accent-emerald text-sm font-medium flex items-center gap-2.5"
                  >
                    <CheckCircle size={16} className="shrink-0" aria-hidden="true" />
                    <span>
                      Thank you — your message was sent. I&apos;ll reply by email shortly.
                    </span>
                  </m.div>
                )}

                {online && status === "error" && (
                  <m.div
                    initial={reducedMotion ? false : { y: 6 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.2 }}
                    role="alert"
                    aria-live="assertive"
                    className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm space-y-2.5"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle size={15} className="shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="min-w-0 [overflow-wrap:anywhere]">
                        <p className="font-semibold">Delivery failed.</p>
                        <p className="mt-0.5 text-ink-secondary">{errorMessage}</p>
                      </div>
                    </div>
                    <div className="pt-2.5 border-t border-destructive/20 flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-ink-secondary">Send via your email app instead:</span>
                      <a
                        href={buildDirectEmailHref()}
                        className="px-3.5 py-2 min-h-[44px] lg:min-h-[38px] rounded-full bg-destructive text-white font-semibold text-sm lg:text-xs cursor-pointer inline-flex items-center gap-1.5 transition-opacity hover:opacity-90"
                      >
                        <Mail size={13} aria-hidden="true" />
                        <span>Email app</span>
                      </a>
                    </div>
                  </m.div>
                )}
              </form>
              </div>
            </div>

            {/* Right: Contact Details Aside */}
            <div className="min-w-0 lg:col-span-5">
              <aside
                data-tilt
                className="card-base mobile-panel @container lg:p-7 space-y-5 sm:space-y-6"
              >
                <SlideUp delay={45}>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-display text-lg font-bold text-foreground">
                      Email
                    </h3>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[36px] px-3.5 sm:px-3 rounded-full border border-border bg-surface text-sm lg:text-xs font-mono font-semibold text-ink-secondary hover:text-primary hover:border-primary/50 motion-safe:active:scale-[0.95] transition-all cursor-pointer shrink-0"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check size={12} className="text-accent-emerald" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href="mailto:yerosang463@gmail.com"
                    className="inline-flex max-w-full items-center min-h-[44px] lg:min-h-0 font-display text-base sm:text-lg font-bold text-primary hover:underline [overflow-wrap:anywhere]"
                  >
                    yerosang463@gmail.com
                  </a>
                </SlideUp>

                <SlideUp delay={100} className="pt-5 border-t border-border-subtle">
                  <h3 className="font-display text-lg font-bold text-foreground mb-1.5">
                    Based In
                  </h3>
                  <p className="font-sans text-[15px] sm:text-base font-semibold text-ink-secondary">
                    Ethiopia
                  </p>
                </SlideUp>

                <SlideUp delay={150} className="pt-5 border-t border-border-subtle">
                  <h3 className="font-display text-lg font-bold text-foreground mb-1.5 flex items-center gap-1.5">
                    <Clock size={14} className="text-primary" aria-hidden="true" />
                    <span>Local Time (GMT+3)</span>
                  </h3>
                  <LocalTimeClock />
                </SlideUp>

                <SlideUp delay={200} className="pt-5 border-t border-border-subtle">
                  <h3 className="font-display text-lg font-bold text-foreground mb-3">
                    Social &amp; Direct Links
                  </h3>
                  <div className="flex flex-wrap items-center gap-1 min-[360px]:gap-2.5">
                    {contactChannels.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Magnetic key={item.name} strength={0.28}>
                          <a
                            href={item.href}
                            target={item.isExternal ? "_blank" : undefined}
                            rel={item.isExternal ? "noopener noreferrer" : undefined}
                            title={`${item.name}: ${item.value}`}
                            aria-label={`${item.name}: ${item.value}`}
                            className="w-11 h-11 rounded-full border border-border bg-surface flex items-center justify-center text-ink-secondary hover:text-primary hover:border-primary/60 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.95] transition-all cursor-pointer shrink-0"
                          >
                            <Icon size={17} strokeWidth={2} aria-hidden="true" />
                          </a>
                        </Magnetic>
                      );
                    })}
                  </div>
                </SlideUp>
              </aside>
            </div>
          </div>
      </ResponsiveContainer>
    </section>
  );
}
