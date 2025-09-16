"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import styles from "./MainDashboard.module.css";

export default function Layout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [activePage, setActivePage] = useState("home");

  return (
    <div className={styles.layoutContainer}>
      <div className={styles.sidebar}>
        <Sidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          activePage={activePage}
          setActivePage={setActivePage}
        />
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
