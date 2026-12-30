# Contact form

Status: ready for review. No code written yet.

Items marked **(default)** were not part of the interview. They are suggested values, so change any that look wrong.

## Goal

Let recruiters, and sometimes freelance clients, message Omkar from the portfolio without opening an email app. Messages arrive at omkarwarik1204@gmail.com.

## User flow

1. The visitor reaches the end of the home page. The Contact section is the last one, after Experiments and above the footer.
2. They fill in name, email and message, and company if they want to.
3. They press **Send message**.
4. The form checks the fields. If something is wrong, it shows the problem next to the field and sends nothing.
5. The form sends the message to Web3Forms, which emails it to Omkar.
6. A pop-up confirms that the message was sent, and the form clears **(default)**.
7. If sending fails, a pop-up says so and offers Omkar's email address. Everything the visitor typed stays in the form.
8. Omkar replies from Gmail. The reply goes to the visitor's address.

## Rules

### Fields

| Field | Required | Limits |
| --- | --- | --- |
| Name | Yes | Up to 100 characters **(default)** |
| Email | Yes | Must look like an email address, up to 254 characters **(default)** |
| Company | No | Up to 100 characters **(default)**, labelled "Company (optional)" |
| Message | Yes | 10 to 5,000 characters |

- Spaces at the start and end are removed before checking and sending **(default)**. A message of only spaces counts as empty.
- Fields are checked on submit. After that, an error clears as soon as its field is valid **(default)**.

### Wording

- Heading: "Contact"
- Intro: "Hiring, or have a project in mind? Send me a message."
- Button: "Send message"
- Success pop-up: "Message sent. I'll reply by email."
- Failure pop-up **(default)**: "Your message wasn't sent. Try again, or email omkarwarik1204@gmail.com." The address is a `mailto:` link.

### Delivery

- Send a `POST` with JSON to `https://api.web3forms.com/submit`, including `access_key`, `name`, `email`, `company` and `message`.
- Leave `company` out when it is blank **(default)**.
- Set `subject` to "Portfolio message from {name}" **(default)**. Web3Forms uses the `email` field as the reply address.
- Read the access key from `VITE_WEB3FORMS_KEY`, set in `.env.local` and in Vercel **(default)**. Web3Forms says this key can be public, so it is fine for it to appear in the built site.
- Treat only a 200 response as success.
- Spam protection is Web3Forms' built-in filter. There is no captcha and no honeypot field.
- The free plan allows 250 messages a month.

### Look

- Use the existing 460px column, colours, text sizes and `Reveal` animation, so the section matches the rest of the home page.
- Add no new packages **(default)**. The pop-up can use `framer-motion`, which is already installed.

## UI states

| State | What the visitor sees |
| --- | --- |
| Empty | Four labelled fields and an active Send message button |
| Invalid | A message under each wrong field, with focus on the first one |
| Sending | The button reads "Sending…" **(default)** and cannot be pressed again |
| Sent | The success pop-up, which fades after 6 seconds **(default)**, and an empty form |
| Failed | The failure pop-up, which stays until dismissed, and the form with its text intact |

Accessibility **(default)**:

- Every field has a visible label, and its error is linked to it for screen readers.
- Screen readers announce both pop-ups. The failure pop-up has a close button that works from the keyboard.
- The pop-up doesn't slide when the visitor has reduced motion turned on.

## Edge cases

- **Double click or repeated Enter:** only one message is sent.
- **Offline, blocked by an ad blocker, or an error response:** show the failure pop-up.
- **No response after 15 seconds (default):** show the failure pop-up. The message may still have arrived, so a retry can create a duplicate.
- **Monthly limit reached:** Web3Forms' exact response isn't confirmed. Any response other than 200 shows the failure pop-up.
- **Access key missing:** show the failure pop-up on submit, and log a clear error in development.
- **Retry after a failure:** the old pop-up closes when the new attempt starts.
- **Message over 5,000 characters:** show an error instead of silently cutting the text.
- **Long message inside the text box:** the box must scroll on its own. The site's smooth scrolling (Lenis) can capture the mouse wheel, so the box needs `data-lenis-prevent`.
- **Small screens:** the pop-up fits the width and does not cover the Send message button.

## Out of scope

- A separate `/contact` page
- Captcha, file attachments and automatic replies to visitors
- Saving messages in a database, or an admin page
- Analytics
- Changing the email link under Elsewhere, which stays as it is
- Fixing the "Contact" link in the navbar demo under Experiments

## Done when

- [ ] The Contact section is the last one on the home page, above the footer, and does not appear on project pages.
- [ ] A real message sent from the deployed site arrives at omkarwarik1204@gmail.com with name, email, company and message.
- [ ] Pressing Reply in Gmail addresses the visitor.
- [ ] A message without a company sends successfully.
- [ ] Empty required fields, a bad email address, a 9-character message and a 5,001-character message are each blocked with a clear error.
- [ ] Messages of exactly 10 and exactly 5,000 characters are accepted.
- [ ] The success pop-up appears, fades, and leaves an empty form.
- [ ] With the network off, the failure pop-up stays until dismissed, links to the email address, and the typed text is still there.
- [ ] Double-clicking Send message sends one message.
- [ ] The form can be completed and both pop-ups understood using only a keyboard and a screen reader.
- [ ] The section looks right at 360px and at desktop width.
- [ ] `npm run lint`, `npx tsc -b` and `npm run build` pass.

## Before building

Omkar needs to create a free Web3Forms access key for omkarwarik1204@gmail.com at https://web3forms.com, then add it as `VITE_WEB3FORMS_KEY` in `.env.local` and in the Vercel project settings.
