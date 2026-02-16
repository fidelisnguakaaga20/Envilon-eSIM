import React from 'react'
import { SubText, SubTitle, Title } from '../ui/text'
import Done from '../icon/Done'
import { Partnership } from '../../assets';
import Container from '../../layouts/Container'
import { useNavigate } from 'react-router-dom'

const WhatIsAnEsim = () => {
  const navigate = useNavigate();

  return (
    <div className="py-14 md:py-22 bg-gradient-to-b from-[#E9E3D5] to-[#ffffff] dark:from-[#141B24] dark:to-[#2D3748]">
      <Container className="px-4 py-0">
        <div className="flex flex-col lg:flex-row gap-8 max-w-5xl mx-auto">
          <div className="w-full lg:w-2/4 flex flex-col items-start gap-3">
            <Title className="text-xl md:text-2xl text-[#033043] dark:text-white font-semibold">
              What is an eSIM
              <span className="text-[#7EC7CE]"> - Why Choose Envilon?</span>
            </Title>

            <SubTitle className="text-base lg:text-lg text-[#033043B2] dark:text-[#E8E2D9] max-w-[1000px]">
              An eSIM is a built-in digital SIM that lets you activate a mobile plan without using a physical SIM card. With Envilon, you get an intuitive, fully digital platform that offers real-time access to local data plans, wherever you are.
            </SubTitle>

            <button onClick={() => navigate("/about")}
              className="text-[#2D3748] dark:text-white text-sm tracking-wider border border-[#144E5A] dark:border-[#BFD2D9] py-3 px-7 rounded-sm transition-all duration-300 transform hover:scale-105 hover:border hover:border-[#E27E36]">
              Learn More
            </button>
          </div>

          <div className="w-full lg:w-2/4">
            <img
              src={Partnership}
              alt="Partnership"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="border border-[#144E5A] rounded-lg dark:border-[#BFD2D9] max-w-4xl mx-auto py-5 px-4 flex flex-col items-center gap-3 md:gap-5 mt-10">
          <SubTitle className="text-[#033043] dark:text-white text-lg">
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
        </div>
      </Container>
    </div>
  )
}

export default WhatIsAnEsim
