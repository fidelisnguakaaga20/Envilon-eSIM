import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle, Title } from '../ui/text'

const Team = () => {
  return (
    <div className="py-14 md:py-22 bg-white dark:bg-[#141B24]">
      <Container className="px-4 lg:px-6">
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <div className="bg-[#F5EBE5] py-1.5 px-3 rounded-full flex flex-row items-center gap-3">
            <p className="text-base text-[#EB9653]">Our Team</p>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 md:gap-12 items-start">
          <div className="space-y-3">
            <Title className="text-2xl md:text-3xl font-semibold">
            Meet the Team
          </Title>

          <SubText className="text-base lg:text-lg font-normal max-w-[550px]">
            We're a dynamic team of young tech professionals specializing in web app development. Every feature, interface, and line of code is crafted with precision, care, and a genuine desire to enhance your user experience. Together, we deliver world-class eSIM solutions with the heart of a startup and the skill of a global tech team.
          </SubText>
          </div>

          <div></div>
        </div>
      </Container>
    </div>
  )
}

export default Team