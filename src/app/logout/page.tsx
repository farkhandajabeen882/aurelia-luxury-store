"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";

export default function LogoutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setLoading(true);
    setError("");

    try {
      const result = await signOut();

      if (result.error) {
        setError("Logout failed. Please try again.");
        return;
      }

      router.push("/login");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 text-center">

        <h1 className="text-3xl font-black text-blue-800">
          AURELIA
        </h1>

        <h2 className="text-xl font-bold text-slate-900 mt-4">
          Logout
        </h2>

        <p className="text-slate-600 mt-3 mb-6">
          Are you sure you want to log out?
        </p>

        {error && (
          <p className="text-red-600 mb-4" role="alert">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={handleLogout}
          disabled={loading}
          style={{
            backgroundColor: "#dc2626",
            color: "#ffffff",
            width: "100%",
            padding: "14px",
            borderRadius: "8px",
            fontWeight: "bold",
            fontSize: "16px",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.6 : 1,
          }}
        >
          {loading ? "Logging out..." : "Confirm Logout"}
        </button>

        <button
          type="button"
          onClick={() => router.push("/")}
          className="mt-4 text-blue-700 font-semibold"
        >
          Cancel
        </button>

      </div>
    </main>
  );
}