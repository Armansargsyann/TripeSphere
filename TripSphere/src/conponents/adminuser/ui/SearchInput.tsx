import { Search } from "lucide-react";

type SearchInputProps = {
  placeholder?: string;
  className?: string;
};

export default function SearchInput({
  placeholder = "Search...",
  className = "",
}: SearchInputProps) {
  return (
    <label
      className={[
        "flex w-full items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-2.5 text-sm text-slate-200/90 shadow-inner shadow-black/40",
        className,
      ].join(" ")}
    >
      <Search className="h-4 w-4 text-slate-400" />
      <input
        type="search"
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
      />
    </label>
  );
}
