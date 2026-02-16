import React from 'react'
import Container from '../../layouts/Container'
import Global from '../icon/Global'
import { SubText, SubTitle, Title } from '../ui/text'
import { Partnership } from '../../assets';
import Support from '../icon/Support'
import Setup from '../icon/Setup'
import SuccessCheck from '../icon/SuccessCheck';

const Hero = () => {
  const impactData = [
    {
      icon: Global,
      name: "Global Coverage",
      description: "Connect users across 200+ destinations with one platform.",
    },
    {
      icon: Setup,
      name: "Instant Activation",
      description: "Enable real-time provisioning and seamless onboarding.",
    },
    {
      icon: Global,
      name: "Cost-Efficient Solutions",
      description: "Reduce infrastructure costs while increasing customer reach.",
    },
    {
      icon: Support,
      name: "White-Label Opportunities",
      description: "Offer eSIM services under your own brand with our backend support.",
    },
  ];

  return (
    <Container className="pt-26 lg:pt-32 lg:pb-14 px-4 lg:px-6">
      <div className="flex flex-col lg:flex-row gap-8 max-w-5xl mx-auto">
        <div className="w-full lg:w-2/4 flex flex-col items-start gap-3">
          <div className="bg-[#9CC5CA4D] py-1.5 px-3 rounded-full flex flex-row items-center gap-3">
            <Global className="w-5 h-5 text-[#033043] dark:text-[#7EC7CE]" />

            <p className="text-sm text-[#033043] dark:text-white">Available in 100+ Countries</p>
          </div>

          <div className="flex flex-col gap-4 mt-4">
            <SubTitle className="font-bold text-2xl md:text-3xl text-[#033043] dark:text-white">
              Partner with Envilon eSIM and Power Global Connectivity
            </SubTitle>

            <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-base lg:text-lg">
              Fast, reliable, and borderless mobile data at your fingertips, stay connected across the globe without swapping SIM cards or worrying about roaming fees. Activate your plan in minutes and enjoy seamless, secure connectivity wherever you go. Now partnering with Hajj and Christian Pilgrim Boards to provide dedicated eSIM services for pilgrimage travel.
            </SubText>

            <button
              onClick={() => {
                const contactSection = document.getElementById("contact");
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="bg-[#EB9653] text-sm rounded-sm text-white hover:bg-transparent hover:border hover:border-[#E27E36] hover:text-[#EB9653] hoverEffect py-2 w-[35%]">
              Become a Partner
            </button>
          </div>
        </div>

        <div className="relative w-full lg:w-2/4">
          <div className="">
            <img
              src={Partnership}
              alt="Partnership"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute -bottom-8 -left-1 right-3 lg:bottom-5 lg:-left-1 max-w-[250px]">
            <div className="bg-white dark:bg-[#2D3748] rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <SuccessCheck className="w-6 h-6 text-green-500 flex-shrink-0" />

                <div>
                  <p className="font-semibold text-[#033043] dark:text-white">
                    Connected Instantly
                  </p>

                  <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">5G network</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-22 md:pt-24 mt-5">
        <div className="flex flex-col items-center text-center gap-2 mb-10">
          <Title className="text-xl md:text-2xl font-semibold">
            Why Choose Envilon eSIM?
          </Title>

          <SubTitle className="text-base lg:text-lg font-normal">
            Empower your business with flexible, scalable, and innovative eSIM technology.
          </SubTitle>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-3">
          {impactData.map((item, index) => (
            <div key={index} className="flex flex-col items-start gap-3 border border-gray-300 dark:border-[#BFD2D9] rounded-xl p-3">
              <div className="bg-[#16546933] dark:bg-[#16546933] p-2 rounded-full">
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

export default Hero
