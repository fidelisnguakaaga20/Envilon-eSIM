import React from 'react'
import Container from '../../layouts/Container'
import { SubTitle, Title } from '../ui/text'
import { PartnerHero } from '../../assets'
import { Button } from '../ui/button'

const Hero = () => {
  return (
    <div className="pt-[28%] md:pt-[15%] lg:pt-[10%] pb-14 md:pb-22 bg-gradient-to-r from-[#E9E3D5] to-[#ffffff] dark:from-[#2D3748] dark:to-[#141B24]">
      <Container className="px-4 lg:px-6">
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <Title className="text-2xl md:text-4xl font-semibold text-[#033043] dark:text-white">
            Partner with Envilon eSIM Share Connectivity, Earn Instantly.
          </Title>

          <SubTitle className="text-[#033043B2] dark:text-[#E8E2D9] text-base lg:text-lg max-w-[1000px]">
            Join our affiliate program and earn commissions by promoting travel-ready digital eSIMs.
          </SubTitle>

          <Button className="bg-[#EB9653] text-sm rounded-sm text-white hover:bg-transparent hover:border hover:border-[#E27E36] hover:text-[#EB9653] hoverEffect px-8">
            Join Us
          </Button>
        </div>

        <div className="flex flex-col items-center">
          <img src={PartnerHero}  
          alt="PartnerHero"
          className="rounded-2xl w-full md:w-[1000px]"
          />
        </div>
      </Container>
    </div>
  )
}

export default Hero
