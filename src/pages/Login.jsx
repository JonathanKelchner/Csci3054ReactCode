import { useEffect, useState } from "react";
import { useOutletContext, useNavigate } from "react-router";
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase.js";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { setTitle } = useOutletContext();

  // change the title and header based on which mode we're in
  useEffect(() => {
    const titles = {
      signin: "Sign In",
      signup: "Create Account",
      reset: "Reset Password",
    };

    setTitle(titles[mode]);
  }, [mode, setTitle]);

  // submits the input for whichever mode the user was on (signin, create account, reset password)
  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setSubmitting(true);

    try {
      if (mode === "signin") {
        await signInWithEmailAndPassword(auth, email.trim(), password);
        navigate("10/index.html", { replace: true });
      } else if (mode === "signup") {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
        navigate("10/index.html", { replace: true });
      } else {
        await sendPasswordResetEmail(auth, email.trim());
        setMessage(
          "If an account exists for that email, a reset email has been sent."
        );
      }
    } catch {
      setMessage("Could not complete that request. Check your details and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const isResetMode = mode === "reset";

  // returns the html for the submission form and the buttons for it
  return (
    <main>
      <section className="card" id="auth_card">
        <h2>
          {mode === "signin" && "Sign In"}
          {mode === "signup" && "Create Account"}
          {isResetMode && "Reset Password"}
        </h2>

        <form onSubmit={handleSubmit}>
          <label>
            Email:
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>

          {!isResetMode && (
            <label>
              Password:
              <input
                type="password"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
          )}

          <button type="submit" disabled={submitting}>
            {submitting
              ? "Please wait…"
              : mode === "signin"
                ? "Sign In"
                : mode === "signup"
                  ? "Create Account"
                  : "Send Reset Email"}
          </button>
          <div>
            <button type="button" onClick={() => { setMode("signin"); setMessage(""); }}>
              Sign In
            </button>
            <button type="button" onClick={() => { setMode("signup"); setMessage(""); }}>
              Create Account
            </button>
            <button type="button" onClick={() => { setMode("reset"); setMessage(""); }}>
              Reset Password
            </button>
          </div>
        </form>

        <p role="status">{message}</p>
      </section>
    </main>
  );
}