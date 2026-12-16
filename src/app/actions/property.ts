'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

export async function addProperty(formData: FormData) {
  const title = (formData.get('title') as string || '').trim();
  const description = (formData.get('description') as string || '').trim();
  const price = parseFloat(formData.get('price') as string) || 0;
  const currency = (formData.get('currency') as string) || 'TRY';
  const location = (formData.get('location') as string || '').trim();
  const status = (formData.get('status') as string || '').trim();
  const type = (formData.get('type') as string || '').trim();
  const bedrooms = (formData.get('bedrooms') as string || '').trim();
  const bathrooms = parseInt(formData.get('bathrooms') as string) || 0;
  const area = parseInt(formData.get('area') as string) || 0;
  const netArea = parseInt(formData.get('netArea') as string) || 0;
  const floorNumber = (formData.get('floorNumber') as string || '').trim();
  const totalFloors = (formData.get('totalFloors') as string || '').trim();
  const balcony = (formData.get('balcony') as string || '').trim();
  const dues = parseFloat(formData.get('dues') as string) || 0;
  const deposit = parseFloat(formData.get('deposit') as string) || 0;
  const fromWho = (formData.get('fromWho') as string || 'Emlak Ofisinden').trim();
  const parking = formData.get('parking') as string;
  const buildingAge = formData.get('buildingAge') as string;
  const buildingCondition = formData.get('buildingCondition') as string;
  const heating = formData.get('heating') as string;
  const usageStatus = formData.get('usageStatus') as string;
  const titleStatus = formData.get('titleStatus') as string;

  console.log('[addProperty] Received:', { title, status, type, price, location, bedrooms, bathrooms, area });
  
  const imageFiles = formData.getAll('images') as File[];
  const imageUrls: string[] = [];

  const uploadsDir = join(process.cwd(), 'public/uploads');
  if (!existsSync(uploadsDir)) {
    await mkdir(uploadsDir, { recursive: true });
  }

  for (const file of imageFiles) {
    if (file && file.name) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
      const filePath = join(uploadsDir, fileName);
      await writeFile(filePath, buffer);
      imageUrls.push(`/uploads/${fileName}`);
    }
  }

  const coverImageUrl = imageUrls.length > 0 ? imageUrls[0] : '';
  const isExclusive = formData.get('isExclusive') === 'on';
  const hasVerifiedTitle = formData.get('hasVerifiedTitle') === 'on';
  const inComplex = formData.get('inComplex') === 'on';
  const hasLandscapeView = formData.get('hasLandscapeView') === 'on';
  const hasPool = formData.get('hasPool') === 'on';
  const hasGarage = formData.get('hasGarage') === 'on';
  const isSmartHome = formData.get('isSmartHome') === 'on';
  const isCreditEligible = formData.get('isCreditEligible') === 'on';
  const isExchangeable = formData.get('isExchangeable') === 'on';
  const tour3DUrl = (formData.get('tour3DUrl') as string) || '';
  
  let videoUrl = '';
  const videoFile = formData.get('videoFile') as File | null;
  if (videoFile && videoFile.name) {
    const bytes = await videoFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const fileName = `video-${Date.now()}-${videoFile.name.replace(/\s+/g, '-')}`;
    const filePath = join(uploadsDir, fileName);
    await writeFile(filePath, buffer);
    videoUrl = `/uploads/${fileName}`;
  }

  const kitchen = (formData.get('kitchen') as string) || '';
  const facade = (formData.get('facade') as string) || '';
  const interiorFeatures = (formData.get('interiorFeatures') as string) || '';
  const exteriorFeatures = (formData.get('exteriorFeatures') as string) || '';
  const neighborhoodFeatures = (formData.get('neighborhoodFeatures') as string) || '';
  const transportation = (formData.get('transportation') as string) || '';
  const viewFeatures = (formData.get('viewFeatures') as string) || '';
  const suitableForDisabled = (formData.get('suitableForDisabled') as string) || '';
  const mapLocation = (formData.get('mapLocation') as string) || '';
  const realEstateIndex = (formData.get('realEstateIndex') as string) || '';

  try {
    await prisma.property.create({
      data: {
        title,
        description,
        price,
        location,
        status,
        type,
        bedrooms,
        bathrooms,
        area,
        netArea,
        floorNumber,
        totalFloors,
        balcony,
        dues,
        deposit,
        fromWho,
        coverImage: coverImageUrl,
        currency,
        isExclusive,
        hasVerifiedTitle,
        parking: parking || "",
        buildingAge: buildingAge || "",
        buildingCondition: buildingCondition || "",
        heating: heating || "",
        usageStatus: usageStatus || "",
        titleStatus: titleStatus || "",
        inComplex,
        hasLandscapeView,
        hasPool,
        hasGarage,
        isSmartHome,
        isCreditEligible,
        isExchangeable,
        videoUrl,
        tour3DUrl,
        kitchen,
        facade,
        interiorFeatures,
        exteriorFeatures,
        neighborhoodFeatures,
        transportation,
        viewFeatures,
        suitableForDisabled,
        mapLocation,
        realEstateIndex,
        propertyNo: 'UCZ-' + Math.floor(100000 + Math.random() * 900000).toString(),
        views: 0,
        images: {
          create: imageUrls.map(url => ({ url }))
        }
      }
    });
    
    revalidatePath('/admin');
    revalidatePath('/'); // also invalidate home page so new property shows up
    
    return { success: true };
  } catch (error) {
    console.error('Failed to create property:', error);
    return { error: 'İlan eklenirken bir hata oluştu.' };
  }
}

export async function updateListingStatus(id: string, listingStatus: string) {
  try {
    await prisma.property.update({
      where: { id },
      data: { listingStatus },
    });
    revalidatePath('/admin');
    revalidatePath(`/properties/${id}`);
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Failed to update listingStatus:', error);
    return { error: 'Durum güncellenemedi.' };
  }
}

export async function deleteProperty(id: string) {
  try {
    await prisma.property.delete({ where: { id } });
    revalidatePath('/admin');
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Failed to delete property:', error);
    return { error: 'İlan silinirken bir hata oluştu.' };
  }
}

export async function updateProperty(id: string, formData: FormData) {
  const title = (formData.get('title') as string || '').trim();
  const description = (formData.get('description') as string || '').trim();
  const price = parseFloat(formData.get('price') as string) || 0;
  const currency = (formData.get('currency') as string) || 'TRY';
  const location = (formData.get('location') as string || '').trim();
  const status = (formData.get('status') as string || '').trim();
  const type = (formData.get('type') as string || '').trim();
  const bedrooms = (formData.get('bedrooms') as string || '').trim();
  const bathrooms = parseInt(formData.get('bathrooms') as string) || 0;
  const area = parseInt(formData.get('area') as string) || 0;
  const netArea = parseInt(formData.get('netArea') as string) || 0;
  const floorNumber = (formData.get('floorNumber') as string || '').trim();
  const totalFloors = (formData.get('totalFloors') as string || '').trim();
  const balcony = (formData.get('balcony') as string || '').trim();
  const dues = parseFloat(formData.get('dues') as string) || 0;
  const deposit = parseFloat(formData.get('deposit') as string) || 0;
  const fromWho = (formData.get('fromWho') as string || 'Emlak Ofisinden').trim();
  const parking = formData.get('parking') as string;
  const buildingAge = formData.get('buildingAge') as string;
  const buildingCondition = formData.get('buildingCondition') as string;
  const heating = formData.get('heating') as string;
  const usageStatus = formData.get('usageStatus') as string;
  const titleStatus = formData.get('titleStatus') as string;

  const imageFiles = formData.getAll('images') as File[];
  const newImageUrls: string[] = [];

  const uploadsDir = join(process.cwd(), 'public/uploads');
  if (!existsSync(uploadsDir)) {
    await mkdir(uploadsDir, { recursive: true });
  }

  for (const file of imageFiles) {
    if (file && file.name) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
      const filePath = join(uploadsDir, fileName);
      await writeFile(filePath, buffer);
      newImageUrls.push(`/uploads/${fileName}`);
    }
  }

  const existingProperty = await prisma.property.findUnique({
    where: { id },
    include: { images: true }
  });

  if (!existingProperty) {
    return { error: 'İlan bulunamadı.' };
  }

  let coverImageUrl = existingProperty.coverImage;
  if (newImageUrls.length > 0 && !coverImageUrl) {
    coverImageUrl = newImageUrls[0];
  }

  const isExclusive = formData.get('isExclusive') === 'on';
  const hasVerifiedTitle = formData.get('hasVerifiedTitle') === 'on';
  const inComplex = formData.get('inComplex') === 'on';
  const hasLandscapeView = formData.get('hasLandscapeView') === 'on';
  const hasPool = formData.get('hasPool') === 'on';
  const hasGarage = formData.get('hasGarage') === 'on';
  const isSmartHome = formData.get('isSmartHome') === 'on';
  const isCreditEligible = formData.get('isCreditEligible') === 'on';
  const isExchangeable = formData.get('isExchangeable') === 'on';
  const tour3DUrl = (formData.get('tour3DUrl') as string) || '';

  let videoUrl = existingProperty.videoUrl;
  const videoFile = formData.get('videoFile') as File | null;
  if (videoFile && videoFile.name) {
    const bytes = await videoFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const fileName = `video-${Date.now()}-${videoFile.name.replace(/\s+/g, '-')}`;
    const filePath = join(uploadsDir, fileName);
    await writeFile(filePath, buffer);
    videoUrl = `/uploads/${fileName}`;
  }

  const kitchen = (formData.get('kitchen') as string) || '';
  const facade = (formData.get('facade') as string) || '';
  const interiorFeatures = (formData.get('interiorFeatures') as string) || '';
  const exteriorFeatures = (formData.get('exteriorFeatures') as string) || '';
  const neighborhoodFeatures = (formData.get('neighborhoodFeatures') as string) || '';
  const transportation = (formData.get('transportation') as string) || '';
  const viewFeatures = (formData.get('viewFeatures') as string) || '';
  const suitableForDisabled = (formData.get('suitableForDisabled') as string) || '';
  const mapLocation = (formData.get('mapLocation') as string) || '';
  const realEstateIndex = (formData.get('realEstateIndex') as string) || '';

  try {
    await prisma.property.update({
      where: { id },
      data: {
        title,
        description,
        price,
        location,
        status,
        type,
        bedrooms,
        bathrooms,
        area,
        netArea,
        floorNumber,
        totalFloors,
        balcony,
        dues,
        deposit,
        fromWho,
        currency,
        isExclusive,
        hasVerifiedTitle,
        parking: parking || "",
        buildingAge: buildingAge || "",
        buildingCondition: buildingCondition || "",
        heating: heating || "",
        usageStatus: usageStatus || "",
        titleStatus: titleStatus || "",
        inComplex,
        hasLandscapeView,
        hasPool,
        hasGarage,
        isSmartHome,
        isCreditEligible,
        isExchangeable,
        videoUrl,
        tour3DUrl,
        kitchen,
        facade,
        interiorFeatures,
        exteriorFeatures,
        neighborhoodFeatures,
        transportation,
        viewFeatures,
        suitableForDisabled,
        mapLocation,
        realEstateIndex,
        ...(newImageUrls.length > 0 ? {
          images: {
            create: newImageUrls.map(url => ({ url }))
          }
        } : {})
      }
    });

    revalidatePath('/admin');
    revalidatePath(`/properties/${id}`);
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Failed to update property:', error);
    return { error: 'İlan güncellenirken bir hata oluştu.' };
  }
}
