import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle, Title } from '../ui/text'
import Profile from '../icon/Profile';
import Support from '../icon/Support';
import Global from '../icon/Global';

const Mission = () => {
  const missionData = [
    {
      name: "Accessibility",
      description: "Connection without barriers",
      icon: Profile,
    },
    {
      name: "Innovation",
      description: "Always improving for what’s next",
      icon: Global,
    },
    {
      name: "Trust",
      description: "No hidden fees, just transparency",
      icon: Global,
    },
    {
      name: "Sustainability",
      description: "100% digital, no waste",
      icon: Support,
    },
    {
      name: "Experience First",
      description: "Designed with real user in mind",
      icon: Global,
    },
  ];
  return (
    <div className="py-14 md:py-22 bg-white dark:bg-[#141B24]">
      <Container className="px-4 lg:px-6 py-0 grid gap-10 md:grid-cols-2 md:gap-12 items-start">
        <div className="space-y-5 lg:max-w-lg">
          <div className="space-y-4">
            <div>
              <SubTitle className="text-black dark:text-white text-lg md:text-2xl pb-3">
                Why We Built Envilon
              </SubTitle>

              <div className="border-b-4 border-b-[#E27E36] w-16" />
            </div>

            <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-base md:text-lg">
              As developers and travelers, we were frustrated with roaming fes 	and clunky SIM solutions. So we created a platform that delivers 	instant, digital-first connectivity built to match the way live, work , 	and travel today
            </SubText>
          </div>

          <div className="space-y-4">
            <div>
              <SubTitle className="text-black dark:text-white text-lg md:text-2xl pb-3">
                Our Mission
              </SubTitle>

              <div className="border-b-4 border-b-[#E27E36] w-16" />
            </div>

            <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-base md:text-lg">
              Our mission is to make global connectivity seamless, sustainable, and accessible for everyone. We believe staying connected shouldn’t depend on geography, contracts, or plastic Sim cards.
            </SubText>
          </div>
        </div>

        <div>
          <div>
            <SubTitle className="text-black dark:text-white text-lg md:text-2xl pb-3">
              What We Stand For
            </SubTitle>

            <div className="border-b-4 border-b-[#E27E36] w-16" />
          </div>

          <div className="space-y-3 mt-8 lg:max-w-sm">
            {missionData.map((item, index) => (
              <div key={index} className="flex flex-row items-center gap-3 bg-[#F5EBE5] dark:bg-[#568B8F4D] p-3">
                <div className="bg-[#16546933] dark:bg-[#16546933] p-2 rounded-full">
                  <item.icon className="w-8 h-8 text-[#144E5A] dark:text-[#7EC7CE]" />
                </div>

                <div>
                  <Title className="text-base md:text-xl font-semibold">
                    {item.name}
                  </Title>

                  <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base text-center">
                    {item.description}
                  </SubText>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Mission