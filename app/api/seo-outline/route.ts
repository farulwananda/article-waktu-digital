import { NextRequest, NextResponse } from 'next/server';
import { createAIClient } from '@/lib/ai/client';
import { buildSeoOutlinePrompt } from '@/lib/prompts';
import { SeoOutlineRequestSchema, SeoOutlineSchema } from '@/lib/schema';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request
    const validationResult = SeoOutlineRequestSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: validationResult.error.issues },
        { status: 400 }
      );
    }

    const { topic, audience, tone, wordCount, mainKeyword, secondaryKeywords, provider, model } = validationResult.data;

    // Build prompt
    const prompt = buildSeoOutlinePrompt({
      topic,
      audience,
      tone,
      wordCount,
      mainKeyword,
      secondaryKeywords,
    });

    // Create AI client with specified provider and model
    const aiClient = createAIClient(provider || 'gemini', model);

    // Generate SEO + Outline from AI
    const result = await aiClient.generateJson(prompt, SeoOutlineSchema);

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error('Error in seo-outline API:', error);

    if (error instanceof Error) {
      return NextResponse.json(
        { error: 'Failed to generate SEO outline', message: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to generate SEO outline' },
      { status: 500 }
    );
  }
}
