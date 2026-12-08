import React from 'react'
import Navbar from '../component/Navbar'
import Hero from '../component/Hero'
import Benefits from '../component/Benefits'
import Features from '../component/Features'
import HowItWorks from '../component/HowItWorks'
import WhyChoose from '../component/WhyChoose'
import Faq from '../component/Faq'
import Footer from '../component/Footer'

const Home = () => {
  return (
    <>
   <Navbar/>
   <Hero/>
   <Benefits/>
   <Features/>
   <HowItWorks/>
   <WhyChoose/>
   <Faq/>
   <Footer/>
   </>
  )
}

export default Home
