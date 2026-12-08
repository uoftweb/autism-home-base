import { redirect } from "next/navigation";

// The app opens on the login screen. Once real sign-in exists, signed-in users should go to /dashboard instead.
export default function Home() {
  redirect("/login");
}
