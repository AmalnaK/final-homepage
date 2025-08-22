"use client";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import styles from "./MainDashboard.module.css";

export default function MainDashboardLayout({ children }) {
  return (
    <div className={styles.layoutContainer}>
      <div className={styles.sidebar}>
        <Sidebar />
      </div>  
      <div className={styles.dashContent}>
        <div className={styles.navbar}>
          <Navbar />
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
