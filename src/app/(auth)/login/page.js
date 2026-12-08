import Image from "next/image";
import LoginForm from "@/components/auth/LoginForm";
import { SUPPORT_EMAIL } from "@/lib/constants";
import styles from "./page.module.css";

export const metadata = {
  title: "Log in · AHB Weekly Planner",
};

export default function LoginPage() {
  return (
    <div className={styles["login-page"]}>
      <main className={styles["login-page-main"]}>
        <Image
          className={styles["login-page-logo"]}
          src="/logo.png"
          width={433}
          height={234}
          alt="Autism Home Base"
          priority
        />
        <h1 className={styles["login-page-title"]}>Log in</h1>
        <LoginForm />
      </main>
      <footer className={styles["login-page-footer"]}>
        Having troubles? Contact us at{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`}>
          <strong>{SUPPORT_EMAIL}</strong>
        </a>
      </footer>
    </div>
  );
}
