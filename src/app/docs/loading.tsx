export default function DocsLoading() {
  return (
    <div className="max-w-3xl animate-pulse">
      <div className="h-3 w-40 rounded bg-[var(--color-bone-300)]/80" />
      <div className="mt-6 h-10 w-2/3 rounded-lg bg-[var(--color-bone-300)]/80" />
      <div className="mt-4 h-5 w-1/2 rounded bg-[var(--color-bone-300)]/60" />
      <div className="mt-10 flex flex-col gap-4">
        <div className="h-4 w-full rounded bg-[var(--color-bone-300)]/60" />
        <div className="h-4 w-11/12 rounded bg-[var(--color-bone-300)]/60" />
        <div className="h-4 w-10/12 rounded bg-[var(--color-bone-300)]/60" />
      </div>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="h-28 rounded-2xl bg-[var(--color-bone-300)]/50" />
        <div className="h-28 rounded-2xl bg-[var(--color-bone-300)]/50" />
      </div>
    </div>
  );
}
