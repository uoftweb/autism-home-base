'use client';

import { useRouter } from "next/navigation";

function BackButton() {
  const router = useRouter();

  return (
    <button type="button" onClick={() => router.back()}>
      {'< back'}
    </button>
  );
}

export default function AnnouncementsPage() {
  return (
    <>
      <BackButton />
      <h1>Announcements</h1>
    </>
  );
}
