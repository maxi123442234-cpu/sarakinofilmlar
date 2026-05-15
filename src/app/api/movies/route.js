import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q');

  const movies = await prisma.movie.findMany({
    where: q ? {
      title: { contains: q }
    } : undefined,
    include: {
      episodes: {
        orderBy: { partNumber: 'asc' }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  return NextResponse.json(movies);
}

export async function POST(req) {
  const user = await getUserFromRequest();
  if (!user || (user.role !== 'ADMIN' && user.role !== 'SUPERADMIN')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { title, description, coverImage } = await req.json();

  const movie = await prisma.movie.create({
    data: {
      title,
      description,
      coverImage
    }
  });

  return NextResponse.json(movie);
}
