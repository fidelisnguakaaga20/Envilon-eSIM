import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle, Title } from '../ui/text'
import { useNavigate } from 'react-router-dom'
import { DESTINATIONS } from '../../hooks/destination'

const TravelingNext = () => {
  const navigate = useNavigate();

  const destinationData = DESTINATIONS.slice(0, 4);

  return (
    <Container className="py-14 md:py-22 px-4">
      <div className="flex flex-col items-center gap-2 text-center">
        <Title className="text-2xl md:text-4xl font-semibold text-[#033043] dark:text-white">
          Where Are You Traveling Next
        </Title>

        <SubTitle className="text-base lg:text-lg text-[#033043B2] dark:text-[#E8E2D9]">
          Get the perfect plan for your next destination
        </SubTitle>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 my-10 max-w-4xl mx-auto">
        {destinationData.map((dest) => (
          <div key={dest.slug}
            onClick={() =>
              navigate(`/destination/${dest.slug}`, {
                state: { dest },
              })
            }
            className="relative overflow-hidden flex items-center justify-center cursor-pointer group">
            <div className="relative w-[160px] lg:w-[200px] h-[160px] lg:h-[200px]">
              {/* Background Image */}
              <img
                src={dest.image}
                alt={dest.country}
                className="w-full h-full object-cover rounded-[30px] group-hover:scale-110 duration-300"
              />

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white rounded-[30px] group-hover:scale-110 duration-300">
                <SubText className="text-base text-white">{dest.country}</SubText>

                <SubTitle className="font-semibold text-lg">from $ {dest.price}</SubTitle>
              </div>
            </div>
          </div>
        ))}
      </div>


      <div className="flex flex-col items-center gap-4 text-center">
        <SubTitle className="text-xl md:text-2xl font-medium text-[#033043] dark:text-white">
          Choose a Plan That Matches Your Journey
        </SubTitle>

        <SubText className="text-base md:text-lg text-center text-[#033043B2] dark:text-[#E8E2D9] max-w-[600px]">
          Whether you're visiting a single country or multiple regions, Envilon offers flexible data plans to keep you connected.
        </SubText>

        <button onClick={() => navigate("/destination")}
          className="bg-[#E27E36] text-white text-sm uppercase tracking-wider py-4 px-7 rounded-sm transition-all duration-300 transform hover:scale-105 hover:bg-[#c45e15]">
          Browse All Destinations
        </button>
      </div>
    </Container>
  )
}

export default TravelingNext
