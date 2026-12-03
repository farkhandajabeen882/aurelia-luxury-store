import "server-only";

import { headers } from "next/headers";
import { connection } from "next/server";
import { auth } from "@/lib/auth";

export async function isAdminAuthenticated(): Promise<boolean> {
  await connection();

  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    return session?.user?.role === "admin";
  } catch {
    return false;
  }
}