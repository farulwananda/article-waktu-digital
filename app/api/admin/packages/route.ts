import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET - Fetch all packages
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const packages = await prisma.packages.findMany({
      include: {
        _count: {
          select: { subscriptions: true },
        },
      },
      orderBy: {
        price: 'asc',
      },
    });

    return NextResponse.json({ packages });
  } catch (error) {
    console.error('Error fetching packages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch packages' },
      { status: 500 }
    );
  }
}

// POST - Create new package
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      name,
      type,
      price,
      max_usage,
      duration,
      features,
      is_popular,
      is_active,
    } = body;

    // Validate required fields
    if (!name || !type || !price) {
      return NextResponse.json(
        { error: 'Name, type, and price are required' },
        { status: 400 }
      );
    }

    // Check if package type already exists (for non-custom packages)
    if (['FREE', 'BASIC', 'PRO', 'ENTERPRISE'].includes(type)) {
      const existingPackage = await prisma.packages.findUnique({
        where: { type: type as any },
      });

      if (existingPackage && existingPackage.name !== name) {
        return NextResponse.json(
          { error: 'Package with this type already exists' },
          { status: 400 }
        );
      }
    }

    // Create package
    const pkg = await prisma.packages.create({
      data: {
        name,
        type: type as any,
        price: parseInt(price),
        max_usage: parseInt(max_usage) || 0,
        duration: parseInt(duration) || 30,
        features: JSON.stringify(features || []),
        is_popular: is_popular || false,
        is_active: is_active !== undefined ? is_active : true,
      },
    });

    return NextResponse.json({
      success: true,
      package: pkg,
    });
  } catch (error) {
    console.error('Error creating package:', error);
    return NextResponse.json(
      { error: 'Failed to create package' },
      { status: 500 }
    );
  }
}
