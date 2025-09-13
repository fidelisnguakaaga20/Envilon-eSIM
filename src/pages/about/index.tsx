import React from 'react'
import Hero from '../../layouts/Hero'
import HeroBg from '../../assets/HeroBg.jpg'
import AboutPage from '../../components/About/AboutPage'
import WhatIsEsim from '../../components/About/WhatIsEsim'
import Mission from '../../components/About/Mission'
import Impact from '../../components/About/Impact'
import Contact from '../../components/Home/Contact'

const About = () => {
  return (
    <div>
     <Hero
        backgroundImage={HeroBg}
        title="Global Connectivity, Zero Hassle"
        subtitle="Stay online wherever you go with Envilon the digital eSIM solution built for modern travelers, remote workers, and global lifestyles."
      />

      <AboutPage />
      <WhatIsEsim />
      <Mission />
      <Impact />
      <Contact />
    </div>
  )
}

export default About