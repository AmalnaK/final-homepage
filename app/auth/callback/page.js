"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { msalInstance } from "@/lib/msalConfig";

export default function CallbackPage() {
  const router = useRouter();

  useEffect(() => {
    async function handleLogin() {
      try {
        const response = await msalInstance.handleRedirectPromise();
        console.log("Redirect response:", response);

        if (response && response.account) {
          
          await fetch("/api/auth/set-token", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token: response.accessToken }),
          });

          
          msalInstance.setActiveAccount(response.account);

          router.push("/dashboard");
        } else {
          
          const accounts = msalInstance.getAllAccounts();
          if (accounts.length > 0) {
            msalInstance.setActiveAccount(accounts[0]);
            router.push("/dashboard");
          } else {
            console.warn("No account found in redirect response or cache");
            router.push("/enterorg");
          }
        }
      } catch (err) {
        console.error("Callback error:", err);
        router.push("/enterorg");
      }
    }

    handleLogin();
  }, [router]);

  return <p>Finishing login...</p>;
}
