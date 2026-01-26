import { useEffect, useMemo, useState } from "react";
import getImageSrc from "../../utils/getImageSrc";

type CountryImageCarouselProps = {
  images: string[];
  alt: string;
};

export default function CountryImageCarousel({
  images,
  alt,
}: CountryImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const normalizedImages = useMemo(
    () => images.filter(Boolean),
    [images],
  );

  useEffect(() => {
    if (normalizedImages.length <= 1 || paused) {
      return;
    }

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % normalizedImages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [normalizedImages.length, paused]);

  useEffect(() => {
    if (activeIndex >= normalizedImages.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, normalizedImages.length]);

  if (normalizedImages.length === 0) {
    return (
      <div className="h-full w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
    );
  }

  return (
    <div
      className="relative h-fullw-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {normalizedImages.map((src, index) => (
        <img
          src={getImageSrc(src, "/jpg1.jpg")}
          key={`${src}-${index}`}
          alt={alt}
          className={[
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out",
            index === activeIndex ? "opacity-100" : "opacity-0",
          ].join(" ")}
          loading="lazy"
        />
      ))}
    </div>
  );
}
