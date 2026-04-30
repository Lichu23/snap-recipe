"use client";

import { RecipeWithPhoto } from "@/app/api/analyze/route";
import StepList from "@/components/StepList";

type Props = {
  recipe: RecipeWithPhoto;
  onBack: () => void;
};

export default function RecipeDetailView({ recipe, onBack }: Props) {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <div className="relative h-64 w-full shrink-0 bg-zinc-200">
        {recipe.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={recipe.photo}
            alt={recipe.name}
            className="h-full w-full object-cover"
          />
        )}
        <button
          onClick={onBack}
          className="absolute left-4 top-12 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-black/50 text-lg text-white"
          aria-label="Go back"
        >
          ←
        </button>
      </div>

      <div className="flex flex-col gap-6 px-5 pb-10 pt-6">
        <div>
          <h2 className="text-xl font-bold text-zinc-900">{recipe.name}</h2>
          <p className="mt-1 text-sm text-zinc-500">
            {recipe.time} · {recipe.servings} servings
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-base font-semibold text-zinc-800">
            Ingredients
          </h3>
          <ul className="flex flex-col gap-2">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-zinc-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                {ing}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-base font-semibold text-zinc-800">
            Instructions
          </h3>
          <StepList steps={recipe.steps} />
        </div>
      </div>
    </div>
  );
}
