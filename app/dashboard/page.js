"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { msalInstance } from "@/lib/msalConfig";

export default function DashboardPage() {
  const router = useRouter();
  const [account, setAccount] = useState(null);

  useEffect(() => {
    const accounts = msalInstance.getAllAccounts();
    if (accounts.length > 0) {
      msalInstance.setActiveAccount(accounts[0]);
      setAccount(accounts[0]);
    } else {
      router.push("/enterorg");
    }
  }, [router]);

  return (
    <div>
      <h1>Dashboard</h1>
      {account ? (
        <p>Welcome, {account.username}</p>
      ) : (
        <p>Loading account info...</p>
      )}
    </div>
  );
}
