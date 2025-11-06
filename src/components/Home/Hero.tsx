import React, { useState } from 'react'
import HeroBg from '../../assets/HeroBg.jpg'
import { destinationData } from '../../data'
import { IoClose, IoSearch } from "react-icons/io5";
import Container from '../../layouts/Container'
import Location from '../icon/Location';
import Wifi from '../icon/Wifi';
import Support from '../icon/Support';
import { Link } from 'react-router-dom';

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
  // const [showSearchModal, setShowSearchModal] = useState(false)
  const [searchText, setSearchText] = useState('');
  
  return (
    <div className="relative overflow-hidden">
      <div className="min-w-0 relative h-[1000px] lg:h-[750px] w-full">
        <img src={HeroBg} alt="HeroBg" className="w-full h-full object-cover" />
      </div>

      <div className="absolute inset-0 px-5 lg:px-14 bg-black/40 text-white">
        <Container className="flex flex-col lg:flex-row items-center justify-center gap-10 py-8 lg:py-[10%]">
          <div className="">
            <div className="flex flex-col gap-2">
              <p className="text-[45px] md:text-[56px] font-bold text-white leading-tight">
                Stay Connected
                <span className="block text-gray-500">Wherever Life</span>
                <span className="block text-gray-500">Takes You.</span>
              </p>

              <p className="text-[16px] md:text-[20px] text-left text-white max-w-[500px]">
                Skip roaming fees and activate mobile data in minutes with Envilon's global eSIM. Fast, flexible, and 100% digital.
              </p>

              <div className="mt-2.5 max-w-lg w-full relative">
                <input
                  type="text"
                  name="search"
                  onChange={(e) => setSearchText(e.target.value)}
                  value={searchText}
                  placeholder="Where are you going ..."
                  className="bg-white/70 w-full py-3 px-12 rounded-sm text-lg placeholder:text-base placeholder:text-[#71717A] placeholder:tracking-wide sm:text-sm"
                />

                {searchText ? (
                  <IoClose onClick={() => setSearchText("")}
                    className="absolute top-2.5 left-3 w-6 h-6 text-[#71717A] cursor-pointer duration-200" />
                ) : (
                  <IoSearch className="absolute top-2.5 left-3 w-6 h-6 text-[#71717A] cursor-pointer duration-200" />
                )}
              </div>

              <div className="flex items-center gap-6 md:gap-10 pt-6">
                {heroData.map((item, index) => (
                  <div key={index} className="flex flex-col items-center text-center gap-1.5 w-28">
                    <div className="bg-white/40 dark:bg-[#2D4653] p-2 rounded-full">
                      <item.icon className="w-8 h-8 text-white dark:text-[#7EC7CE]" />
                    </div>

                    <h2>
                      {item.title}
                    </h2>

                    <p>
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 w-full l flex items-center justify-center">
            <div className="bg-white/60 w-full md:w-[500px] p-6 rounded-[20px] flex flex-col items-center justify-center gap-3">
              <h3 className="text-[#033043B2] font-semibold text-xl">
                Popular destinations
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {
                  destinationData.map((item) => (
                    <div key={item.id} className="flex flex-col items-center gap-3 border border-[#11232C] rounded-[20px] py-2 px-5 md:px-8">
                      <img src={item.Icon} alt={item.name} className="w-[50px] h-[30px]" />

                      <p className="text-sm text-[#033043]">
                        {item.name}
                      </p>

                      <h3 className="font-semibold text-[16px] text-[#11232C]">
                        from {item.price}
                      </h3>
                    </div>
                  ))
                }
              </div>

              <Link to="/" className="bg-[#EB9653] text-sm py-3 px-7 rounded-sm">
                Browse All Destinations
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}

export default Hero
