"use client";

import { useState } from "react";
import AttendanceTable from "@/components/attendance/AttendanceTable";
import { activities } from "@/mock-data/activities";
import { attendance } from "@/mock-data/attendance";
import { profiles } from "@/mock-data/profiles";
import { pods } from "@/mock-data/pods";
import { ROLES, WEEKDAYS } from "@/lib/constants";
import { formatTimeRange } from "@/lib/utils";
import styles from "./page.module.css";

// Local state only: { [activityId]: { [profileId]: status } }. Nothing is saved yet.
function initialStatuses() {
  const result = {};
  for (const record of attendance) {
    result[record.activityId] ??= {};
    result[record.activityId][record.profileId] = record.status;
  }
  return result;
}

function activityLabel(activity) {
  const pod = pods.find((p) => p.id === activity.podId);
  return `${WEEKDAYS[activity.day]}: ${activity.title}, ${formatTimeRange(activity.start, activity.end)} (${pod?.name ?? "Unknown pod"})`;
}

export default function AttendancePage() {
  const [activityId, setActivityId] = useState(activities[0].id);
  const [statuses, setStatuses] = useState(initialStatuses);

  const activity = activities.find((a) => a.id === activityId);
  const participants = profiles.filter(
    (p) => p.role === ROLES.MEMBER && p.podIds.includes(activity.podId),
  );
  const current = statuses[activityId] ?? {};

  const count = (status) => participants.filter((p) => current[p.id] === status).length;
  const notMarked = participants.filter((p) => !current[p.id]).length;

  function setStatus(profileId, status) {
    setStatuses((prev) => ({
      ...prev,
      [activityId]: { ...prev[activityId], [profileId]: status },
    }));
  }

  return (
    <main className={styles["attendance-page"]}>
      <header className={styles["attendance-page-header"]}>
        <h1>Attendance</h1>
      </header>

      <div className={styles["attendance-page-content"]}>
        <div className={styles["attendance-page-picker"]}>
          <label htmlFor="attendance-activity">Activity</label>
          <select
            id="attendance-activity"
            value={activityId}
            onChange={(event) => setActivityId(event.target.value)}
            className={styles["attendance-page-select"]}
          >
            {activities.map((a) => (
              <option key={a.id} value={a.id}>
                {activityLabel(a)}
              </option>
            ))}
          </select>
        </div>

        <p className={styles["attendance-page-count"]} aria-live="polite">
          <strong>
            {count("present")} of {participants.length} present
          </strong>
          <span className={styles["attendance-page-breakdown"]}>
            {count("late")} late, {count("absent")} absent, {notMarked} not marked
          </span>
        </p>

        <AttendanceTable
          activityId={activityId}
          participants={participants}
          statuses={current}
          onChange={setStatus}
        />
      </div>
    </main>
  );
}
