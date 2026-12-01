"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/auth/Button";
import Input from "@/components/auth/Input";
import { getLoginErrors } from "./loginValidation";
import styles from "./LoginForm.module.css";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const statusTimer = useRef(null);

  useEffect(() => () => clearTimeout(statusTimer.current), []);

  // Clear the status, then set it after a short delay. React merges two updates made in the
  // same handler, so without the delay an identical failure would not be announced again.
  function announce(message) {
    clearTimeout(statusTimer.current);
    setStatus("");
    statusTimer.current = setTimeout(() => setStatus(message), 100);
  }

  function handleChange(field, setValue) {
    return (event) => {
      const value = event.target.value;
      setValue(value);
      if (!errors[field]) return;
      const values = { email, password, [field]: value };
      if (!getLoginErrors(values)[field]) {
        setErrors(({ [field]: _fixed, ...rest }) => rest);
      }
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    const next = getLoginErrors({ email, password });

    if (Object.keys(next).length > 0) {
      setErrors(next);
      (next.email ? emailRef : passwordRef).current.focus();
      announce(Object.values(next).join(". ") + ".");
      return;
    }

    clearTimeout(statusTimer.current);
    setStatus("");
    // Supabase sign-in (supabase.auth.signInWithPassword) goes here.
    router.push("/dashboard");
  }

  return (
    // method="post": a submit before hydration must never put the password in the URL.
    <form method="post" noValidate onSubmit={handleSubmit} className={styles["login-form"]}>
      <Input
        label="Email"
        type="email"
        name="email"
        autoComplete="username"
        placeholder="name@example.com"
        value={email}
        onChange={handleChange("email", setEmail)}
        error={errors.email}
        ref={emailRef}
      />
      <Input
        label="Password"
        type="password"
        name="password"
        autoComplete="current-password"
        value={password}
        onChange={handleChange("password", setPassword)}
        error={errors.password}
        ref={passwordRef}
      />
      <Button type="submit" fullWidth className={styles["login-form-submit"]}>
        Log in
      </Button>
      <p role="status" className={styles["login-form-status"]}>
        {status}
      </p>
    </form>
  );
}
