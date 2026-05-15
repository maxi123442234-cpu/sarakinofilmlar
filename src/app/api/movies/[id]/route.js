import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req, context) {
  // Await the params to resolve them correctly in Next.js 15+
  const params = await context.params;
  const { id } = params;

  try {
    const movie = await prisma.movie.findUnique({
      where: { id },
      include: {
        episodes: {
          orderBy: { partNumber: 'asc' }
        }
      }
    });

    if (!movie) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json(movie);
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
