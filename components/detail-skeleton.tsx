export function DetailSkeleton({ label }: { label: string }) {
  return <section aria-busy="true" aria-label={label} className="site-shell section-space min-h-screen supports-[height:100svh]:min-h-[100svh]">
    <span className="sr-only">{label}</span>
    <div className="skeleton h-11 w-32 rounded-full" />
    <div className="skeleton mb-4 mt-6 h-14 w-3/4 rounded-xl sm:h-20" />
    <div className="skeleton mb-7 h-5 max-w-lg rounded" />
    <div className="skeleton aspect-[8/5] w-full rounded-2xl sm:aspect-[16/7]" />
  </section>
}
