import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const result = await auth.api.signOut({
      headers: request.headers,
      asResponse: true,
    });

    if (!result.ok) {
      return NextResponse.json(
        {
          success: false,
          message: "Logout failed.",
        },
        { status: result.status }
      );
    }

    const response = NextResponse.json({
      success: true,
      message: "Logged out successfully.",
    });

    for (const cookie of result.headers.getSetCookie()) {
      response.headers.append("Set-Cookie", cookie);
    }

    response.cookies.delete("aurelia_admin_session");

    return response;
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to log out.",
      },
      { status: 500 }
    );
  }
}