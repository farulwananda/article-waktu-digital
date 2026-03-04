import { NextRequest, NextResponse } from 'next/server';
import { createAIClient } from '@/lib/ai/client';
import { buildArticlePrompt } from '@/lib/prompts';
import { ArticleRequestSchema } from '@/lib/schema';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request
    const validationResult = ArticleRequestSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: validationResult.error.issues },
        { status: 400 }
      );
    }

    const { outline, audience, tone, wordCount, provider, model } = validationResult.data;

    // Build prompt with outline as JSON string
    const prompt = buildArticlePrompt({
      outline: JSON.stringify(outline, null, 2),
      audience,
      tone,
      wordCount,
    });

    // Create AI client with specified provider and model
    const aiClient = createAIClient(provider || 'gemini', model);

    // Generate article from AI
    const content = await aiClient.generateContent(prompt, {
      temperature: 0.7,
      maxOutputTokens: 8192,
    });

    return NextResponse.json({ success: true, data: { content } });
  } catch (error) {
    console.error('Error in article API:', error);

    if (error instanceof Error) {
      return NextResponse.json(
        { error: 'Failed to generate article', message: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to generate article' },
      { status: 500 }
    );
  }
}
