// API route for getting and updating content
import { NextRequest, NextResponse } from 'next/server';
import { getContent, updateContent } from '@/lib/content';
import { getUserFromToken } from '@/lib/auth';

// GET: Fetch current content
export async function GET() {
  try {
    const content = getContent();
    return NextResponse.json(content, { status: 200 });
  } catch (error) {
    console.error('Error fetching content:', error);
    return NextResponse.json(
      { message: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}

// PUT: Update content (requires authentication)
export async function PUT(request: NextRequest) {
  try {
    // Check authentication
    const authHeader = request.headers.get('authorization');
    const userEmail = getUserFromToken(authHeader);

    if (!userEmail) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get new content from request
    const newContent = await request.json();

    // Update content
    updateContent(newContent);

    return NextResponse.json(
      { message: 'Content updated successfully', content: newContent },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating content:', error);
    return NextResponse.json(
      { message: 'Failed to update content' },
      { status: 500 }
    );
  }
}

