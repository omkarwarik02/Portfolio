import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { profile } from "../data";
import { sendMessage, validate } from "../contact";
import type { ContactErrors, ContactField, ContactValues } from "../contact";
import { Toast } from "./Toast";

const EMPTY: ContactValues = { name: "", email: "", company: "", message: "" };
const SUCCESS_MS = 6000;

const FIELDS: { name: ContactField; label: string; type?: string; autoComplete?: string }[] = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "company", label: "Company (optional)", autoComplete: "organization" },
  { name: "message", label: "Message" },
];

// 16px on phones, because iOS zooms the page when a smaller field gets focus.
const inputClass =
  "w-full rounded-xl border border-underline bg-bg px-3.5 py-2.5 text-[16px] text-ink transition-colors focus:border-ink focus:outline-1 focus:outline-ink aria-invalid:border-red-700 sm:text-body";

export function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  // State updates too late to stop a fast double click, so a ref guards the request.
  const sendingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sending = status === "sending";

  useEffect(() => {
    if (status !== "sent") return;
    const timer = setTimeout(() => setStatus("idle"), SUCCESS_MS);
    return () => clearTimeout(timer);
  }, [status]);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as ContactField;
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    // New errors only appear on submit, but one already showing keeps up with the typing.
    if (errors[field]) setErrors({ ...errors, [field]: validate(next)[field] });
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (sendingRef.current) return;

    const found = validate(values);
    setErrors(found);
    const firstInvalid = FIELDS.find((field) => found[field.name]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    sendingRef.current = true;
    setStatus("sending");
    try {
      await sendMessage(values);
      setValues(EMPTY);
      setStatus("sent");
    } catch (error) {
      if (import.meta.env.DEV) console.error("Contact form:", error);
      setStatus("failed");
    } finally {
      sendingRef.current = false;
    }
  }

  function closeFailure() {
    setStatus("idle");
    // The close button is about to disappear, so give keyboard users somewhere to continue.
    buttonRef.current?.focus({ preventScroll: true });
  }

  return (
    <section id="contact" className="mx-auto flex w-full max-w-column flex-col gap-[22px] px-6 pb-32">
      <div className="flex flex-col gap-1.5">
        <h2 className="m-0 text-body font-medium">Contact</h2>
        <p className="m-0 text-muted">Hiring, or have a project in mind? Send me a message.</p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-[18px]">
        {FIELDS.map(({ name, label, type = "text", autoComplete }) => {
          const error = errors[name];
          const shared = {
            id: `contact-${name}`,
            name,
            value: values[name],
            onChange: handleChange,
            readOnly: sending,
            required: name !== "company",
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `contact-${name}-error` : undefined,
          };
          return (
            <div key={name} className="flex flex-col gap-1.5">
              <label htmlFor={shared.id} className="text-meta text-muted">
                {label}
              </label>
              {name === "message" ? (
                // data-lenis-prevent: lets the wheel scroll long text here instead of the page.
                <textarea {...shared} rows={5} data-lenis-prevent className={`${inputClass} resize-y`} />
              ) : (
                <input {...shared} type={type} autoComplete={autoComplete} className={inputClass} />
              )}
              {error && (
                <p id={`contact-${name}-error`} className="m-0 text-small text-red-700">
                  {error}
                </p>
              )}
            </div>
          );
        })}

        {/* aria-disabled instead of disabled, so keyboard focus isn't lost while sending. */}
        <button
          ref={buttonRef}
          type="submit"
          aria-disabled={sending}
          className="cursor-pointer self-start rounded-full bg-ink px-5 py-2.5 font-medium text-bg outline-offset-2 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-ink aria-disabled:cursor-default aria-disabled:opacity-50"
        >
          {sending ? "Sending…" : "Send message"}
        </button>
      </form>

      <Toast role="status">{status === "sent" ? "Message sent. I'll reply by email." : null}</Toast>
      <Toast role="alert" onClose={closeFailure}>
        {status === "failed" ? (
          <>
            Your message wasn't sent. Try again, or email{" "}
            <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
              {profile.email}
            </a>
            .
          </>
        ) : null}
      </Toast>
    </section>
  );
}
