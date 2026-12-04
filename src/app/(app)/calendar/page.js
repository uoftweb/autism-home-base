"use client"

import ActivityCard from "@/components/calendar/ActivityCard";
import WeekGrid from "@/components/calendar/WeekGrid";
import WeekDaysButtons from "@/components/calendar/WeekDaysButtons";
import React, { useState } from "react";
import { activities } from "@/mock-data/activities";

const PROGRAM_START = "2026-07-06";

function getSelectedDate(weekOffset, dayIndex) {
  const date = new Date(PROGRAM_START + "T00:00:00");
  date.setDate(date.getDate() + weekOffset * 7 + dayIndex);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const dayOfMonth = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${dayOfMonth}`;
}

function formatWeekLabel(weekOffset) {
  const start = new Date(PROGRAM_START + "T00:00:00");
  start.setDate(start.getDate() + weekOffset * 7);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);

  const sameYear = start.getFullYear() === end.getFullYear();
  const startStr = start.toLocaleDateString("en-CA", {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
  });
  const endStr = end.toLocaleDateString("en-CA", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const range = `${startStr} – ${endStr}`;
  return weekOffset >= 0 ? `${range}` : range;
}

export default function CalendarPage() {
  const [day, setDay] = useState(0);
  const [week, setWeek] = useState(0);

  const selectedDate = getSelectedDate(week, day);
  const weekLabel = formatWeekLabel(week);
  const dayActivities = activities.filter(
    (activity) => activity.date === selectedDate
  );

  return <div style={{
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "50px"
  }}>
    <WeekDaysButtons
      day={day}
      setDay={setDay}
      week={week}
      setWeek={setWeek}
      weekLabel={weekLabel}
    />
    {dayActivities.length === 0
      ? <h1 style={{ color: 'var(--color-text-dark-green)' }}>No activities are planned for today</h1>
      : <WeekGrid>{dayActivities.map((activity) =>
        <ActivityCard
          key={activity.id}
          activityName={activity.title}
          startTime={activity.start}
          endTime={activity.end}
          location={activity.location}
          podId={activity.podId} />)}</WeekGrid>}
  </div>;
}
