import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle } from '../ui/text'
import Global from '../icon/Global';
import Support from '../icon/Support';
import Setup from '../icon/Setup';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';

const connectData = [
  {
    icon: Setup,
    title: 'Instant Activation',
    text: 'Get connected in minutes with QR code setup',
  },
  {
    icon: Global,
    title: 'Global Coverage',
    text: 'Stay connected in 190+ destinations worldwide',
  },
  {
    icon: Support,
    title: 'Secure & Reliable',
    text: 'Trusted by travelers with 99.9% uptime',
  },
];

const Connect = () => {
  const navigate = useNavigate();

  return (
    <Container className="pt-14 md:pt-22 pb-10 px-4 lg:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center gap-3">
          <SubTitle className="text-xl md:text-3xl font-bold text-[#033043] dark:text-white">
            Ready to connect worldwide?
          </SubTitle>

          <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-base lg:text-lg max-w-[700px]">
            Join thousands of travelers who trust our eSIM plans for seamless connectivity across 190+ countries.
          </SubText>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-3">
            {connectData.map(({ icon: Icon, title, text }, idx) => (
              <div key={idx}
                className={`border border-[#E4E4E7] dark:border-[#BFD2D9] py-4 px-2.5 flex flex-col items-center gap-2 text-center 
                  ${idx === connectData.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}>
                {/* Icon */}
                <div className="bg-[#16546933] dark:bg-[#16546933] p-2 rounded-full">
                  <Icon className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE]" />
                </div>

                <div className="flex flex-col gap-2">
                  <SubTitle className="text-base md:text-lg text-[#033043] dark:text-white">
                    {title}
                  </SubTitle>
                  <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                    {text}
                  </SubText>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <Button onClick={() => navigate("/destination")}
            className="bg-[#EB9653] text-sm rounded-sm text-white hover:bg-transparent hover:border hover:border-[#E27E36] hover:text-[#EB9653] px-4 md:px-8">
              View all Plan
            </Button>
          </div>
        </div>
      </div>
    </Container>
  )
}

export default Connect
