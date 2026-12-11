import { Hero } from './components/Hero'
import { VisitSummary } from './components/VisitSummary'

// The homepage: a welcoming hero photo, then the key visiting details.
export function Home() {
  return (
    <>
      <Hero />
      <VisitSummary />
    </>
  )
}
