import React from 'react'
import Hero from '../../components/Home/Hero'
import KeyBenefits from '../../components/Home/KeyBenefits'
import TravelingNext from '../../components/Home/TravelingNext'
import HowItWork from '../../components/Home/HowItWork'
import WhatIsAnEsim from '../../components/Home/WhatIsAnEsim'
import Device from '../../components/Home/Device'
import Review from '../../components/Home/Review'
import Contact from '../../components/Home/Contact'
import Download from '../../components/Home/Download'

const Home = () => {
  return (
    <div className="w-full overflow-hidden">
      <Hero />
      <KeyBenefits />
      <TravelingNext />
      <HowItWork />
      <WhatIsAnEsim />
      <Device />
      <Review />
      <Contact />
      <Download />
    </div>
  )
}

export default Home
