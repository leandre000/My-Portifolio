export function StructuredData({ entries }: { entries: object[] }) {
  const graph = { "@context": "https://schema.org", "@graph": entries }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
}
