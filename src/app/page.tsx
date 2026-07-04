import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import Storefront from '@/components/Storefront'
import HowItWorks from '@/components/HowItWorks'
import About from '@/components/About'
import Wallet from '@/components/Wallet'
import Download from '@/components/Download'
import Roadmap from '@/components/Roadmap'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Stats />
      <Storefront />
      <HowItWorks />
      <About />
      <Wallet />
      <Download />
      <Roadmap />
      <Footer />
    </main>
  )
}