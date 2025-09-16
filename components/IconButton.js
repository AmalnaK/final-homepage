"use client";
import Image from "next/image";
import styles from "./IconButton.module.css";

export default function IconButton({ text, icon, onClick }) {
  return (
    <button className={styles.iconButton} onClick={onClick}>
      <Image src={icon} alt="icon" width={24} height={24} />
      <span>{text}</span>
    </button>
  );
}
