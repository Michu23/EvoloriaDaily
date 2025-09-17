import Head from 'next/head'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/sections/HeroSection'
import ProblemSection from '../components/sections/ProblemSection'
import CommunitySection from '../components/sections/CommunitySection'
import ScarcitySection from '../components/sections/ScarcitySection'
import RiskReversalSection from '../components/sections/RiskReversalSection'
import UpsellTeaserSection from '../components/sections/UpsellTeaserSection'
import FinalCTASection from '../components/sections/FinalCTASection'
import StickyCTA from '../components/ui/StickyCTA'

export default function Home() {
  return (
    <>
      <Head>
        <title>EvoloriaDaily - Daily Evolving Digital Products | Lifetime Access $49</title>
        <meta name="description" content="Get lifetime access to Canva templates, Shopify themes, AI prompts, B-rolls & digital resources. New drops every week, voted by our community. Launch pricing: $49" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="EvoloriaDaily - Daily Evolving Digital Products" />
        <meta property="og:description" content="One-stop vault for templates, prompts, B-rolls & digital resources. Lifetime access for just $49!" />
        <meta property="og:type" content="website" />
      </Head>
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <CommunitySection />
        <ScarcitySection />
        <RiskReversalSection />
        <UpsellTeaserSection />
        <FinalCTASection />
      </main>
      <Footer />
      <StickyCTA />
    </>
  )
}