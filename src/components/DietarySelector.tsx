"use client";

const DIETARY = [
  { value: "none", label: "None" },
  { value: "vegetarian", label: "Vegetarian" },
  { value: "vegan", label: "Vegan" },
  { value: "gluten-free", label: "Gluten-free" },
];

type Props = { value: string; onChange: (v: string) => void };

export default function DietarySelector({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {DIETARY.map((d) => (
        <button
          key={d.value}
          onClick={() => onChange(d.value)}
          className={`min-h-[44px] rounded-full px-4 text-sm font-medium transition-colors ${
            value === d.value
              ? "bg-zinc-800 text-white"
              : "bg-zinc-100 text-zinc-600"
          }`}
        >
          {d.label}
        </button>
      ))}
    </div>
  );
}
