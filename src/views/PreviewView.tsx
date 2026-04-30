"use client";

type Props = {
  image: string;
  onRetake: () => void;
  onAnalyze: () => void;
};

export default function PreviewView({ image, onRetake, onAnalyze }: Props) {
  return (
    <div className="flex h-dvh flex-col bg-black">
      <div className="relative flex-1 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt="Preview"
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex gap-3 bg-black px-5 pb-12 pt-4">
        <button
          onClick={onRetake}
          className="min-h-[56px] flex-1 rounded-2xl border border-zinc-600 text-sm font-semibold text-white"
        >
          Retake
        </button>
        <button
          onClick={onAnalyze}
          className="min-h-[56px] flex-1 rounded-2xl bg-orange-500 text-sm font-semibold text-white"
        >
          Analyze
        </button>
      </div>
    </div>
  );
}
