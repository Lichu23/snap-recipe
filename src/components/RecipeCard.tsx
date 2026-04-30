"use client";

import { RecipeWithPhoto } from "@/app/api/analyze/route";

type Props = {
  recipe: RecipeWithPhoto;
  onSelect: () => void;
};

export default function RecipeCard({ recipe, onSelect }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-sm">
      {recipe.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={recipe.photo}
          alt={recipe.name}
          className="h-44 w-full object-cover"
        />
      ) : (
        <div className="flex h-44 w-full items-center justify-center bg-zinc-100 text-sm text-zinc-400">
          No photo
        </div>
      )}
      <div className="p-4">
        <h3 className="font-semibold text-zinc-900">{recipe.name}</h3>
        <p className="mt-1 text-sm text-zinc-500">
          {recipe.time} · {recipe.servings} servings
        </p>
        <button
          onClick={onSelect}
          className="mt-3 min-h-[44px] w-full rounded-xl bg-orange-500 text-sm font-semibold text-white"
        >
          See recipe
        </button>
      </div>
    </div>
  );
}
