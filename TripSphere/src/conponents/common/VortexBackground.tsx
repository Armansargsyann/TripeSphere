type Props = {
  className?: string;
};

export default function VortexBackground({ className = "" }: Props) {
  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),transparent_45%),radial-gradient(circle_at_30%_60%,_rgba(168,85,247,0.16),transparent_45%),radial-gradient(circle_at_80%_30%,_rgba(34,211,238,0.14),transparent_40%)]" />
      <div className="absolute -top-20 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-300/20 via-sky-400/10 to-purple-400/20 blur-3xl vortex-spin" />
      <div className="absolute bottom-[-120px] right-[-120px] h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-emerald-300/15 via-cyan-300/10 to-indigo-300/15 blur-3xl vortex-spin-slow" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/45" />
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .vortex-spin, .vortex-spin-slow { animation: none !important; }
        }
        .vortex-spin {
          animation: vortexSpin 24s linear infinite;
        }
        .vortex-spin-slow {
          animation: vortexSpinReverse 36s linear infinite;
        }
        @keyframes vortexSpin {
          from { transform: translateX(-50%) rotate(0deg); }
          to { transform: translateX(-50%) rotate(360deg); }
        }
        @keyframes vortexSpinReverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
      `}</style>
    </div>
  );
}
