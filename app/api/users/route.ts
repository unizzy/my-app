import { NextRequest, NextResponse } from 'next/server';
import { getDatabaseConnection } from '@/app/lib/database';
import { User } from '@/app/entities/User';

export async function GET(request: NextRequest) {
  try {
    // Get database connection
    const connection = await getDatabaseConnection();
    
    // Get repository
    const userRepository = connection.getRepository(User);
    
    // Query users
    const users = await userRepository.find({
      order: { createdAt: 'DESC' }
    });
    
    return NextResponse.json({
      success: true,
      data: users,
      count: users.length
    });
    
  } catch (error: any) {
    console.error('API Error:', error);
    
    return NextResponse.json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}