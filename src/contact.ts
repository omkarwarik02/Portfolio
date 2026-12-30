export type ContactValues = { name: string; email: string; company: string; message: string };

export type ContactField = keyof ContactValues;

export type ContactErrors = Partial<Record<ContactField, string>>;

const ENDPOINT = "https://api.web3forms.com/submit";
const TIMEOUT_MS = 15_000;

export function trimValues(values: ContactValues): ContactValues {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    company: values.company.trim(),
    message: values.message.trim(),
  };
}

/** Returns a message for each invalid field, or an empty object when everything is fine. */
export function validate(input: ContactValues): ContactErrors {
  const { name, email, company, message } = trimValues(input);
  const errors: ContactErrors = {};

  if (!name) errors.name = "Enter your name.";
  else if (name.length > 100) errors.name = "Keep your name to 100 characters or fewer.";

  if (!email) errors.email = "Enter your email address.";
  else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Enter a valid email address, like name@example.com.";

  if (company.length > 100) errors.company = "Keep the company to 100 characters or fewer.";

  if (!message) errors.message = "Enter a message.";
  else if (message.length < 10) errors.message = "Write at least 10 characters.";
  else if (message.length > 5000)
    errors.message = `Keep your message to 5,000 characters or fewer. It is ${message.length.toLocaleString("en")} now.`;

  return errors;
}

/** Sends the message through Web3Forms, which emails it on. Throws if it was not accepted. */
export async function sendMessage(input: ContactValues): Promise<void> {
  // Web3Forms keys are meant to be public, so it is fine for this one to end up in the built site.
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
  if (!accessKey) throw new Error("VITE_WEB3FORMS_KEY is not set. See .env.example.");

  const { company, ...required } = trimValues(input);
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Portfolio message from ${required.name}`,
      ...required,
      ...(company && { company }),
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (response.status !== 200) throw new Error(`Web3Forms responded with ${response.status}.`);
}
