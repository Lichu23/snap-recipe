type Props = { steps: string[] };

export default function StepList({ steps }: Props) {
  return (
    <ol className="flex flex-col gap-4">
      {steps.map((step, i) => (
        <li key={i} className="flex gap-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
            {i + 1}
          </span>
          <p className="text-sm leading-relaxed text-zinc-700">{step}</p>
        </li>
      ))}
    </ol>
  );
}
