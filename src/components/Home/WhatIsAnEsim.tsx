import React from 'react'
import { SubText, SubTitle, Title } from '../ui/text'
import Done from '../icon/Done'
import { Button } from '../ui/button'
import Container from '../../layouts/Container'

const WhatIsAnEsim = () => {
  return (
    <div className="py-14 md:py-22 bg-gradient-to-b from-[#E9E3D5] to-[#ffffff] dark:from-[#141B24] dark:to-[#2D3748]">
      <Container className="px-4">
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <Title className="text-2xl md:text-4xl font-semibold">
            What is an eSIM
            <span className="text-[#7EC7CE]">  Why Choose Envilon?</span>
          </Title>

          <SubTitle className="text-base lg:text-lg max-w-[1000px]">
            An eSIM is a built-in digital SIM that lets you activate a mobile plan without using a physical SIM card. With Envilon, you get an intuitive, fully digital platform that offers real-time access to local data plans, wherever you are.
          </SubTitle>
        </div>

        <div className="border border-[#E4E4E7] rounded-lg dark:border-[#BFD2D9] max-w-4xl mx-auto py-5 px-4 flex flex-col items-center gap-3 md:gap-5">
          <SubTitle>
            Benefits Recap
          </SubTitle>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {[
              "No roaming",
              "No SIM swaps",
              "No shipping delays",
              "Just tap, scan, and go"
            ].map((text, index) => (
              <div key={index} className="flex items-center gap-1 lg:gap-2">
                <Done className="w-6 h-6 text-[#144E5A] dark:text-[#E8E2D9]" />
                <SubText className="text-[#033043CC] dark:text-[#E8E2D9] text-sm">{text}</SubText>
              </div>
            ))}
          </div>

          <Button  className="bg-white/50 border border-[#144E5A] dark:border-[#2D3748] text-sm py-4 px-7 rounded-2xl text-black dark:text-white hover:bg-transparent hover:border hover:border-[#E27E36] hoverEffect">
            Learn more about eSIM
          </Button>
        </div>
      </Container>
    </div>
  )
}

export default WhatIsAnEsim
