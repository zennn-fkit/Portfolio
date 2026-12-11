"use client";

import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { isPlaceholderUrl } from "@/data/cv";
import { getCvData } from "@/data/cv-locale";
import { uiDictionary } from "@/data/i18n";
import { useLanguage } from "@/components/LanguageProvider";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";

interface FormErrors {
  name?: "nameError";
  email?: "emailError";
  message?: "messageError";
}

export function ContactSection() {
  const { locale } = useLanguage();
  const { contact } = getCvData(locale);
  const ui = uiDictionary[locale];
  const reduced = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState("");
  const [copyError, setCopyError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [prepared, setPrepared] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const githubPending = isPlaceholderUrl(contact.githubUrl);
  const linkedinPending = isPlaceholderUrl(contact.linkedinUrl);
  const emailPending = isPlaceholderUrl(contact.email);

  const handleCopyEmail = async () => {
    setCopyError("");
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setCopyFeedback(ui.contact.copyEmailFeedback);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
      setCopyFeedback("");
      setCopyError(ui.contact.copyFailed);
    }
  };

  const validateField = (
    field: keyof FormErrors
  ): FormErrors[typeof field] | undefined => {
    if (field === "name" && name.trim().length < 2) {
      return "nameError";
    }
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "emailError";
    }
    if (field === "message" && message.trim().length < 10) {
      return "messageError";
    }
    return undefined;
  };

  const handleFieldBlur = (field: keyof FormErrors) => {
    const rawValue =
      field === "name" ? name : field === "email" ? email : message;
    if (!hasSubmitted && rawValue.trim().length === 0) {
      return;
    }
    const fieldError = validateField(field);
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const nameError = validateField("name");
    const emailError = validateField("email");
    const messageError = validateField("message");
    if (nameError) next.name = "nameError";
    if (emailError) next.email = "emailError";
    if (messageError) next.message = "messageError";
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmitted(true);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) {
        nameRef.current?.focus();
      } else if (validationErrors.email) {
        emailRef.current?.focus();
      } else if (validationErrors.message) {
        messageRef.current?.focus();
      }
      return;
    }
    setCopyError("");
    setPrepared(true);
  };

  const formattedMessage = `${ui.contact.subjectPrefix} ${name.trim()}\n${ui.contact.fromPrefix}: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;

  const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    `${ui.contact.subjectPrefix} ${name.trim() || ui.contact.visitorFallback}`
  )}&body=${encodeURIComponent(
    `${ui.contact.fromPrefix}: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
  )}`;

  const handleCopyFormatted = async () => {
    setCopyError("");
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopiedMessage(true);
      setCopyFeedback(ui.contact.copyMessageFeedback);
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      setCopiedMessage(false);
      setCopyFeedback("");
      setCopyError(ui.contact.copyFailed);
    }
  };

  const handleEditMessage = () => {
    setPrepared(false);
    setCopiedMessage(false);
    setCopyError("");
  };

  const handleResetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setErrors({});
    setHasSubmitted(false);
    setPrepared(false);
    setCopiedMessage(false);
    setCopyError("");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="px-4 py-12 sm:px-6 sm:py-16 md:flex md:min-h-[calc(100svh-10rem)] md:flex-col md:justify-center md:py-20 2xl:py-24 2k:py-28"
    >
      <div className="mx-auto w-full max-w-5xl xl:max-w-6xl 2xl:max-w-[1360px] 2k:max-w-[1520px]">
        <div role="status" aria-live="polite" className="sr-only">
          {copyFeedback}
        </div>

        <div className="mb-7 sm:mb-8 lg:mb-10 2xl:mb-12">
          <h2
            id="contact-heading"
            className="font-editorial text-[clamp(2.125rem,8vw,2.75rem)] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl lg:text-[clamp(3rem,3.6vw,4.25rem)]"
          >
            {ui.contact.heading}
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 2xl:gap-8 2k:gap-10">
          {/* Left: Safe Public Channels */}
          <div className="surface-card min-w-0 flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5 2xl:p-10 2k:p-11">
            <div className="space-y-5">
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {ui.contact.intro}
              </p>

              <div className="rounded-2xl bg-[var(--surface-subtle)] p-4">
                <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                  {ui.contact.directEmail}
                </span>
                <p className="mt-1 break-all text-sm font-semibold text-[var(--text-primary)]">
                  {contact.email}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    {copiedEmail ? (
                      <motion.span
                        key="email-copied"
                        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.14 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Check
                          className="h-3.5 w-3.5 text-[var(--accent-signal)]"
                          aria-hidden="true"
                        />
                        <span>{ui.contact.copied}</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="email-copy"
                        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.14 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{ui.contact.copyEmail}</span>
                      </motion.span>
                    )}
                  </button>

                  {emailPending ? (
                    <span
                      aria-disabled="true"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card)] px-4 text-xs font-medium text-[var(--text-secondary)]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ui.contact.emailPending}</span>
                    </span>
                  ) : (
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-semibold"
                      style={{
                        backgroundColor: "var(--cta-solid-bg)",
                        color: "var(--cta-solid-text)",
                      }}
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ui.contact.openMailApp}</span>
                    </a>
                  )}
                </div>
                {copyError && !prepared && (
                  <p
                    role="alert"
                    style={{ color: "var(--text-error)" }}
                    className="mt-2 text-xs font-medium"
                  >
                    {copyError}
                  </p>
                )}
              </div>

              <div className="space-y-2.5 text-sm">
                {githubPending ? (
                  <div className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-dashed border-[var(--border-hairline)] px-4 text-[var(--text-secondary)]">
                    <span className="flex min-w-0 items-center gap-3">
                      <GitHubIcon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{contact.githubHandle}</span>
                    </span>
                    <span className="font-mono-code shrink-0 text-xs">
                      {ui.contact.pending}
                    </span>
                  </div>
                ) : (
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center gap-3 rounded-xl bg-[var(--surface-subtle)] px-4 text-[var(--text-primary)] transition-opacity hover:opacity-80"
                  >
                    <GitHubIcon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{contact.githubHandle}</span>
                  </a>
                )}

                {linkedinPending ? (
                  <div className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-dashed border-[var(--border-hairline)] px-4 text-[var(--text-secondary)]">
                    <span className="flex min-w-0 items-center gap-3">
                      <LinkedInIcon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{contact.linkedinHandle}</span>
                    </span>
                    <span className="font-mono-code shrink-0 text-xs">
                      {ui.contact.pending}
                    </span>
                  </div>
                ) : (
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center gap-3 rounded-xl bg-[var(--surface-subtle)] px-4 text-[var(--text-primary)] transition-opacity hover:opacity-80"
                  >
                    <LinkedInIcon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{contact.linkedinHandle}</span>
                  </a>
                )}

                <div className="flex min-h-[44px] items-center gap-3 rounded-xl bg-[var(--surface-subtle)] px-4 text-[var(--text-secondary)]">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{contact.cityOnly}</span>
                </div>
              </div>
            </div>

            <p className="mt-6 border-t border-[var(--border-hairline)] pt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              {contact.privacyNote}
            </p>
          </div>

          {/* Right: Validated Message Composer */}
          <div className="surface-card min-w-0 rounded-3xl p-6 sm:p-8 lg:col-span-7 2xl:p-10 2k:p-11">
            <AnimatePresence mode="wait" initial={false}>
              {prepared ? (
                <motion.div
                  key="prepared"
                  role="status"
                  aria-live="polite"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{
                    duration: reduced ? 0.12 : 0.22,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex h-full flex-col items-start justify-center space-y-4 py-4"
                >
                <div
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: "var(--accent-signal-soft)",
                    color: "var(--accent-signal-chip-text)",
                  }}
                >
                  <Check className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-editorial text-3xl text-[var(--text-primary)]">
                  {ui.contact.preparedTitle}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                  {ui.contact.preparedDescription(name.trim())}
                </p>

                <pre className="surface-subtle w-full overflow-x-auto whitespace-pre-wrap rounded-2xl p-4 font-mono-code text-xs leading-relaxed text-[var(--text-primary)]">
                  {formattedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {emailPending ? (
                    <span
                      aria-disabled="true"
                      className="surface-subtle inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-medium text-[var(--text-secondary)]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{ui.contact.emailPending}</span>
                    </span>
                  ) : (
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold"
                      style={{
                        backgroundColor: "var(--cta-solid-bg)",
                        color: "var(--cta-solid-text)",
                      }}
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {ui.contact.sendViaEmail}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleCopyFormatted}
                    className="surface-subtle inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    {copiedMessage ? (
                      <motion.span
                        key="msg-copied"
                        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.14 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Check
                          className="h-4 w-4 text-[var(--accent-signal)]"
                          aria-hidden="true"
                        />
                        <span>{ui.contact.copiedMessage}</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="msg-copy"
                        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.14 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>{ui.contact.copyMessage}</span>
                      </motion.span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleEditMessage}
                    className="inline-flex min-h-[44px] items-center px-3 text-sm font-medium text-[var(--text-secondary)] underline underline-offset-4 transition-colors hover:text-[var(--text-primary)]"
                  >
                    {ui.contact.edit}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex min-h-[44px] items-center px-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {ui.contact.clear}
                  </button>
                </div>
                {copyError && (
                  <p
                    role="alert"
                    style={{ color: "var(--text-error)" }}
                    className="text-xs font-medium"
                  >
                    {copyError}
                  </p>
                )}
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{
                    duration: reduced ? 0.12 : 0.2,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="space-y-4"
                >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {ui.contact.yourName}
                    <span aria-hidden="true" className="ml-0.5 text-[var(--accent-signal)]">
                      *
                    </span>
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onBlur={() => handleFieldBlur("name")}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    placeholder={ui.contact.yourNamePlaceholder}
                    style={{
                      borderColor: errors.name
                        ? "var(--text-error)"
                        : undefined,
                    }}
                    className="surface-subtle min-h-[44px] w-full rounded-xl px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.p
                        id="contact-name-error"
                        role="alert"
                        initial={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        style={{ color: "var(--text-error)" }}
                        className="mt-1.5 text-xs font-medium"
                      >
                        {ui.contact[errors.name]}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {ui.contact.emailAddress}
                    <span aria-hidden="true" className="ml-0.5 text-[var(--accent-signal)]">
                      *
                    </span>
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onBlur={() => handleFieldBlur("email")}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    placeholder={ui.contact.emailPlaceholder}
                    style={{
                      borderColor: errors.email
                        ? "var(--text-error)"
                        : undefined,
                    }}
                    className="surface-subtle min-h-[44px] w-full rounded-xl px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p
                        id="contact-email-error"
                        role="alert"
                        initial={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        style={{ color: "var(--text-error)" }}
                        className="mt-1.5 text-xs font-medium"
                      >
                        {ui.contact[errors.email]}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {ui.contact.messageLabel}
                    <span aria-hidden="true" className="ml-0.5 text-[var(--accent-signal)]">
                      *
                    </span>
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onBlur={() => handleFieldBlur("message")}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    placeholder={ui.contact.messagePlaceholder}
                    style={{
                      borderColor: errors.message
                        ? "var(--text-error)"
                        : undefined,
                    }}
                    className="surface-subtle w-full rounded-xl p-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
                  />
                  <AnimatePresence>
                    {errors.message && (
                      <motion.p
                        id="contact-message-error"
                        role="alert"
                        initial={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        style={{ color: "var(--text-error)" }}
                        className="mt-1.5 text-xs font-medium"
                      >
                        {ui.contact[errors.message]}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-2.5 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: "var(--cta-solid-bg)",
                      color: "var(--cta-solid-text)",
                    }}
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {ui.contact.prepareButton}
                  </button>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {ui.contact.staticNote}
                  </p>
                </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
