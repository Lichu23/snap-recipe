type Props = { label: string };

export default function IngredientBadge({ label }: Props) {
  return (
    <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-sm font-medium capitalize text-orange-700">
      {label}
    </span>
  );
}
