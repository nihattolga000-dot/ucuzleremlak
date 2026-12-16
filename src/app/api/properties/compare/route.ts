import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const properties = await prisma.property.findMany({
      where: { listingStatus: 'Yayında' },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ properties });
  } catch (error) {
    console.error('Compare API error:', error);
    return NextResponse.json({ properties: [] }, { status: 500 });
  }
}
