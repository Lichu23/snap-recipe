"use client";

import { useState } from "react";
import { RecipeWithPhoto } from "@/app/api/analyze/route";
import { compressImage } from "@/utils/compressImage";
import HomeView from "@/views/HomeView";
import CameraView from "@/views/CameraView";
import PreviewView from "@/views/PreviewView";
import LoadingView from "@/views/LoadingView";
import ResultsView from "@/views/ResultsView";
import RecipeDetailView from "@/views/RecipeDetailView";

export type View =
  | "home"
  | "camera"
  | "preview"
  | "loading"
  | "results"
  | "recipe-detail";

function delay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export default function AppShell() {
  const [currentView, setCurrentView] = useState<View>("home");
  const [mealType, setMealType] = useState("");
  const [dietary, setDietary] = useState("none");
  const [rawImage, setRawImage] = useState<string | null>(null);
  const [previewSource, setPreviewSource] = useState<"camera" | "home">("camera");
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [recipes, setRecipes] = useState<RecipeWithPhoto[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeWithPhoto | null>(null);
  const [excludedRecipes, setExcludedRecipes] = useState<string[]>([]);
  const [loadingStep, setLoadingStep] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  async function analyze(image: string, exclude: string[] = []) {
    setCurrentView("loading");
    setLoadingStep(0); // Compressing

    try {
      const compressed = await compressImage(image);

      setLoadingStep(1); // Reading ingredients
      const fetchPromise = fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: compressed,
          mealType,
          dietary,
          excludeRecipes: exclude,
        }),
      }).then((r) => r.json());

      // wait for both the fetch and a minimum display time for step 1
      const [data] = await Promise.all([fetchPromise, delay(1500)]);

      setLoadingStep(2); // Generating recipes
      await delay(600);

      setLoadingStep(3); // Loading photos
      await delay(500);

      if (data.error) throw new Error(data.error);

      const newRecipes = data.recipes as RecipeWithPhoto[];
      setIngredients(data.ingredients);
      setRecipes(newRecipes);
      setExcludedRecipes(newRecipes.map((r) => r.name));
      setCurrentView("results");
    } catch {
      setCurrentView("preview");
    }
  }

  async function handleShowMore() {
    if (!rawImage) return;
    setIsLoadingMore(true);
    try {
      const compressed = await compressImage(rawImage);
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: compressed,
          mealType,
          dietary,
          excludeRecipes: excludedRecipes,
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      const newRecipes = data.recipes as RecipeWithPhoto[];
      setRecipes((prev) => [...prev, ...newRecipes]);
      setExcludedRecipes((prev) => [...prev, ...newRecipes.map((r) => r.name)]);
    } catch {
      // silent fail — user stays on results
    } finally {
      setIsLoadingMore(false);
    }
  }

  function handleScanAgain() {
    setMealType("");
    setDietary("none");
    setRawImage(null);
    setIngredients([]);
    setRecipes([]);
    setSelectedRecipe(null);
    setExcludedRecipes([]);
    setCurrentView("home");
  }

  function handleUpload(dataUrl: string) {
    setRawImage(dataUrl);
    setPreviewSource("home");
    setCurrentView("preview");
  }

  function handleCapture(dataUrl: string) {
    setRawImage(dataUrl);
    setPreviewSource("camera");
    setCurrentView("preview");
  }

  return (
    <main className="flex min-h-dvh w-full max-w-[430px] flex-col bg-white mx-auto">
      {currentView === "home" && (
        <HomeView
          mealType={mealType}
          dietary={dietary}
          onMealTypeChange={setMealType}
          onDietaryChange={setDietary}
          onOpenCamera={() => setCurrentView("camera")}
          onUpload={handleUpload}
        />
      )}

      {currentView === "camera" && (
        <CameraView
          onCapture={handleCapture}
          onBack={() => setCurrentView("home")}
        />
      )}

      {currentView === "preview" && rawImage && (
        <PreviewView
          image={rawImage}
          onRetake={() => setCurrentView(previewSource)}
          onAnalyze={() => analyze(rawImage)}
        />
      )}

      {currentView === "loading" && <LoadingView step={loadingStep} />}

      {currentView === "results" && (
        <ResultsView
          ingredients={ingredients}
          recipes={recipes}
          onSelectRecipe={(recipe) => {
            setSelectedRecipe(recipe);
            setCurrentView("recipe-detail");
          }}
          onShowMore={handleShowMore}
          onScanAgain={handleScanAgain}
          isLoadingMore={isLoadingMore}
        />
      )}

      {currentView === "recipe-detail" && selectedRecipe && (
        <RecipeDetailView
          recipe={selectedRecipe}
          onBack={() => setCurrentView("results")}
        />
      )}
    </main>
  );
}
