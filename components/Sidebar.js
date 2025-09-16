"use client";
import styles from "./Sidebar.module.css";
import Image from "next/image";

const menuItems = [
  { name: "Home", id: "home", icon: "home" },
  { name: "AI Registry", id: "aiRegistry", icon: "ai-registry" },
  { name: "Vendor Registry", id: "vendorRegistry", icon: "vendor-registry" },
  { name: "Model Registry", id: "modelRegistry", icon: "model-registry" },
  { name: "Dashboards", id: "dashboards", icon: "dashboards" },
  { name: "Governance Center", id: "governance", icon: "governance-center" },
  { name: "Users & Teams", id: "users", icon: "users-teams" },
];

const settingItems = [
  { name: "Help Center", id: "helpCenter", icon: "help-center" },
  { name: "Settings", id: "settings", icon: "settings" },
];

export default function Sidebar({ collapsed, setCollapsed, activePage, setActivePage }) {
  const handleClose = () => setCollapsed(true);
  const handleMenuClick = (id) => {
    setActivePage(id);
    setCollapsed(false);
  };

  return (
    <div className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`}>
      <div className={styles.header}>
        <Image
          src={collapsed ? "/shortlogo.svg" : "/leanlogo.svg"}
          alt="Logo"
          width={120}
          height={32}
        />
        {!collapsed && (
          <Image
            src="/icons/close.svg"
            alt="Close"
            width={24}
            height={24}
            onClick={handleClose}
          />
        )}
      </div>

      <div className={styles.sectionTitle}>GENERAL</div>
      <div className={styles.divider}></div>

      <div className={styles.menuList}>
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`${styles.menuItem} ${activePage === item.id ? styles.active : ""}`}
            onClick={() => handleMenuClick(item.id)}
          >
            <Image
              src={`/icons/${item.icon}.svg`}
              alt={item.name}
              width={24}
              height={24}
            />
            {!collapsed && <span>{item.name}</span>}
          </div>
        ))}
      </div>

      <div className={styles.sectionTitle}>SETTINGS</div>
      <div className={styles.divider}></div>

      <div className={styles.menuList}>
        {settingItems.map((item) => (
          <div
            key={item.id}
            className={`${styles.menuItem} ${activePage === item.id ? styles.active : ""}`}
            onClick={() => handleMenuClick(item.id)}
          >
            <Image
              src={`/icons/${item.icon}.svg`}
              alt={item.name}
              width={24}
              height={24}
            />
            {!collapsed && <span>{item.name}</span>}
          </div>
        ))}
      </div>

      <div className={styles.divider}></div>

      <div
        className={`${styles.menuItem} ${styles.logout}`}
        onClick={() => handleMenuClick("logout")}
      >
        <Image src="/icons/log-out.svg" alt="Logout" width={24} height={24} />
        {!collapsed && <span>Logout</span>}
      </div>
    </div>
  );
}