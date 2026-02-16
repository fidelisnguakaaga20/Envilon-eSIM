import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logo2, overlay } from '../assets';
import { SubText, SubTitle } from './ui/text';

const SuccessPage = () => {
  const navigate = useNavigate(); // ✅ useNavigate hook

  return (
    <div className="flex items-center justify-center min-h-screen dark:bg-[#141B24] px-6">
      <div className="w-full max-w-md mx-auto bg-white dark:bg-[#2D3748] border border-[#F5EBE5] dark:border-[#B3A898] py-10 px-6 rounded-md space-y-6 flex flex-col items-center">
        {/* <div className="mb-5">
          <Link to="/" className="text-xl dark:text-white font-bold flex flex-row items-center gap-2">
            <img src={logo2} alt="logo2" className="w-[50px] h-[50px]" />
            <p className="">Envilon</p>
          </Link>
        </div> */}

        <img src={overlay} alt="logo2" className="w-[100px] h-[100px]" />

        <div className="flex flex-col items-center mb-5">
          <SubTitle className="text-[#033043] dark:text-white text-2xl font-semibold mb-2">
            Congratulations
          </SubTitle>

          <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm text-center">
            You have successfully reset your password. Please login with your new password.
          </SubText>
        </div>

        {/* ✅ Correct button handler */}
        <button
          onClick={() => navigate('/login')}
          className="w-full bg-[#E27E36] hover:bg-[#775841] text-white py-2 rounded-md transition"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default SuccessPage;
