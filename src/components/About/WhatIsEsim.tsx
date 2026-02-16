import React from 'react'
import Container from '../../layouts/Container'
import { SubTitle, Title } from '../ui/text'
import Phone from '../icon/Phone'
import { Plan } from '../../assets'
import CheckCircle from '../icon/CheckCircles'

const WhatIsEsim = () => {
  return (
    <div className="py-14 md:py-22 bg-gradient-to-b from-[#E9E3D5] to-[#ffffff] dark:from-[#2D3748] dark:to-[#141B24]">
      <Container className="px-4 lg:px-6 py-0">
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <Title className="text-2xl md:text-4xl font-semibold">
            What is an eSIM
          </Title>

          <SubTitle className="text-[#033043B2] dark:text-[#E8E2D9] text-base lg:text-lg max-w-[1000px]">
            An eSIM (embedded SIM) is a digital version of a physical SIM card built directly into your smartphone or device.
            Instead of swapping out SIM card when you travel, an eSIM lets you 	download and activate mobile data plans remotely with no physical 	handling, shipping, or store visits required.
          </SubTitle>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12 items-start">
          <div className="relative xl:w-[70%]">
            <div className="rounded-2xl border bg-white shadow-soft p-6">
              <div className="mx-auto grid place-items-center">
                <Phone className="h-10 w-10 text-[#144E5A]" />
              </div>

              <div className="mt-6">
                <div className="bg-[#033043] rounded-2xl lg:h-[300px]">
                  <img
                  src={Plan}
                  alt="Plan"
                  className="w-full h-full object-cover"
                />
                </div>

                <div className="mt-3">
                  <p className="px-3 py-1 text-lg font-semibold text-[#033043] text-center">
                    The future of mobile connectivity
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <SubTitle className="text-xl lg:text-2xl font-semibold">
              With Envilon, the eSIM experience is:
            </SubTitle>

            <ul className="space-y-4 mt-4 lg:mt-6">
              <Feature
                title="Instant"
                desc="Activate your plan in minutes using a QR code or app"
              />
              <Feature
                title="Flexible"
                desc="Switch between multiple profiles or networks with ease"
              />
              <Feature
                title="Eco‑Friendly"
                desc="100% digital no plastic, no waste"
              />
              <Feature
                title="Global"
                desc="Works in 100+ countries with secure, high-speed local networks"
              />
            </ul>

            <div className="border-l-4 border-l-[#E27E36] mt-6">
              <p className="text-base lg:text-lg text-[#033043] dark:text-white pl-2">
                eSIM is the future of mobile connectivity and Envilon makes it 	simple, secure, and travel-ready.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default WhatIsEsim

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <li className="flex items-center gap-3">
      <span className="mt-0.5 text-primary">
        <CheckCircle className="h-5 w-5 text-[#23B26F]" />
      </span>
      <div>
        <p className="font-semibold text-[#033043] dark:text-white text-lg lg:text-xl">{title}</p>
        <p className="text-[#033043CC] dark:text-[#E8E2D9] text-base lg:text-lg leading-relaxed">{desc}</p>
      </div>
    </li>
  );
}
