"use client";

import styles from "./AttendanceToggle.module.css";

// Text and an icon sit next to the colour so status is never shown by colour alone.
const OPTIONS = [
  { value: "present", label: "Present", icon: "✓" },
  { value: "absent", label: "Absent", icon: "✕" },
  { value: "late", label: "Late", icon: "◷" },
];

export default function AttendanceToggle({ name, participantName, value, onChange }) {
  return (
    <fieldset className={styles["attendance-toggle"]}>
      <legend className={styles["attendance-toggle-legend"]}>
        Attendance for {participantName}
      </legend>
      {OPTIONS.map((option) => (
        <label
          key={option.value}
          className={`${styles["attendance-toggle-option"]} ${styles[`attendance-toggle-${option.value}`]}`}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className={styles["attendance-toggle-input"]}
          />
          <span className={styles["attendance-toggle-icon"]} aria-hidden="true">
            {option.icon}
          </span>
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
