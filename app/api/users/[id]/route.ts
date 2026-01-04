// app/api/users/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getDatabaseConnection } from '@/app/lib/database';
import { User } from '@/app/entities/User';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const connection = await getDatabaseConnection();
    const userRepository = connection.getRepository(User);
    
    const user = await userRepository.findOne({
      where: { id: parseInt(params.id) }
    });
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: user });
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch user' },
      { status: 500 }
    );
  }
}