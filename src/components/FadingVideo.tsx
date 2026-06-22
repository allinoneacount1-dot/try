import { useRef, useEffect, useState, type CSSProperties } from "react";

interface FadingVideoProps {
  src: string | string[];
  className?: string;
  style?: CSSProperties;
}

export default function FadingVideo({
  src,
  className,
  style,
}: FadingVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const sources = Array.isArray(src) ? src : [src];
  const opacityRef = useRef(1);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let mounted = true;

    const fadeIn = () => {
      const start = performance.now();
      const duration = 500;

      const animate = (now: number) => {
        if (!mounted) return;
        const elapsed = now - start;
        opacityRef.current = Math.min(elapsed / duration, 1);
        video.style.opacity = String(opacityRef.current);
        if (elapsed < duration) {
          rafRef.current = requestAnimationFrame(animate);
        }
      };

      rafRef.current = requestAnimationFrame(animate);
    };

    const fadeOut = () => {
      const start = performance.now();
      const duration = 550;

      const animate = (now: number) => {
        if (!mounted) return;
        const elapsed = now - start;
        opacityRef.current = Math.max(1 - elapsed / duration, 0);
        video.style.opacity = String(opacityRef.current);
        if (elapsed < duration) {
          rafRef.current = requestAnimationFrame(animate);
        }
      };

      rafRef.current = requestAnimationFrame(animate);
    };

    const handleLoadedData = () => {
      fadeIn();
    };

    const handleTimeUpdate = () => {
      const remaining = video.duration - video.currentTime;
      if (remaining <= 0.55 && opacityRef.current > 0) {
        fadeOut();
      }
    };

    const handleEnded = () => {
      if (!mounted) return;
      if (sources.length === 1) {
        video.currentTime = 0;
        video.play();
        fadeIn();
      } else {
        const nextIndex = (currentIndex + 1) % sources.length;
        setCurrentIndex(nextIndex);
        video.src = sources[nextIndex];
        video.load();
        video.play();
        fadeIn();
      }
    };

    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", handleEnded);

    return () => {
      mounted = false;
      cancelAnimationFrame(rafRef.current);
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", handleEnded);
    };
  }, [sources, currentIndex]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      playsInline
      preload="auto"
      className={className}
      style={{ opacity: 0, ...style }}
      src={sources[currentIndex]}
    />
  );
}
