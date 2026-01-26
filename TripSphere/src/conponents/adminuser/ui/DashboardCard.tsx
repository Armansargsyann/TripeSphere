import getImageSrc from "../../../utils/getImageSrc";

type DashboardCardProps = {
  title: string;
  subtitle: string;
  meta?: string;
  price?: string;
  time?: string;
  imageUrl?: string;
};

export default function DashboardCard({
  title,
  subtitle,
  meta,
  price,
  time,
  imageUrl,
}: DashboardCardProps) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_18px_55px_rgba(0,0,0,0.35)] transition-all hover:-translate-y-1 hover:border-white/20 hover:bg-white/10">
      <div className="relative h-32 overflow-hidden">
        {imageUrl ? (
          <img
            src={getImageSrc(imageUrl, "/jpg1.jpg")}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-indigo-500/40 via-slate-900 to-cyan-500/30" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-base font-semibold text-white">{title}</p>
          <p className="mt-1 text-xs text-slate-300/70">{subtitle}</p>
        </div>

        {meta ? (
          <p className="text-xs text-slate-300/70">{meta}</p>
        ) : null}

        <div className="mt-auto flex items-center justify-between text-xs text-slate-300/80">
          <span>{price}</span>
          <span>{time}</span>
        </div>
      </div>
    </div>
  );
}
