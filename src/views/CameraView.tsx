"use client";

import { useEffect } from "react";
import { useCamera } from "@/hooks/useCamera";

type Props = {
  onCapture: (dataUrl: string) => void;
  onBack: () => void;
};

export default function CameraView({ onCapture, onBack }: Props) {
  const { videoRef, isStreaming, error, startCamera, stopCamera, captureFrame } =
    useCamera();

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, [startCamera, stopCamera]);

  function handleCapture() {
    const frame = captureFrame();
    if (frame) {
      stopCamera();
      onCapture(frame);
    }
  }

  return (
    <div className="relative flex h-dvh w-full flex-col bg-black">
      <video
        ref={videoRef}
        playsInline
        muted
        className="absolute inset-0 h-full w-full object-cover"
      />

      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/80 p-8 text-center">
          <p className="text-base font-semibold text-white">
            Camera access denied
          </p>
          <p className="text-sm text-zinc-400">{error}</p>
          <button
            onClick={onBack}
            className="min-h-[44px] rounded-xl bg-white px-6 text-sm font-semibold text-zinc-900"
          >
            Go back
          </button>
        </div>
      )}

      {!error && (
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-8 pb-12 pt-4">
          <button
            onClick={() => {
              stopCamera();
              onBack();
            }}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-black/50 px-5 text-sm font-medium text-white"
          >
            Back
          </button>

          <button
            onClick={handleCapture}
            disabled={!isStreaming}
            className="h-16 w-16 rounded-full border-4 border-white bg-white/20 transition-opacity disabled:opacity-40"
            aria-label="Capture photo"
          />

          <div className="w-[72px]" />
        </div>
      )}
    </div>
  );
}
