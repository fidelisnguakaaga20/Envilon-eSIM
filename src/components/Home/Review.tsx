import React from 'react'
import Container from '../../layouts/Container'
import { Title } from '../ui/text'

const Review = () => {
  const review = [

  ];
  
  return (
    <Container className="py-14 md:pb-22 px-4">
      <div className="flex flex-col items-center text-center gap-4 mb-10">
        <Title className="text-2xl md:text-4xl font-semibold">
        Real Travelers.
        <span className="text-[#7EC7CE]">  Real Connectivity.</span>
      </Title>
      </div>
    </Container>
  )
}

export default Review
