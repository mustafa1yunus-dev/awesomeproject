import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: Request) {
  try {
    const { prompt, category } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const enhancedPrompt = `Generate a detailed recipe in JSON format. ${
      category ? `The recipe should be in the ${category} category.` : ''
    } ${prompt ? prompt : 'Create a delicious and unique recipe.'}

    Return ONLY valid JSON with this exact structure (no markdown, no code blocks):
    {
      "title": "Recipe Name",
      "description": "Brief appetizing description (1-2 sentences)",
      "category": "${category || 'Main Course'}",
      "cookTime": "XX minutes",
      "servings": 4,
      "rating": 4.5,
      "difficulty": "Easy/Medium/Hard",
      "calories": 350,
      "ingredients": ["ingredient 1", "ingredient 2"],
      "instructions": ["step 1", "step 2"],
      "dietaryTags": ["tag1", "tag2"]
    }`;

    const result = await model.generateContent(enhancedPrompt);
    const response = await result.response;
    let text = response.text();

    // Clean up the response - remove markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    const recipe = JSON.parse(text);

    // Add a generated ID and placeholder image
    const fullRecipe = {
      id: Date.now().toString(),
      image: `https://source.unsplash.com/800x600/?${encodeURIComponent(
        recipe.title || 'food'
      )}`,
      ...recipe,
    };

    return NextResponse.json(fullRecipe);
  } catch (error) {
    console.error('Error generating recipe:', error);
    return NextResponse.json(
      { error: 'Failed to generate recipe' },
      { status: 500 }
    );
  }
}
