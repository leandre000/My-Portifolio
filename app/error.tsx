"use client"

import Link from "next/link"

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-[1080px] flex-col justify-center px-5 sm:px-8">
      <p className="font-mono text-[11px] tracking-[0.14em] text-mute">Error</p>
      <h1 className="mt-3 text-4xl font-medium tracking-tight">This page failed to load.</h1>
      <p className="mt-4 max-w-md text-sm text-mute">Reload it, or go back to the home page.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={() => reset()} className="inline-flex h-11 items-center bg-brand px-4 text-sm text-canvas">
          Try again
        </button>
        <Link href="/" className="inline-flex h-11 items-center border border-line px-4 text-sm">
          Back home
        </Link>
      </div>
    </section>
  )
}
