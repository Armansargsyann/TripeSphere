type Props = {
  message: string;
  onRetry?: () => void;
};

export default function Error({ message, onRetry }: Props) {
  return (
    <div role="alert" className="rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-200">
      <div>{message}</div>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
        >
          Retry
        </button>
      ) : null}
    </div>
  );
}
