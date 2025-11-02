import { NextResponse } from 'next/server';
import { AlbumProject, LayoutVersion } from '@/types';

// Mock API for saving project versions
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { projectId, versionName, frames, background } = body;

    if (!projectId || !versionName) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // In a real app, you would save to a database
    const version: LayoutVersion = {
      id: `version-${Date.now()}`,
      name: versionName,
      timestamp: Date.now(),
      frames: frames || [],
      background: background || { id: 'default', name: 'White', type: 'color', value: '#ffffff' },
    };

    return NextResponse.json({
      success: true,
      data: version,
      message: 'Version saved successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Save failed' },
      { status: 500 }
    );
  }
}

// Get project versions
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get('projectId');

  if (!projectId) {
    return NextResponse.json(
      { success: false, error: 'Project ID required' },
      { status: 400 }
    );
  }

  // Mock versions
  const versions: LayoutVersion[] = [
    {
      id: 'version-1',
      name: 'ver1.0',
      timestamp: Date.now() - 3600000,
      frames: [],
      background: { id: 'default', name: 'White', type: 'color', value: '#ffffff' },
    },
  ];

  return NextResponse.json({
    success: true,
    data: versions,
  });
}
