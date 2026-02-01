import { NextResponse } from "next/server";
import Backendless from "@/lib/backendless.server";

export async function GET() {
  try {
    const data = await Backendless.Data.of("BlogPost").find();
    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch blogs", error },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const savedBlog = await Backendless.Data.of("BlogPost").save({
      ...body,
      publishDate: new Date(body.publishDate),
    });

    return NextResponse.json({ data: savedBlog });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Failed to create blog" },
      { status: 500 },
    );
  }
}
