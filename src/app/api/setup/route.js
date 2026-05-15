import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

export async function GET() {
  const count = await prisma.user.count();
  if (count > 0) {
    return NextResponse.json({ message: 'Already setup' });
  }

  const hashedPassword = await bcrypt.hash('admin123', 10);
  const user = await prisma.user.create({
    data: {
      username: 'admin',
      password: hashedPassword,
      role: 'SUPERADMIN',
    },
  });

  return NextResponse.json({ message: 'Superadmin created', username: 'admin', password: 'admin123' });
}
