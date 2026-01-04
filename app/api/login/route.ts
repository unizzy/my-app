import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDatabaseConnection } from "@/app/lib/database";
import { User } from "@/app/entities/User";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required" },
        { status: 400 }
      );
    }

    const connection = await getDatabaseConnection();
    const userRepository = connection.getRepository(User);

    const user = await userRepository.findOne({ where: { email } });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return NextResponse.json(
        { success: false, error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // ⚠️ Session handling will be added later (NextAuth / JWT)
    return NextResponse.json(
      { success: true, user: { id: user.id, name: user.name, email: user.email } },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
