import { NextResponse } from 'next/server';
import { Photo } from '@/types';

// Mock API for fetching photos
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '20');
  const search = searchParams.get('search') || '';

  // Generate mock photos
  const photos: Photo[] = Array.from({ length: 50 }, (_, i) => ({
    id: `photo-${i + 1}`,
    url: `https://picsum.photos/800/600?random=${i + 1}`,
    thumbnailUrl: `https://picsum.photos/200/150?random=${i + 1}`,
    width: 800,
    height: 600,
    selected: false,
  }));

  // Filter by search term
  const filtered = search
    ? photos.filter((p) => p.id.toLowerCase().includes(search.toLowerCase()))
    : photos;

  // Paginate
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginated = filtered.slice(start, end);

  return NextResponse.json({
    success: true,
    data: paginated,
    total: filtered.length,
    page,
    limit,
  });
}

// Mock API for uploading photos
export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      );
    }

    // In a real app, you would upload to cloud storage
    // For now, return a mock response
    const photo: Photo = {
      id: `photo-${Date.now()}`,
      url: `https://picsum.photos/800/600?random=${Date.now()}`,
      thumbnailUrl: `https://picsum.photos/200/150?random=${Date.now()}`,
      width: 800,
      height: 600,
    };

    return NextResponse.json({
      success: true,
      data: photo,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Upload failed' },
      { status: 500 }
    );
  }
}
