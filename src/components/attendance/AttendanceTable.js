"use client";

import AttendanceToggle from "./AttendanceToggle";
import styles from "./AttendanceTable.module.css";

export default function AttendanceTable({ activityId, participants, statuses, onChange }) {
  if (participants.length === 0) {
    return <p className={styles["attendance-table-empty"]}>No participants in this pod.</p>;
  }

  return (
    <div className={styles["attendance-table-wrapper"]} tabIndex={0} role="region" aria-label="Attendance table">
      <table className={styles["attendance-table"]}>
        <thead>
          <tr>
            <th scope="col">Participant</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {participants.map((person) => (
            <tr key={person.id}>
              <th scope="row">
                <span className={styles["attendance-table-person"]}>
                  <svg
                    className={styles["attendance-table-avatar"]}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="10" r="3" />
                    <path d="M6 18.5c1.5-2.3 3.6-3.5 6-3.5s4.5 1.2 6 3.5" />
                  </svg>
                  {person.name}
                </span>
              </th>
              <td>
                {!statuses[person.id] && (
                  <span className={styles["attendance-table-unmarked"]}>Not marked</span>
                )}
                <AttendanceToggle
                  name={`attendance-${activityId}-${person.id}`}
                  participantName={person.name}
                  value={statuses[person.id] ?? null}
                  onChange={(status) => onChange(person.id, status)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
