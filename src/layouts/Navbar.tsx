import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { TfiWorld } from "react-icons/tfi"
import { IoSunny, IoMoon, IoMenu, IoClose } from "react-icons/io5"
import { BsChevronDown } from "react-icons/bs"
import { useTheme } from '../hooks/use-theme'
import { logo2 } from '../assets'
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar'
import { useSelector } from 'react-redux'
import type { RootState } from '../store'
import LanguageCurrencyPicker from '../components/LanguageCurrencyPicker'
import { useT } from '../i18n/useT'


const Navbar = () => {
  const navigate = useNavigate();
  const [nav, setNav] = useState(false)
  const { theme, setTheme } = useTheme();
  const [userId, setUserId] = useState<string | null>(null);
  // Inside component
const user = useSelector((state: RootState) => state.user);

  const toggleMenu = () => {
    setNav(!nav)
  }

  const closeMenu = () => {
    setNav(false)
  }

  useEffect(() => {
    setUserId(localStorage.getItem("userId"));
  }, []);

  const handleProfileClick = () => {
    if (userId) {
      navigate(`/profile/${userId}`);
    }
  };

  const handleSignUpClick = () => {
    navigate("/signup");
  };

  const { t } = useT();

  const menuItems = [
  { name: t("navbar.menu.home"), link: "/" },
  { name: t("navbar.menu.destination"), link: "/destination" },
  { name: t("navbar.menu.about"), link: "/about" },
  { name: t("navbar.menu.partnership"), link: "/partnership" },
  { name: t("navbar.menu.contact"), link: "/contact" },
  ]

  return (
    <div className="sticky top-0 z-50 w-full px-5 xl:px-0 bg-white dark:bg-white/60 shadow-lg">
      <div className="mx-auto lg:max-w-screen-xl flex items-center justify-between p-4 text-[#033043]">
        <Link to="/" className="text-xl font-bold flex flex-row items-center gap-2">
          <img src={logo2} alt="logo2" className="w-[40px] h-[40px]" />

          <p>Envilon</p>
        </Link>

        {/* Desktop menu */}
        <nav className="hidden lg:flex items-center space-x-6 text-[18px] font-semibold">
          {menuItems.map((item) => (
            <Link to={item.link} key={item.name} className="capitalize cursor-pointer">
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Language / Theme / Sign Up */}
        <div className="flex items-center gap-3.5">
          {/* Language Selector */}
          <LanguageCurrencyPicker showCurrency={false} />


          {/* Theme Toggle */}
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="cursor-pointer hidden lg:block">
            {theme === 'dark' ? <IoSunny /> : <IoMoon />}
          </button>


          {/* Sign Up Button */}

          {userId ? (
            // If logged in → show profile avatar
            <button onClick={handleProfileClick} className="rounded-full overflow-hidden w-10 h-10">
              <Avatar className="h-10 w-10">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name?.charAt(0) || "?"}</AvatarFallback>
              </Avatar>
            </button>
          ) : (
            <button
              onClick={handleSignUpClick}
              className="text-lg text-black bg-[#E27E36] py-2 px-7 rounded-2xl hover:bg-transparent hover:border hover:border-[#E27E36] hoverEffect"
            >
              Sign Up
            </button>
          )}

          {/* Mobile Hamburger Menu Icon (ONLY MENU, no close) */}
          <div className="lg:hidden" onClick={toggleMenu}>
            <IoMenu className="w-8 h-8 text-black dark:text-white" />
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav
        className={`lg:hidden fixed top-0 right-0 h-screen w-full md:w-[80%] max-w-sm bg-white dark:bg-[#2D3748] text-[#033043] dark:text-white shadow-md z-[1100] transform transition-transform duration-300 ease-in-out ${nav ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-5 border-b border-b-[#033043] dark:border-b-white/35">
          <Link to="/" className="text-xl dark:text-white font-bold flex flex-row items-center gap-2">
            <img src={logo2} alt="logo2" className="w-[40px] h-[40px]" />
            <p>Envilon</p>
          </Link>

          <IoClose className="text-3xl text-[#033043] dark:text-white cursor-pointer" onClick={toggleMenu} />
        </div>

        <div className="flex flex-col justify-between h-[calc(100vh-80px)]">
          <div className="flex flex-col gap-3.5">
            <ul className="flex flex-col items-start py-5 px-4 space-y-5">
              {menuItems.map((item) => (
                <li key={item.name} className="capitalize font-semibold text-[18px]">
                  <Link to={item.link} onClick={closeMenu}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="px-6 mt-3">
              <button onClick={() => navigate('/signup')}
                className="text-lg text-black bg-[#E27E36] w-full py-3 rounded-2xl hover:bg-transparent hover:border hover:border-[#E27E36] hoverEffect">Sign-up</button>
            </div>
          </div>

          <div className="flex items-center gap-6 border-t border-t-[#033043] dark:border-t-white/35 p-4">
            {/* Language Selector */}
            <div className="flex items-center gap-2 text-black border border-[#E27E36] hover:bg-black/5 dark:hover:bg-white/25 hoverEffect py-2 px-3 rounded-2xl">
              <TfiWorld />

              <p>EN</p>

              <BsChevronDown />
            </div>

            {/* Theme Toggle */}
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <IoSunny /> : <IoMoon />}
            </button>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
