import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

export async function POST(req: NextRequest) {
  console.log("Request received");
  try {
    const body = await req.json();
    console.log("Request body:", body);

    if (!body || !body.userName) {
      return NextResponse.json({ error: "Missing userName in body" }, { status: 400 });
    }

    const { userName } = body;
    console.log("userName:", userName);

    const result = await prisma.allInstaUser.create({
      data: { userName: userName },
      select: { id: true },
    });

    console.log("Created user in Prisma:", result);
    return NextResponse.json({ id: result.id }, { status: 201 });
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { error: "Failed to create user", details: String(error) },
      { status: 500 }
    );
  }
}