import React from 'react'
import Header from './components/Header'
import HeroPremium from './components/HeroPremium'
import About from './components/About'
import Services from './components/Services'
import Process from './components/Process'
import PackagesPremium from './components/PackagesPremium'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import GalleryPremium from './components/GalleryPremium'
import ContactPremium from './components/ContactPremium'
import Footer from './components/Footer'
import FloatingButton from './components/FloatingButton'
import './styles/App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <HeroPremium />
      <About />
      <Services />
      <Process />
      <PackagesPremium />
      <Testimonials />
      <FAQ />
      <GalleryPremium />
      <ContactPremium />
      <FloatingButton />
      <Footer />
    </div>
  )
}

export default App
