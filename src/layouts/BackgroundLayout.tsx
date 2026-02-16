import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const BackgroundLayout = ({children}: any) => {
  
  return (
    <div className="bg-white dark:bg-[#2D3748] text-[#033043] dark:text-white">
      <Navbar />
        {children}
      <Footer />
    </div>
  );
};

export default BackgroundLayout
