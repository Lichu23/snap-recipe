import { NextRequest } from "next/server";

type GeminiRecipe = {
  name: string;
  time: string;
  servings: number;
  ingredients: string[];
  steps: string[];
};

type AnalyzeResponse = {
  ingredients: string[];
  recipes: GeminiRecipe[];
};

export type RecipeWithPhoto = GeminiRecipe & { photo: string | null };

function buildPrompt(
  mealType: string,
  dietary: string,
  excludeRecipes: string[]
): string {
  const dietaryPart =
    dietary && dietary !== "none" ? `, preferably ${dietary}` : "";
  const excludePart =
    excludeRecipes.length > 0
      ? ` Exclude these recipes: ${excludeRecipes.join(", ")}.`
      : "";

  return (
    `You are a chef assistant. The user wants ${mealType} recipes${dietaryPart}.` +
    ` Identify all visible food ingredients in this image and suggest exactly 3 recipes using them.${excludePart}` +
    ` Return only valid JSON, no extra text:\n` +
    `{"ingredients":["string"],"recipes":[{"name":"string","time":"string","servings":0,"ingredients":["string"],"steps":["string"]}]}`
  );
}

async function callGroq(
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<AnalyzeResponse> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("GROQ_API_KEY not set");

  const dataUrl = `data:${mimeType};base64,${base64Image}`;

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "meta-llama/llama-4-scout-17b-16e-instruct",
      temperature: 0.4,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: dataUrl } },
          ],
        },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Groq error ${res.status}: ${err}`);
  }

  const data = await res.json();
  const rawText: string = data?.choices?.[0]?.message?.content ?? "";

  const jsonMatch = rawText.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Groq returned no JSON");

  return JSON.parse(jsonMatch[0]) as AnalyzeResponse;
}

async function fetchUnsplashCandidates(
  recipeName: string
): Promise<string[]> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) return [];

  const query = `${recipeName} food`;

  const res = await fetch(
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=10&orientation=landscape`,
    { headers: { Authorization: `Client-ID ${accessKey}` } }
  );

  if (!res.ok) return [];

  const data = await res.json();
  const urls = (data?.results as Array<{ urls: { regular: string } }>)?.map(
    (r) => r.urls.regular
  ) ?? [];
  return urls;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      image,
      mealType,
      dietary = "none",
      excludeRecipes = [],
    } = body as {
      image: string;
      mealType: string;
      dietary?: string;
      excludeRecipes?: string[];
    };

    if (!image || !mealType) {
      return Response.json(
        { error: "image and mealType are required" },
        { status: 400 }
      );
    }

    // Strip data URL prefix if present: "data:image/jpeg;base64,..."
    const [header, base64Data] = image.includes(",")
      ? image.split(",")
      : ["data:image/jpeg;base64", image];

    const mimeType = header.match(/data:([^;]+)/)?.[1] ?? "image/jpeg";

    const prompt = buildPrompt(mealType, dietary, excludeRecipes);
    const result = await callGroq(base64Data, mimeType, prompt);

    const candidateLists = await Promise.all(
      result.recipes.map((recipe) => fetchUnsplashCandidates(recipe.name))
    );

    const usedUrls = new Set<string>();
    const recipesWithPhotos: RecipeWithPhoto[] = result.recipes.map(
      (recipe, i) => {
        const photo =
          candidateLists[i].find((url) => !usedUrls.has(url)) ?? null;
        if (photo) usedUrls.add(photo);
        return { ...recipe, photo };
      }
    );

    return Response.json({
      ingredients: result.ingredients,
      recipes: recipesWithPhotos,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}
