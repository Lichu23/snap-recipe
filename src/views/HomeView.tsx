"use client";

import { useRef } from "react";
import MealTypeSelector from "@/components/MealTypeSelector";
import DietarySelector from "@/components/DietarySelector";

type Props = {
  mealType: string;
  dietary: string;
  onMealTypeChange: (v: string) => void;
  onDietaryChange: (v: string) => void;
  onOpenCamera: () => void;
  onUpload: (dataUrl: string) => void;
};

export default function HomeView({
  mealType,
  dietary,
  onMealTypeChange,
  onDietaryChange,
  onOpenCamera,
  onUpload,
}: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onUpload(ev.target?.result as string);
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  return (
    <div className="flex flex-1 flex-col px-5 pb-10 pt-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900">Snap Recipe 📸</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Scan your ingredients, get recipes instantly.
        </p>
      </div>

      <div className="mb-6">
        <p className="mb-3 text-sm font-semibold text-zinc-700">
          What are you making?
        </p>
        <MealTypeSelector value={mealType} onChange={onMealTypeChange} />
      </div>

      <div className="mb-auto">
        <p className="mb-3 text-sm font-semibold text-zinc-700">
          Dietary preference
        </p>
        <DietarySelector value={dietary} onChange={onDietaryChange} />
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <button
          onClick={onOpenCamera}
          disabled={!mealType}
          className="min-h-[56px] w-full rounded-2xl bg-orange-500 text-base font-semibold text-white transition-opacity disabled:opacity-40"
        >
          Open Camera
        </button>

        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={!mealType}
          className="min-h-[44px] w-full rounded-2xl text-sm font-medium text-zinc-500 transition-opacity disabled:opacity-40"
        >
          Upload a photo instead
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFile}
        />
      </div>
    </div>
  );
}
