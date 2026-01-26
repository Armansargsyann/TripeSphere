import CountryImageCarousel from "./CountryImageCarousel";

type CountryCardProps = {
  name: string;
  description?: string;
  images: string[];
};

export default function CountryCard({
  name,
  description,
  images,
}: CountryCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 shadow-[0_18px_55px_rgba(0,0,0,0.45)] transition-all hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_22px_70px_rgba(0,0,0,0.55)]">
      <div className="relative h-44 w-full">
        <CountryImageCarousel images={images} alt={name} />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4">
          <h3 className="text-base font-semibold text-white">{name}</h3>
          <p className="mt-1 text-xs text-slate-200/70 line-clamp-2">
            {description || "Explore a curated destination with memorable stays."}
          </p>
        </div>
      </div>
    </div>
  );
}
