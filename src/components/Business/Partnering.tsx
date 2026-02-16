import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle, Title } from '../ui/text'
import Done from '../icon/Done';
import Global from '../icon/Global';
import Settings from '../icon/Settings';
import SunIcon from '../icon/SunIcon';
import ATMCard from '../icon/ATMCard';
import HandTool from '../icon/HandTool';

const Partnering = () => {
  const partneringData = [
    {
      icon: Done,
      name: "Access to global carrier networks",
      description: "Through a single integration",
    },
    {
      icon: Done,
      name: "Flexible APIs and dashboards",
      description: "For resellers and businesses",
    },
    {
      icon: Done,
      name: "Scalable plans",
      description: "For enterprises, travel companies, and IoT providers",
    },
    {
      icon: Done,
      name: "Competitive wholesale pricing",
      description: "And partner discounts",
    },
    {
      icon: Done,
      name: "24/7 dedicated",
      description: "Business support team",
    },
    {
      icon: Done,
      name: "Secure, compliant",
      description: "And future-ready infrastructure.",
    },
  ];

  const workData = [
    {
      icon: Global,
      name: "Global eSIM Platform",
      description: "Manage, distribute, and monitor eSIMs through one portal.",
    },
    {
      icon: ATMCard,
      name: "Enterprise Solutions",
      description: "Custom data plans and management tools for corporate teams and IoT devices.",
    },
    {
      icon: HandTool,
      name: "Reseller & Partnership Programs",
      description: "Sell Envilon eSIM under your brand and earn recurring revenue.",
    },
    {
      icon: SunIcon,
      name: "API Integration",
      description: "Seamlessly integrate Envilon eSIM into your platform or mobile app.",
    }
  ];

  return (
    <Container className="pt-14 md:pt-22 lg:pb-14 px-4 lg:px-6">
      <div className="flex flex-col items-center text-center gap-2 mb-10">
        <Title className="text-xl md:text-2xl font-semibold">
          Benefits of Partnering
        </Title>

        <SubTitle className="text-base lg:text-lg font-normal text-[#033043B2] dark:text-[#E8E2D9]">
          Partnering with Envilon means smarter, faster, and more profitable connectivity for your business.
        </SubTitle>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-3">
        {partneringData.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-3 text-center border border-[#EB965333] dark:border-[#B3A898] rounded-xl py-5 px-3">
            <div className="bg-[#9CC5CA4D] dark:bg-[#2D465380] p-2.5 rounded-xl">
              <item.icon className="w-8 h-8 text-[#144E5A] dark:text-[#7EC7CE]" />
            </div>

            <div className="space-y-2">
              <Title className="text-base md:text-lg font-semibold text-[#033043] dark:text-white">
                {item.name}
              </Title>

              <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                {item.description}
              </SubText>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-14 md:pt-22 max-w-[800px] mx-auto">
        <div className="flex flex-col items-center text-center gap-2 mb-10">
        <Title className="text-xl md:text-2xl font-semibold">
          How It Works
        </Title>

        <SubTitle className="text-base lg:text-lg font-normal text-[#033043B2] dark:text-[#E8E2D9]">
          Get connected in three simple steps. No physical SIM cards, no waiting.
        </SubTitle>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 gap-y-4 gap-x-3">
        {workData.map((item, index) => (
          <div key={index} className="flex flex-col items-start gap-3 border border-[#EB965333] dark:border-[#B3A898] rounded-xl py-5 px-3">
            <div className="bg-[#9CC5CA4D] dark:bg-[#2D465380] p-2.5 rounded-xl">
              <item.icon className="w-8 h-8 text-[#144E5A] dark:text-[#7EC7CE]" />
            </div>

            <div className="space-y-2">
              <Title className="text-base md:text-lg font-semibold text-[#033043] dark:text-white">
                {item.name}
              </Title>

              <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                {item.description}
              </SubText>
            </div>
          </div>
        ))}
      </div>
      </div>
    </Container>
  )
}

export default Partnering