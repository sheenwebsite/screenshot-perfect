import { LoaderCircle, Pause, Play } from "lucide-react";
import { useRef, useState } from "react";

import musicAsset from "@/assets/wedding-instrumental.mp3.asset.json";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [error, setError] = useState("");

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    setIsStarting(true);
    setError("");
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setError("Music could not start. Please try again.");
    } finally {
      setIsStarting(false);
    }
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      {error ? (
        <p
          className="max-w-56 rounded-md bg-primary px-3 py-2 font-sans text-xs text-primary-foreground shadow-elegant"
          role="status"
        >
          {error}
        </p>
      ) : null}
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
        aria-pressed={isPlaying}
        className="group flex min-h-12 items-center gap-2.5 rounded-full border border-gold/60 bg-primary px-4 py-3 font-sans text-[0.65rem] font-medium tracking-[0.16em] text-primary-foreground uppercase shadow-elegant transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        {isStarting ? (
          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
        ) : isPlaying ? (
          <Pause className="size-4 fill-current" aria-hidden="true" />
        ) : (
          <Play className="size-4 fill-current" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{isPlaying ? "Pause music" : "Play music"}</span>
      </button>
      <audio ref={audioRef} src={musicAsset.url} loop preload="none" aria-hidden="true" />
    </div>
  );
}
