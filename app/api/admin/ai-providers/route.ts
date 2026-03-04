import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import {
  getAllProviders,
  updateProviderConfig,
  addModel,
  updateModel,
  deleteModel,
} from '@/lib/ai/providers';
import { AIProvider } from '@/lib/ai/providers';

/**
 * GET /api/admin/ai-providers
 * Get all AI provider configurations
 */
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const providers = await getAllProviders();
    return NextResponse.json({ providers });
  } catch (error) {
    console.error('Error fetching AI providers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch AI providers' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/admin/ai-providers
 * Update AI provider configuration
 */
export async function PUT(request: NextRequest) {
  try {
    const session = await auth();
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { provider, apiKey, isEnabled, primaryModelName } = body;

    if (!provider || !['gemini', 'openai', 'deepseek'].includes(provider)) {
      return NextResponse.json({ error: 'Invalid provider' }, { status: 400 });
    }

    const updated = await updateProviderConfig(provider as AIProvider, {
      apiKey,
      isEnabled,
      primaryModelName,
    });

    return NextResponse.json({ provider: updated });
  } catch (error) {
    console.error('Error updating AI provider:', error);
    return NextResponse.json(
      { error: 'Failed to update AI provider' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/admin/ai-providers/models
 * Add new model
 */
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { provider, name, label, isActive } = body;

    if (!provider || !name || !label) {
      return NextResponse.json(
        { error: 'Provider, name, and label are required' },
        { status: 400 }
      );
    }

    const model = await addModel(provider as AIProvider, { name, label, is_active: isActive });
    return NextResponse.json({ model });
  } catch (error) {
    console.error('Error adding model:', error);
    return NextResponse.json(
      { error: 'Failed to add model' },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/admin/ai-providers/models
 * Update model
 */
export async function PATCH(request: NextRequest) {
  try {
    const session = await auth();
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { provider, name, label, isActive } = body;

    if (!provider || !name) {
      return NextResponse.json(
        { error: 'Provider and name are required' },
        { status: 400 }
      );
    }

    const model = await updateModel(provider as AIProvider, name, { label, is_active: isActive });
    return NextResponse.json({ model });
  } catch (error) {
    console.error('Error updating model:', error);
    return NextResponse.json(
      { error: 'Failed to update model' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/ai-providers/models
 * Delete model
 */
export async function DELETE(request: NextRequest) {
  try {
    const session = await auth();
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const provider = searchParams.get('provider');
    const name = searchParams.get('name');

    if (!provider || !name) {
      return NextResponse.json(
        { error: 'Provider and name are required' },
        { status: 400 }
      );
    }

    await deleteModel(provider as AIProvider, name);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting model:', error);
    return NextResponse.json(
      { error: 'Failed to delete model' },
      { status: 500 }
    );
  }
}
