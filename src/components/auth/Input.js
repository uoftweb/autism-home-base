"use client";

import { useId } from "react";
import styles from "./Input.module.css";

export default function Input({ label, id, error, hint, className, ref, ...rest }) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : null;
  const errorId = error ? `${fieldId}-error` : null;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={[styles["input-field"], className].filter(Boolean).join(" ")}>
      <label htmlFor={fieldId} className={styles["input-field-label"]}>
        {label}
      </label>
      {hint && (
        <p id={hintId} className={styles["input-field-hint"]}>
          {hint}
        </p>
      )}
      <input
        id={fieldId}
        ref={ref}
        className={styles["input-field-input"]}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {error && (
        <p id={errorId} className={styles["input-field-error"]}>
          {error}
        </p>
      )}
    </div>
  );
}
