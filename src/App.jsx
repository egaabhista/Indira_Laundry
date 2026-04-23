
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import FloatingWA from "./components/FloatingWA"
import Footer from "./components/Footer"
import Services from "./components/Services"
import HowItWorks from "./components/HowItWorks"
import WhyChooseUs from "./components/WhyChooseUs"
import Terms from "./components/Terms"
import Gallery from "./components/Gallery"

import Lenis from "lenis"
import { useEffect } from "react"

function App() {
  
  useEffect(() => {
  const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    smoothTouch: false,
  })

  window.lenis = lenis // WAJIB

  function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }

  requestAnimationFrame(raf)

  return () => {
    lenis.destroy()
  }
}, [])

  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <WhyChooseUs />
      <HowItWorks />
      <FloatingWA />
      <Terms />
      <Footer />
    </>
  )
}

export default App
