import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HiSpeakerWave, HiSpeakerXMark } from "react-icons/hi2";

// Feathered edges: two gradients (left↔right and top↔bottom) intersected, so all four
// edges dissolve into the white page. FEATHER is in px so every edge fades by the same
// amount, and the extra stops ease the fade instead of a straight linear ramp.
const FEATHER = 56;
const ramp = (dir: string) =>
  `linear-gradient(to ${dir}, transparent 0, rgb(0 0 0 / 0.35) ${FEATHER * 0.35}px, rgb(0 0 0 / 0.8) ${FEATHER * 0.7}px, #000 ${FEATHER}px, #000 calc(100% - ${FEATHER}px), rgb(0 0 0 / 0.8) calc(100% - ${FEATHER * 0.7}px), rgb(0 0 0 / 0.35) calc(100% - ${FEATHER * 0.35}px), transparent 100%)`;
const edgeFade = ramp("right");
const edgeFadeY = ramp("bottom");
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
  // The video file is only attached once the section nears the screen, so it doesn't
  // compete with the rest of the page while it first loads.
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          void video.play().catch(() => {});
        } else {
          // Off screen: stop decoding frames nobody can see.
          video.pause();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted) void video.play();
  };

  return (
    <section className="mx-auto flex w-full max-w-grid flex-col items-center gap-4 px-6 pb-32">
      <video
        ref={videoRef}
        src={shouldLoad ? "/konkan_beach_3d_novehicle.mp4" : undefined}
        autoPlay={shouldLoad}
        loop
        muted
        playsInline
        preload="none"
        aria-label="Konkan beach"
        style={fadeMask}
        // Native 4:3 frame (1440×1080), so none of the video is cropped away.
        className="aspect-4/3 w-full object-cover"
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
