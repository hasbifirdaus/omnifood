export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import Backendless from "@/lib/backendless.server";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 },
      );
    }

    const user = await Backendless.UserService.login(email, password, true);

    return NextResponse.json({
      message: "Login successful",
      user: {
        email: user.email,
        objectId: user.objectId,
      },
    });
  } catch (error: any) {
    console.error("LOGIN ERROR:", error);

    if (error?.code === 3003) {
      return NextResponse.json(
        { message: "Wrong email or password" },
        { status: 401 },
      );
    }

    if (error?.code === 3033) {
      return NextResponse.json(
        { message: "Account not found, please register" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { message: error?.message || "Login failed" },
      { status: 400 },
    );
  }
}
