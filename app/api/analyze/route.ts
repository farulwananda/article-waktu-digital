import { NextRequest, NextResponse } from 'next/server';
import { createAIClient } from '@/lib/ai/client';
import { buildAnalyzePrompt } from '@/lib/prompts';
import { AnalyzeRequestSchema, AnalysisSchema } from '@/lib/schema';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request
    const validationResult = AnalyzeRequestSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: validationResult.error.issues },
        { status: 400 }
      );
    }

    const { text, provider, model } = validationResult.data;

    // Build prompt
    const prompt = buildAnalyzePrompt({ text });

    // Create AI client with specified provider and model
    const aiClient = createAIClient(provider || 'gemini', model);

    // Generate analysis from AI
    const analysis = await aiClient.generateJson(prompt, AnalysisSchema);

    return NextResponse.json({ success: true, data: analysis });
  } catch (error) {
    console.error('Error in analyze API:', error);

    if (error instanceof Error) {
      return NextResponse.json(
        { error: 'Failed to analyze text', message: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to analyze text' },
      { status: 500 }
    );
  }
}
