"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import {
  ShoppingBag,
  Package,
  ArrowLeft,
  Loader2,
  ShieldCheck,
} from "lucide-react";

type Order = {
  id: number;
  total_amount: string;
  status: string;
  payment_status: string;
  created_at: string;
};

export default function MyOrdersPage() {
  const { data: session, isPending } = useSession();
  const user = session?.user;

  if (isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <Loader2 className="animate-spin" />
      </main>
    );
  }

  if (
    !user ||
    !("role" in user) ||
    user.role !== "customer"
  ) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F4F7FF] p-6">
        <div className="w-full max-w-md bg-white p-10 text-center shadow-lg">
          <h1 className="text-3xl font-black text-[#1739BA]">
            AURELIA.
          </h1>

          <h2 className="my-6 text-2xl font-bold">
            Customer Login Required
          </h2>

          <Link
            href="/login"
            style={{
              backgroundColor: "#1739BA",
              color: "#ffffff",
            }}
            className="block p-4 font-bold"
          >
            LOGIN
          </Link>
        </div>
      </main>
    );
  }

  return <CustomerOrders key={user.id} />;
}

function CustomerOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadOrders() {
      try {
        const response = await fetch("/api/my-orders", {
          cache: "no-store",
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Unable to load orders."
          );
        }

        setOrders(data.orders || []);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load orders."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadOrders();

    return () => controller.abort();
  }, []);

  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#111B35]">

      <header className="border-b border-blue-100 bg-white p-7">
        <div className="mx-auto flex max-w-6xl items-center justify-between">

          <Link
            href="/"
            className="text-3xl font-black text-[#1739BA]"
          >
            AURELIA.
          </Link>

          <Link
            href="/logout"
            className="font-bold text-[#1739BA]"
          >
            LOGOUT
          </Link>

        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-14">

        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 font-bold text-[#1739BA]"
        >
          <ArrowLeft size={18} />
          BACK TO STORE
        </Link>

        <div className="mb-10 flex items-center gap-4">

          <div className="bg-[#FFE59B] p-5 text-[#1739BA]">
            <ShoppingBag size={30} />
          </div>

          <div>
            <h1 className="text-4xl font-black">
              MY ORDERS.
            </h1>

            <p className="mt-2 text-slate-500">
              View and track your AURELIA orders.
            </p>
          </div>

        </div>

        <div className="mb-8 flex items-center gap-2 font-semibold text-emerald-700">
          <ShieldCheck size={20} />
          Secure Customer Order History
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 bg-white p-16">

            <Loader2 className="animate-spin" />

            Loading your orders...

          </div>
        ) : error ? (
          <div className="bg-red-50 p-6 text-red-700">
            {error}
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white p-16 text-center shadow-sm">

            <Package
              size={45}
              className="mx-auto mb-5 text-[#1739BA]"
            />

            <h2 className="text-xl font-bold">
              No orders yet
            </h2>

            <Link
              href="/"
              className="mt-6 inline-block font-bold text-[#1739BA]"
            >
              CONTINUE SHOPPING
            </Link>

          </div>
        ) : (
          <div className="space-y-5">

            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-blue-100 bg-white p-7 shadow-sm"
              >

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">

                  <div>
                    <p className="text-xs font-bold text-slate-500">
                      ORDER REFERENCE
                    </p>

                    <p className="mt-2 font-black text-[#1739BA]">
                      AUR-{String(order.id).padStart(6, "0")}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-500">
                      ORDER DATE
                    </p>

                    <p className="mt-2 font-semibold">
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-500">
                      TOTAL AMOUNT
                    </p>

                    <p className="mt-2 font-black text-[#1739BA]">
                      ${Number(order.total_amount).toFixed(2)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-500">
                      ORDER STATUS
                    </p>

                    <p
                      className={`mt-2 font-bold uppercase ${
                        order.status.toLowerCase() === "completed"
                          ? "text-emerald-700"
                          : "text-amber-600"
                      }`}
                    >
                      {order.status}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-500">
                      PAYMENT STATUS
                    </p>

                    <p className="mt-2 font-bold uppercase">
                      {order.payment_status}
                    </p>
                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </section>

    </main>
  );
}