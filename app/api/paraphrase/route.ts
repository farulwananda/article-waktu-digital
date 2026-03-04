import { NextRequest, NextResponse } from 'next/server';
import { createAIClient } from '@/lib/ai/client';
import { buildParaphrasePrompt } from '@/lib/prompts';
import { ParaphraseRequestSchema } from '@/lib/schema';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request
    const validationResult = ParaphraseRequestSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: validationResult.error.issues },
        { status: 400 }
      );
    }

    const { text, provider, model } = validationResult.data;

    // Build prompt
    const prompt = buildParaphrasePrompt({ text });

    // Create AI client with specified provider and model
    const aiClient = createAIClient(provider || 'gemini', model);

    // Generate paraphrased content from AI
    const paraphrased = await aiClient.generateContent(prompt, {
      temperature: 0.5,
      maxOutputTokens: 4096,
    });

    return NextResponse.json({
      success: true,
      data: { original: text, paraphrased },
    });
  } catch (error) {
    console.error('Error in paraphrase API:', error);

    if (error instanceof Error) {
      return NextResponse.json(
        { error: 'Failed to paraphrase text', message: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to paraphrase text' },
      { status: 500 }
    );
  }
}
