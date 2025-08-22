"use client";
import Image from "next/image";
import { useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <header className={styles.navbar}>
      <div className={styles.left}>
        <div className={styles.searchBox}>
          <div className={styles.searchBoxLeft}>
            <Image
            src="/icons/search-vector.svg"
            alt="Search"
            width={12}
            height={12}
            className={styles.searchIcon}
            priority
          />
          <span className={styles.searchText}>search...</span></div>
          <div>k</div>
          
          
        </div>
        
      </div>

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
            width={26}
            height={26}
            className={styles.icon}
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
            className={styles.icon}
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
            <span className={styles.profileName}>Mohammed Shafeek</span>
            <span className={styles.profileEmail}>samnath@faydn.digital</span>
          </div>
          <div className={styles.profileArrows}>
            <Image
              src="/icons/arrow-up.svg"
              alt="Open"
              width={8}
              height={8}
              className={styles.arrowIcon}
            />
            <Image
              src="/icons/arrow-down.svg"
              alt="Close"
              width={8}
              height={8}
              className={styles.arrowIcon}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
