import React from 'react'
import HeroBg from '../../assets/HeroBg.jpg'
import Container from '../../layouts/Container'
import Location from '../icon/Location';
import Wifi from '../icon/Wifi';
import Support from '../icon/Support';
import { useNavigate } from 'react-router-dom';
import SearchInput from './SearchInput';
import { DESTINATIONS } from "../../hooks/destination";
import { SubText, SubTitle } from '../ui/text';


// Sample data for dynamic items
const heroData = [
  {
    icon: Location,
    title: "100+",
    text: "Countries"
  },
  {
    icon: Wifi,
    title: "5G",
    text: "Speed"
  },
  {
    icon: Support,
    title: "24/7",
    text: "Support"
  },
];

const Hero = () => {
  const navigate = useNavigate();

  const destinationData = DESTINATIONS.slice(0, 4);

  return (
    <div className="relative overflow-hidden h-[1060px] lg:h-[750px] w-full mb-10">
      <div className="relative z-10 h-full">
        <div className="absolute inset-0 bg-black/50 text-white"></div>
        <div className="absolute inset-0">
          <img src={HeroBg} alt="HeroBg" className="w-full h-full object-cover" />
        </div>

        <Container className="h-full relative z-10 py-24 lg:py-0">
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-5 h-full lg:items-center">
            <div className="flex flex-col gap-2">
              <SubText className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Stay Connected
                <span className="block text-gray-500">Wherever Life</span>
                <span className="block text-gray-500">Takes You.</span>
              </SubText>

              <SubText className="text-lg md:text-xl text-left text-white max-w-[500px] my-2">
                Skip roaming fees and activate mobile data in minutes with Envilon's global eSIM. Fast, flexible, and 100% digital.
              </SubText>

              <SearchInput
                variant="default"
                placeholder="Where are you going ..."
              />

              <div className="flex items-center gap-6 md:gap-10 pt-6">
                {heroData.map((item, index) => (
                  <div key={index} className="flex flex-col items-center text-center gap-1.5 w-28">
                    <div className="bg-[#2D4653] p-2 rounded-full">
                      <item.icon className="w-8 h-8 text-[#7EC7CE]" />
                    </div>

                    <SubTitle className="font-bold text-xl text-white">
                      {item.title}
                    </SubTitle>

                    <SubText className="text-[#E8E2D9] text-lg">
                      {item.text}
                    </SubText>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full flex items-center justify-center">
              <div className="bg-white/60 w-full md:w-[500px] p-6 rounded-[20px] flex flex-col items-center justify-center gap-5">
                <h3 className="text-[#033043B2] font-semibold text-xl">
                  Popular destinations
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  {destinationData.map((dest) => (
                    <div key={dest.slug}
                      onClick={() =>
                        navigate(`/destination/${dest.slug}`, {
                          state: { dest },
                        })
                      }
                      className="flex flex-col items-center gap-1 border border-[#11232C] rounded-[20px] py-2 px-5 md:px-8 cursor-pointer">
                      <img src={dest.flag} alt={dest.country} className="w-[50px] h-[35px]" />

                      <p className="text-sm text-[#033043]">
                        {dest.country}
                      </p>

                      <h3 className="font-semibold text-[16px] text-[#11232C]">
                        from {dest.price}
                      </h3>
                    </div>
                  ))
                  }
                </div>

                <button onClick={() => navigate("/destination")}
                  className="bg-[#E27E36] text-white text-sm uppercase tracking-wider py-3 px-7 rounded-sm transition-all duration-300 transform hover:scale-105 hover:bg-[#c45e15]">
                  Browse All Destinations
                </button>
              </div>
            </div>
          </div>
        </Container>
      </div >
    </div >
  )
}

export default Hero
