"use client";
import styles from "./page.module.css";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const handleNavigation = () => {
    router.push("/preferences");
  }
  return (
    <main className={styles.welcome}>
      <h1>Willkommen!</h1>
      <button onClick={handleNavigation}>Los Geht's</button>
    </main>
  );
}