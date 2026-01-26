import { useRef } from "react";

export default function TripCoverInput({ onChange }: { onChange: (file: File) => void }) {
  const ref = useRef<HTMLInputElement | null>(null);

  const trigger = () => ref.current?.click();

  return (
    <>
      <input
        ref={ref}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onChange(f);
        }}
      />
      <button onClick={trigger} className="hidden"></button>
    </>
  );
}
