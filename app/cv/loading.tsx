export default function Loading() {
  return <div role="status" className="mx-auto max-w-xl px-5 py-24">
    <span className="sr-only">Loading request form</span>
    <div className="skeleton h-12 w-48 rounded-lg" />
    {[1,2,3,4].map(i => <div key={i} className="skeleton mt-8 h-16 rounded-xl" />)}
  </div>
}
