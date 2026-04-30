const STEPS = [
  "Compressing image",
  "Reading ingredients",
  "Generating recipes",
  "Loading photos",
];

type Props = { step: number };

export default function LoadingView({ step }: Props) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10 px-8">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-200 border-t-orange-500" />

      <div className="flex w-full max-w-xs flex-col gap-4">
        {STEPS.map((label, i) => (
          <div key={i} className="flex items-center gap-3">
            <div
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                i < step
                  ? "bg-orange-500"
                  : i === step
                    ? "border-2 border-orange-500"
                    : "border-2 border-zinc-200"
              }`}
            >
              {i < step && (
                <svg
                  className="h-3 w-3 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </div>
            <span
              className={`text-sm ${
                i === step
                  ? "font-semibold text-zinc-900"
                  : i < step
                    ? "text-zinc-400 line-through"
                    : "text-zinc-400"
              }`}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
