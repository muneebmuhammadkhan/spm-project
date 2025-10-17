import React from 'react'
import Navbar from '../Components/Navbar.jsx'
import Hero from '../Components/Hero.jsx'
import OurFeatures from '../Components/OurFeatures.jsx'
import HowItWorks from '../Components/HowItWorks.jsx'
import Download from '../Components/Download.jsx'
import Footer from '../Components/Footer.jsx'

const Home = () => {
  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <OurFeatures />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Download Section */}
      <Download />

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Home
