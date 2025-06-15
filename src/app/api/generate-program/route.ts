import { OpenRouter } from "@openrouter/sdk";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const input = await request.json();
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "Missing OPENROUTER_API_KEY on the server" }, { status: 500 });
    }

    const openrouter = new OpenRouter({ apiKey });
    const stream = (await openrouter.chat.send({
      chatRequest: {
        model: "nvidia/nemotron-3-ultra-550b-a55b:free",
        messages: [
          {
            role: "user",
            content: `Create a personalized fitness and nutrition plan using this data:
Age: ${input.age}
Height: ${input.height} cm
Weight: ${input.weight} kg
Injuries or limitations: ${input.injuries}
Workout days: ${input.workoutDays}
Fitness goal: ${input.fitnessGoal}
Fitness level: ${input.fitnessLevel}
Dietary restrictions: ${input.dietaryRestrictions}

Return only valid JSON with exactly this structure:
{
  "workoutPlan": {
    "schedule": ["Monday"],
    "exercises": [{"day": "Monday", "routines": [{"name": "Exercise", "sets": 3, "reps": 10, "description": "Brief form cue"}]}]
  },
  "dietPlan": {
    "dailyCalories": 2000,
    "meals": [{"name": "Breakfast", "foods": ["Food 1", "Food 2"]}]
  }
}
Use numbers for sets, reps, and dailyCalories. Respect injuries and dietary restrictions. Do not provide medical diagnoses.`,
          },
        ],
        stream: true,
      },
    })) as AsyncIterable<{ choices: Array<{ delta?: { content?: string | null } }> }>;

    let response = "";
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) response += content;
    }

    const json = response.replace(/^```json\s*|\s*```$/g, "").trim();
    const plan = JSON.parse(json);
    return NextResponse.json({
      plan: {
        ...plan,
        id: crypto.randomUUID(),
        name: `${input.fitnessGoal} Plan - ${new Date().toLocaleDateString()}`,
        isActive: true,
      },
    });
  } catch (error) {
    console.error("Error generating fitness plan:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to generate fitness plan" },
      { status: 500 }
    );
  }
}
