'use client';

import AnnouncementCard from "@/components/announcements/AnnouncementCard";
import BackButton from "@/components/announcements/BackButton";
import "@/components/announcements/announcements.css";

import { announcements } from "@/mock-data/announcements";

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
    <div className="announcements-page">
      <div className="announcements-heading">
        <BackButton />
        <h1 className="announcements-title">Announcements</h1>
      </div>

      <div className="announcements-list">
        {getAnnouncements()}
      </div>
    </div>
  );
}
