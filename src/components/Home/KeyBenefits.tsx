import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle, Title } from '../ui/text'
import Global from '../icon/Global'
import Setup from '../icon/Setup'
import Support from '../icon/Support'
import Digital from '../icon/Digital'
import Support24 from '../icon/Support24'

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
      icon: Global,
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
    <Container className="py-14 md:py-22 px-4">
        <div className="flex flex-col items-center gap-2">
          <Title className="text-2xl md:text-4xl font-semibold">
            Key Benefits
          </Title>

          <SubTitle className="text-base lg:text-lg text-center">
            JQuickly showcase Envilon's most important advantages that build trust and interest at a glance
          </SubTitle>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8 mt-10 md:mt-14">
          {keyData.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-y-5 gap-x-3">
              <div className="bg-[#9CC5CA33] dark:bg-[#2D465380] p-3 rounded-full">
                <item.icon className="w-10 h-10 text-[#144E5A] dark:text-[#7EC7CE]" />
              </div>

              <Title className="text-base md:text-xl">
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
