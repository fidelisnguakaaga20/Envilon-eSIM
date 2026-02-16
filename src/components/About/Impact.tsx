import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle, Title } from '../ui/text'

const Impact = () => {
  const impactData = [
    {
      name: "100+",
      description: "Countries Coverage",
    },
    {
      name: "100,000+",
      description: "Devices Connected",
    },
    {
      name: "2 min",
      description: "Avg. Activation Time",
    },
    {
      name: "100%",
      description: "Digital, Zero Plastic",
    },
    {
      name: "24/7",
      description: "Customer Support Worldwide",
    },
  ];
  
  return (
    <div className="py-14 md:py-22 bg-white dark:bg-[#141B24]">
      <Container className="px-4 lg:px-6 py-0">
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <div className="bg-[#F5EBE5] py-1.5 px-3 rounded-full flex flex-row items-center gap-3">
            <p className="text-base text-[#EB9653]">Our Impact</p>
          </div>

          <Title className="text-2xl md:text-3xl font-semibold">
            Making a Global Difference
          </Title>

          <SubTitle className="text-base lg:text-lg font-normal max-w-[500px] p-2 border border-[#E4E4E7] dark:border-[#BFD2D9]">
            Real numbers that show the impact we're making in global connectivity
          </SubTitle>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-4 gap-x-3">
          {impactData.map((item, index) => (
            <div key={index} 
            className={`flex flex-col items-center gap-3 py-5 px-1.5 border border-[#E4E4E7] dark:border-[#BFD2D9] ${index === impactData.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}>
              <Title className="text-2xl font-black">
                {item.name}
              </Title>

              <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm lg:text-base text-center">
                {item.description}
              </SubText>
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}

export default Impact
