import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function POST(req) {
  const user = await getUserFromRequest();
  if (!user || (user.role !== 'ADMIN' && user.role !== 'SUPERADMIN')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { movieId, partNumber, videoUrl } = await req.json();

  const episode = await prisma.episode.create({
    data: {
      movieId,
      partNumber: parseInt(partNumber),
      videoUrl
    }
  });

  return NextResponse.json(episode);
}
