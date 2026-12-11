import { useRef, useState, type CSSProperties } from "react";
import { HiSpeakerWave, HiSpeakerXMark } from "react-icons/hi2";

const edgeFade = "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)";
const edgeFadeY = "linear-gradient(to bottom, transparent, #000 8%, #000 92%, transparent)";
const fadeMask: CSSProperties = {
  maskImage: `${edgeFade}, ${edgeFadeY}`,
  WebkitMaskImage: `${edgeFade}, ${edgeFadeY}`,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
};

export function BeachVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  // Browsers only autoplay muted video, so it starts muted and the visitor opts in to sound.
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted) void video.play();
  };

  return (
    <section className="mx-auto flex w-full max-w-grid flex-col items-center gap-4 px-6 pb-24">
      <video
        ref={videoRef}
        src="/konkan_beach_3d_novehicle.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label="Konkan beach"
        style={fadeMask}
        className="aspect-square w-full max-w-140 object-cover"
      />

      {/* Below the video rather than on it, so the fade doesn't wash the button out. */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={muted ? "Turn sound on" : "Turn sound off"}
        aria-pressed={!muted}
        className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-small text-ink transition-colors hover:bg-avatar"
      >
        {muted ? <HiSpeakerXMark size={16} /> : <HiSpeakerWave size={16} />}
        {muted ? "Sound off" : "Sound on"}
      </button>
    </section>
  );
}
