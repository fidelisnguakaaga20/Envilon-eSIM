import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle, Title } from '../ui/text'
import Global from '../icon/Global'
import Setup from '../icon/Setup'
import Support from '../icon/Support'
import Digital from '../icon/Digital'
import Support24 from '../icon/Support24'
import { Plane } from 'lucide-react'

const KeyBenefits = () => {
  const keyData = [
    {
      name: "Global Coverage",
      description: "Use your eSIM in 100+ countries",
      icon: Global,
    },
    {
      name: "Instant Setup",
      description: "Activate in minutes, no shipping needed",
      icon: Setup,
    },
    {
      name: "No Roaming Fees",
      description: "Pay only for the data you need",
      icon: Plane,
    },
    {
      name: "Secure & Private",
      description: "Local networks with encrypted connections",
      icon: Support,
    },
    {
      name: "100% Digital",
      description: "Eco-friendly, no plastic waste",
      icon: Digital,
    },
    {
      name: "24/7 Support",
      description: "We're here, wherever you are",
      icon: Support24,
    },
  ];
  
  return (
    <Container className="pt-22 pb-14 md:py-22 px-4">
        <div className="flex flex-col items-center gap-2">
          <Title className="text-3xl font-semibold text-[#033043] dark:text-white">
            Key Benefits
          </Title>

          <SubTitle className="text-base lg:text-lg text-center text-[#033043B2] dark:text-[#E8E2D9]">
            Quickly showcase Envilon's most important advantages that build trust and interest at a glance
          </SubTitle>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-5 md:gap-8 mt-14">
          {keyData.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-3">
              <div className="bg-[#9CC5CA33] dark:bg-[#2D465380] p-3 rounded-full">
                <item.icon className="w-8 h-8 text-[#144E5A] dark:text-[#7EC7CE]" />
              </div>

              <Title className="font-semibold text-lg md:text-xl text-[#033043] dark:text-white">
                {item.name}
              </Title>

              <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base text-center">
                {item.description}
              </SubText>
            </div>
          ))}
        </div>
    </Container>
  )
}

export default KeyBenefits
