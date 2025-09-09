import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle } from '../ui/text'
import Phone from '../icon/Phone'
import { Link } from 'react-router-dom'

const Device = () => {
  return (
    <Container className="py-14 md:pb-22 px-4">
      <div className="border border-[#E4E4E7] rounded-lg dark:border-[#BFD2D9] max-w-4xl mx-auto py-5 px-4 flex flex-col items-center text-center gap-3 md:gap-5">
        <div className="p-3 bg-[#9CC5CA33] dark:bg-[#2D465380] rounded-full">
          <Phone className="w-6 h-6 text-[#144E5A] dark:text-[#E8E2D9]" />
        </div>

        <SubTitle className="text-2xl font-semibold ">
          Is your phone compatible
        </SubTitle>

        <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-lg max-w-2xl">
          Most modern smartphones support eSIM including iPhone, Pixel, and Galaxy models from recent years.
        </SubText>

        <Link to="/" className="bg-[#EB9653] text-sm py-3 px-7 rounded-2xl text-black dark:text-white hover:bg-transparent hover:border hover:border-[#E27E36] hoverEffect">
          Check My Device
        </Link>
      </div>
    </Container>
  )
}

export default Device