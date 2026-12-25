import { portraitSources, sizes } from "@/data/portrait"
import { DeferredCapabilities, DeferredContact, DeferredQueries } from "@/components/home-island"
import { ContactFallback } from "@/components/home-fallback"
import sections from "@/generated/home.json"
import { FeaturedImages } from "@/components/featured-images"
import { Suspense } from "react"
import { Hero } from "@/components/hero"
import { StatusStrip } from "@/components/status-strip"
import { designProjects, projects } from "@/data/projects"
import { experienceYears } from "@/data/experience"
import { skillGroups } from "@/data/skills"
import { faqJsonLd } from "@/data/faq"
import { showcaseDesignTargets } from "@/data/design"
import { references } from "@/data/references"
import { personJsonLd, site } from "@/data/site"
import { StructuredData } from "@/components/structured-data"
import type { Metadata } from "next"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const stats = [
  { label: "Case studies", value: projects.length },
  { label: "Live products", value: projects.filter(item => item.status === "Live" && item.liveUrl).length },
  { label: "Years covered", value: experienceYears, suffix: "+" },
  { label: "Listed skills", value: new Set(skillGroups.flatMap(group => group.items)).size },
]

export default function HomePage() {
  const callUrl = process.env.NEXT_PUBLIC_CAL_URL || undefined
  return <>
    <link rel="preload" as="image" type="image/avif" imageSrcSet={portraitSources} imageSizes={sizes} fetchPriority="high" />
    <StructuredData entries={[personJsonLd, { "@type": "WebSite", name: site.name, url: site.url }, faqJsonLd]} />
    <Hero />
    <Suspense fallback={null}><StatusStrip stats={stats} /></Suspense>
    <Suspense fallback={null}><div><div dangerouslySetInnerHTML={{ __html: sections.work }} /><FeaturedImages /></div></Suspense>
    <Suspense fallback={null}><DeferredCapabilities fallback={<div dangerouslySetInnerHTML={{ __html: sections.capabilities }} />} /></Suspense>
    <div dangerouslySetInnerHTML={{ __html: sections.background }} />
    <Suspense fallback={null}><DeferredQueries callUrl={callUrl} fallback={<div dangerouslySetInnerHTML={{ __html: sections.queries }} />} /></Suspense>
    <div dangerouslySetInnerHTML={{ __html: sections.credentials }} />
    <DeferredContact designTargets={[...showcaseDesignTargets, ...designProjects()]}
      referenceTargets={references.map(({ slug, name }) => ({ slug, title: name }))} fallback={<ContactFallback />} />
  </>
}
