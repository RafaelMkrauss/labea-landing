import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Researches } from './components/Researches'
import { ExtensionProject } from './components/ExtensionProject'
import { Products } from './components/Products'
import { Sponsors } from './components/Sponsors'
import { CallToAction } from './components/CallToAction'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <Researches />
        <ExtensionProject />
        <Products />
        <Sponsors />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}
