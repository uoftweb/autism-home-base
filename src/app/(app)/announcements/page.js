'use client';

import { useRouter } from "next/navigation";
import AnnouncementCard from "@/components/announcements/AnnouncementCard";

import { announcements } from "@/mock-data/announcements";

// UI Components
function BackButton() {
  const router = useRouter();

  return (
    <button type="button" onClick={() => router.back()}>
      {'< back'}
    </button>
  );
}

// Helper functions
function getAnnouncements() {
  const announcementCards = announcements.map((announcement) => (
    <AnnouncementCard
      key={announcement.id}
      id={announcement.id}
      podId={announcement.podId}
      username={announcement.username}
      date={announcement.date}
      title={announcement.title}
      body={announcement.body}
      attachments={announcement.attachments}
    />
  ));

  return announcementCards;
}


export default function AnnouncementsPage() {
  return (
    <>
      <BackButton />
      <h1>Announcements</h1>
      {getAnnouncements()}
    </>
  );
}
