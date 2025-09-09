import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle, Title } from '../ui/text'
import { Link } from 'react-router-dom'
import { destinationData } from '../../datas'

const TravelingNext = () => {
  return (
    <Container className="py-14 md:py-22 px-4">
      <div className="flex flex-col items-center gap-2 text-center">
        <Title className="text-2xl md:text-4xl font-semibold">
          Where Are You Traveling Next
        </Title>

        <SubTitle className="text-base lg:text-lg">
          Get the perfect plan for your next destination
        </SubTitle>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 my-10 max-w-4xl mx-auto">
        {destinationData.map((item) => (
          <div key={item.id} className="relative overflow-hidden flex items-center justify-center group">
            <div className="relative w-[200px] h-[200px]">
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover rounded-[30px] group-hover:scale-110 duration-300"
              />

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center gap-1 text-white rounded-[30px] group-hover:scale-110 duration-300">
                <p className="text-sm">{item.name}</p>
                <h3 className="font-semibold text-base">from {item.price}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>


      <div className="flex flex-col items-center gap-2 text-center">
        <SubTitle className="text-xl font-medium ">
          Choose a Plan That Matches Your Journey
        </SubTitle>

        <SubText className="text-base text-center text-[#033043B2] dark:text-[#E8E2D9] max-w-[600px]">
          Whether you're visiting a single country or multiple regions, Envilon offers flexible data plans to keep you connected.
        </SubText>

        <Link to="/" className="bg-[#EB9653] text-white dark:text-[#2D3748] text-sm py-3 px-7 mt-4 rounded-sm">
          Browse All Destinations
        </Link>
      </div>
    </Container>
  )
}

export default TravelingNext
