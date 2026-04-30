"use client";

const MEAL_TYPES = [
  { value: "breakfast", label: "🌅 Breakfast" },
  { value: "lunch-dinner", label: "🍽 Lunch / Dinner" },
  { value: "dessert", label: "🍰 Dessert" },
  { value: "snack", label: "🥪 Snack" },
  { value: "surprise", label: "🎲 Surprise me" },
];

type Props = { value: string; onChange: (v: string) => void };

export default function MealTypeSelector({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {MEAL_TYPES.map((type) => (
        <button
          key={type.value}
          onClick={() => onChange(type.value)}
          className={`min-h-[44px] rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
            value === type.value
              ? "bg-orange-500 text-white"
              : "bg-zinc-100 text-zinc-700"
          }`}
        >
          {type.label}
        </button>
      ))}
    </div>
  );
}
