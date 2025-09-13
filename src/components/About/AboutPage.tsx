import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle, Title } from '../ui/text'
import Global from '../icon/Global';
import Wifi from '../icon/Wifi';
import Location from '../icon/Location';
import Support from '../icon/Support';

const AboutPage = () => {
  const aboutData = [
    {
      name: "Global Coverage",
      description: "Access in over 100 countries worldwide",
      icon: Global,
    },
    {
      name: "Instant Activation",
      description: "Connect within minutes,not days",
      icon: Wifi,
    },
    {
      name: "Local Rates",
      description: "No more expensive  roaming fees",
      icon: Location,
    },
    {
      name: "Eco-Friendly",
      description: "100% digital, zero plastic waste",
      icon: Support,
    },
  ];

  return (
    <Container className="py-14 md:py-22 px-4 lg:px-6">
      <div className="max-w-4xl mx-auto">
        <Title className="text-xl md:text-3xl font-semibold text-center">
          About Envilon eSIM
        </Title>

        <div className="flex flex-col lg:flex-row gap-5 mt-8 md:mt-11">
          <div className="flex-1 space-y-3.5 lg:max-w-lg">
            <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-base md:text-lg">
              Envilon is a next-generation eSIM platform offering instant mobile data in over 100 countries. With a few taps, users can skip physical SIM cards, avoid roaming fees, and stay connected globally all from their device.We aim to remove the friction from global connectivity, replacing outdated systems with smart, sustainable, and secure digital access.
            </SubText>

            <SubTitle className="text-black dark:text-white text-lg md:text-xl">
              The eSIM Solution
            </SubTitle>

            <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-base md:text-lg">
              Envilon’s eSIM lets users activate a data plan without swapping 	SIM cards, visiting kiosks, or signing contracts.Whether you’re traveling, working remotely, or exploring the world, 	Envilon offers a reliable, local-data experience instantly.
            </SubText>
          </div>

          <div className="grid grid-cols-2 gap-6 flex-1">
            {aboutData.map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-3 bg-[#F5EBE5] dark:bg-[#568B8F4D] p-5">
                <item.icon className="w-10 h-10 text-[#144E5A] dark:text-[#7EC7CE]" />

                <Title className="text-base md:text-xl">
                  {item.name}
                </Title>

                <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base text-center">
                  {item.description}
                </SubText>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  )
}

export default AboutPage