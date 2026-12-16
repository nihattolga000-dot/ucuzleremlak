import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, message, type, propertyId, propertyTitle } = body;

    if (!name || !phone) {
      return NextResponse.json({ error: 'Ad Soyad ve Telefon zorunludur.' }, { status: 400 });
    }

    const created = await prisma.contactRequest.create({
      data: {
        name: String(name).trim(),
        phone: String(phone).trim(),
        email: email ? String(email).trim() : '',
        message: message ? String(message).trim() : '',
        type: type ? String(type) : 'İletişim',
        propertyId: propertyId ? String(propertyId) : '',
        propertyTitle: propertyTitle ? String(propertyTitle) : '',
      },
    });

    return NextResponse.json({ success: true, id: created.id });
  } catch (error) {
    console.error('Contact request error:', error);
    return NextResponse.json({ error: 'Talep gönderilirken hata oluştu.' }, { status: 500 });
  }
}
