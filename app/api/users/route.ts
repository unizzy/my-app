import { NextRequest, NextResponse } from "next/server";
import { getDatabaseConnection } from "@/app/lib/database";
import { User } from "@/app/entities/User";
import bcrypt from "bcryptjs";

export async function GET() {
  try {
    const connection = await getDatabaseConnection();
    const userRepository = connection.getRepository(User);

    const users = await userRepository.find({
      order: { createdAt: "DESC" },
    });

    return NextResponse.json({
      success: true,
      data: users,
      count: users.length,
    });
  } catch (error: any) {
    console.error("GET /api/users error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const connection = await getDatabaseConnection();
    const userRepository = connection.getRepository(User);

    const { email, name, password, image } = await req.json();

    if (!email || !name || !password) {
      return NextResponse.json(
        { success: false, error: "Email, name and password are required" },
        { status: 400 }
      );
    }

    const existingUser = await userRepository.findOne({ where: { email } });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: "User already exists" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = userRepository.create({
      email,
      name,
      password: hashedPassword,
      image,
    });

    await userRepository.save(user);

    return NextResponse.json(
      { success: true },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

