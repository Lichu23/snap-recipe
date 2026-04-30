"use client";

import { RecipeWithPhoto } from "@/app/api/analyze/route";
import IngredientBadge from "@/components/IngredientBadge";
import RecipeCard from "@/components/RecipeCard";

type Props = {
  ingredients: string[];
  recipes: RecipeWithPhoto[];
  onSelectRecipe: (recipe: RecipeWithPhoto) => void;
  onShowMore: () => void;
  onScanAgain: () => void;
  isLoadingMore: boolean;
};

export default function ResultsView({
  ingredients,
  recipes,
  onSelectRecipe,
  onShowMore,
  onScanAgain,
  isLoadingMore,
}: Props) {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <div className="sticky top-0 z-10 bg-white px-5 pb-4 pt-8">
        <h2 className="text-xl font-bold text-zinc-900">Here's what I found</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {ingredients.map((ing) => (
            <IngredientBadge key={ing} label={ing} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 px-5 pb-4">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.name}
            recipe={recipe}
            onSelect={() => onSelectRecipe(recipe)}
          />
        ))}
      </div>

      <div className="mt-2 flex flex-col gap-3 px-5 pb-10">
        <button
          onClick={onShowMore}
          disabled={isLoadingMore}
          className="min-h-[44px] w-full rounded-2xl border border-zinc-200 text-sm font-semibold text-zinc-700 transition-opacity disabled:opacity-40"
        >
          {isLoadingMore ? "Loading…" : "Show more recipes"}
        </button>
        <button
          onClick={onScanAgain}
          className="min-h-[44px] w-full rounded-2xl text-sm font-medium text-zinc-400"
        >
          Scan again
        </button>
      </div>
    </div>
  );
}
