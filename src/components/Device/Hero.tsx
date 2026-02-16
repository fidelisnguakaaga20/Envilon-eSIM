import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle } from '../ui/text'
import Phone from '../icon/Phone'

const Hero = () => {
  return (
    <Container className="pt-26 lg:pt-32 pb-8 px-4 lg:px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-5">
        <div className="bg-[#F5EBE5] py-1.5 px-3 rounded-full flex flex-row items-center gap-3">
          <Phone className="w-5 h-5 text-[#EB9653]" />
            <p className="text-base text-[#EB9653]">Device Compatibility Check</p>
          </div>

        <SubTitle className="text-xl md:text-3xl font-bold text-[#033043] dark:text-white">
            Is Your Device eSIM Compatible?
          </SubTitle>

          <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-base lg:text-lg text-center max-w-[1000px]">
            Most modern smartphones and tablets support eSIM. If you're using an iPhone, Google Pixel, or recent Samsung Galaxy device, you're likely good to go. Use our checker below to confirm your device compatibility.
          </SubText>
      </div>
    </Container>
  )
}

export default Hero
