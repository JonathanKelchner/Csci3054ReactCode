import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase.js";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // save input to firebase
  async function handleSubmit(event) {
    event.preventDefault();
    setStatusMessage("");
    setSubmitting(true);

    try {
      await addDoc(collection(db, "user_input"), {
        email: email.trim(),
        text,
      });

      setEmail("");
      setText("");
      setStatusMessage(
        "Your message has been received. Thank you for your feedback!"
      );
    } catch {
      setStatusMessage("Something went wrong, please try again later!");
    } finally {
      setSubmitting(false);
    }
  }

  // return html for the contact form
  return (
    <main>
      <form id="input_form" onSubmit={handleSubmit}>
        <label htmlFor="input_email">
          Enter your email:
          <input
            id="input_email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <label htmlFor="input_text">
          Questions, comments, or concerns? Tell us!:
          <textarea
            id="input_text"
            autoComplete="off"
            value={text}
            onChange={(event) => setText(event.target.value)}
            required
          />
        </label>

        <button id="input_button" type="submit" disabled={submitting}>
          {submitting ? "Submitting…" : "Submit"}
        </button>
      </form>

      <p id="input_message" role="status">
        {statusMessage}
      </p>
    </main>
  );
}