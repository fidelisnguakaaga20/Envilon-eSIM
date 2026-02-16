import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle } from '../ui/text'
import { Connections } from '../../assets'
import CheckCircle from '../icon/CheckCircles'

const Connection = () => {
  return (
    <Container className="py-14 md:pt-24 lg:pt-32 px-4 lg:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <SubTitle className="text-xl md:text-2xl font-bold text-[#033043] dark:text-white">
            Envilon makes travel connectivity seamless.
          </SubTitle>

          <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-base lg:text-lg max-w-[1000px]">
            With instant, global eSIMs delivered digitally in just a few taps, we help people stay online without roaming fees, SIM swaps, or delays. Built for travelers, remote workers, and modern explorers, Envilon simplifies how people connect worldwide.
          </SubText>
        </div>

        <div className="mt-8 space-y-2.5">
          <div className="max-w-[800px] mx-auto">
            <ul className="flex flex-wrap justify-center gap-4">
              <Feature
                desc="100% digital."
              />
              <Feature
                desc="Activation in minutes."
              />
              <Feature
                desc="Trusted in 100+ countries."
              />
            </ul>
          </div>

          <div className="flex flex-col items-center">
            <img src={Connections}
              alt="Connections"
              className="rounded-2xl w-full md:w-[1000px]"
            />
          </div>
        </div>
      </div>
    </Container>
  )
}

export default Connection;

function Feature({ desc }: { desc: string }) {
  return (
    <li className="flex items-center gap-3">
      <span className="mt-0.5 text-primary">
        <CheckCircle className="h-5 w-5 text-[#144E5A] dark:text-[#7EC7CE]" />
      </span>
      <div>
        <p className="text-[#033043CC] dark:text-[#E8E2D9] text-base lg:text-lg leading-relaxed">{desc}</p>
      </div>
    </li>
  );
}