import Link from "next/link"

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-[1080px] flex-col justify-center px-5 py-20 sm:px-8">
      <p className="font-mono text-[11px] tracking-[0.14em] text-mute">404</p>
      <h1 className="mt-3 max-w-xl text-4xl font-medium tracking-tight">This page is not on the site.</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-mute">
        The link may be out of date, or the page was never published.
      </p>
      <Link href="/" className="mt-8 inline-flex h-11 w-fit items-center bg-brand px-4 text-sm text-canvas">
        Back home
      </Link>
    </section>
  )
}
