import React from 'react'
import Container from '../../layouts/Container'
import { SubText, SubTitle } from '../ui/text'
import Profile from '../icon/Profile'
import { Partnership } from '../../assets';
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom';

const Contact = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-b from-[#ffffff] to-[#E9E3D5] dark:from-[#141B24] dark:to-[#2D3748]">
      <Container className="py-14 md:py-22 px-4 flex flex-col lg:flex-row items-center gap-3">
        <div className="border border-[#033043B2] rounded-lg dark:border-[#BFD2D9] max-w-4xl mx-auto py-5 px-4 flex flex-col items-center text-center gap-3 md:gap-5">
          <div className="p-3 bg-[#9CC5CA33] dark:bg-[#2D465380] rounded-full">
            <Profile className="w-6 h-6 text-[#144E5A] dark:text-white" />
          </div>

          <SubTitle className="text-2xl font-semibold ">
            Need eSIMs for Your Team or Travel Platform?
          </SubTitle>

          <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-lg max-w-2xl">
            Envilon offers scalable solutions for businesses, remote teams, travel services with flexible billing, volume pricing, and centralized management.
          </SubText>

          <button onClick={() => navigate("/contact")}
              className="text-[#2D3748] dark:text-white text-sm tracking-wider border border-[#144E5A] dark:border-[#BFD2D9] py-3 px-7 rounded-sm transition-all duration-300 transform hover:scale-105 hover:border hover:border-[#E27E36]">
            Contact us
          </button>
        </div>

        <div className="hidden md:block h-[280px] w-[600px]">
          <img
            src={Partnership}
            alt="Partnership"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </Container>
    </div>
  )
}

export default Contact