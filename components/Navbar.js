"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [account, setAccount] = useState(null);

  useEffect(() => {
    setAccount({
      name: "Amalna K Harish",
      username: "amalna@example.com",
    });
  }, []);

  if (!account) {
    return (
      <header className={styles.navbar}>
        <div className={styles.right}>
          <p>Loading user info...</p>
        </div>
      </header>
    );
  }

  return (
    <header className={styles.navbar}>
      <div className={styles.right}>
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle theme"
          className={styles.iconButton}
        >
          <Image
            src="/icons/sun-moon.svg"
            alt="Theme"
            width={24}
            height={24}
            className={`${styles.icon24} ${styles.icon}`}
            priority
          />
        </button>
        <button
          type="button"
          aria-label="Notifications"
          className={`${styles.iconButton} ${styles.bellButton}`}
        >
          <Image
            src="/icons/bell.svg"
            alt="Notifications"
            width={24}
            height={24}
            className={`${styles.icon24} ${styles.icon}`}
          />
        </button>
        <div className={styles.profile}>
          <Image
            src="/images/profilepic.png"
            alt="Profile"
            width={40}
            height={40}
            className={styles.profileImg}
            priority
          />
          <div className={styles.profileInfo}>
            <span className={styles.profileName}>{account.name}</span>
            <span className={styles.profileEmail}>{account.username}</span>
          </div>
          <div className={styles.profileArrows}>
            <Image
              src="/icons/arrow-down.svg"
              alt="Arrow"
              width={24}
              height={24}
              className={`${styles.icon24} ${styles.arrowIcon}`}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
