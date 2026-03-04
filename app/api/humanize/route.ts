import { NextRequest, NextResponse } from 'next/server';
import { createAIClient } from '@/lib/ai/client';
import { buildHumanizePrompt } from '@/lib/prompts';
import { HumanizeRequestSchema } from '@/lib/schema';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request
    const validationResult = HumanizeRequestSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: validationResult.error.issues },
        { status: 400 }
      );
    }

    const {
      text,
      audience,
      tone,
      humanizeLevel,
      addNewFacts,
      preserveTechnicalTerms,
      actionItems,
      provider,
      model,
    } = validationResult.data;

    // Build action items summary if provided
    const actionItemsSummary = actionItems
      ? actionItems
          .map((item) => `- ${item.issue}: ${item.how_to_fix}`)
          .join('\n')
      : undefined;

    // Build prompt
    const prompt = buildHumanizePrompt({
      text,
      audience,
      tone,
      humanizeLevel,
      addNewFacts,
      preserveTechnicalTerms,
      actionItemsSummary,
    });

    // Create AI client with specified provider and model
    const aiClient = createAIClient(provider || 'gemini', model);

    // Generate humanized content from AI
    const humanized = await aiClient.generateContent(prompt, {
      temperature: 0.7,
      maxOutputTokens: 8192,
    });

    return NextResponse.json({
      success: true,
      data: { original: text, humanized },
    });
  } catch (error) {
    console.error('Error in humanize API:', error);

    if (error instanceof Error) {
      return NextResponse.json(
        { error: 'Failed to humanize text', message: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to humanize text' },
      { status: 500 }
    );
  }
}
