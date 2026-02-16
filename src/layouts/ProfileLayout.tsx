import React, { useEffect } from 'react'
import ProfileNavbar from './ProfileNavbar'
import { Outlet, useLocation, useNavigate, useParams } from 'react-router-dom'
import Phone from '../components/icon/Phone'
import ScrollToTop from '../components/ScrollToTop'
import { useT } from '../i18n/useT'
import { BsFillWalletFill } from "react-icons/bs";
import Chart from '../components/icon/Chart'
import Settings from '../components/icon/Settings'
import Notification from '../components/icon/Notification'
import Support from '../components/icon/Support'
import { CgLogOut } from "react-icons/cg";

const ProfileLayout = () => {
  const navigate = useNavigate();
  const params = useParams<{ userId: string }>();
  const userId = params?.userId;


  useEffect(() => {
    if (!userId) {
      const savedUserId = localStorage.getItem("userId");
      if (savedUserId) {
        navigate(`/profile/${savedUserId}`, { replace: true });
      }
    }
  }, [userId, navigate]);

  return (
    <div>
      <ScrollToTop />

      <ProfileNavbar
      />

      <div className="flex flex-col md:flex-row">
        <div className="hidden md:block">
          <Sidebar />
        </div>

        <div className="flex-1 bg-white dark:bg-[#141B24] h-screen overflow-y-auto scrollbar-none">
          <Outlet />
        </div>

        {/* Bottom nav for mobile */}
        <div className="md:hidden">
          <BottomNav />
        </div>
      </div>
    </div>
  )
}

export default ProfileLayout

// SideBar
const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { userId } = useParams<{ userId: string }>();

  const { t } = useT();

  const items = [
    {
      id: 0,
      label: t("profile.sidebar.overview"),
      icon: Chart,
      link: `/profile/${userId}/overview`,
    },
    {
      id: 1,
      label: t("profile.sidebar.orderHistory"),
      icon: BsFillWalletFill,
      link: `/profile/${userId}/order-history`,
    },
    {
      id: 2,
      label: t("profile.sidebar.myDevices"),
      icon: Phone,
      link: `/profile/${userId}/devices`,
    },
    {
      id: 3,
      label: t("profile.sidebar.settings"),
      icon: Settings,
      link: `/profile/${userId}/setting`,
    },
    {
      id: 4,
      label: t("profile.sidebar.security"),
      icon: Support,
      link: `/profile/${userId}/security`,
    },
    {
      id: 5,
      label: t("profile.sidebar.notification"),
      icon: Notification,
      link: `/profile/${userId}/notification`,
    },
  ];

  return (
    <div className="bg-[#9CC5CA1A] dark:bg-[#1C3440] lg:w-60 h-screen flex flex-col justify-between">
      <ul className="">
        {items.map((item) => {
          const isActive = location.pathname === item.link;
          return (
            <li
              key={item.id}
              onClick={() => navigate(item.link)}
              className={`flex items-center gap-3 px-7 py-6 cursor-pointer transition-colors
        ${isActive ? "bg-[#144E5A] text-white" : "text-[#144E5A] dark:text-[#7EC7CE]"}
      `}
            >
              <div className="flex items-center gap-3">
                {/* ✅ icon uses same active condition */}
                <item.icon
                  className={`w-6 h-6 transition-colors ${isActive ? "text-white" : "text-[#144E5A] dark:text-[#7EC7CE]"
                    }`}
                />

                {/* ✅ text uses same active condition */}
                <p
                  className={`text-base font-semibold transition-colors ${isActive ? "text-white" : "text-[#144E5A] dark:text-[#7EC7CE]"
                    }`}
                >
                  {item.label}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Log Out Button */}
      <div className="p-8 border-t border-gray-200 flex justify-end">
        <button
          onClick={() => {
            localStorage.removeItem('userId'); // clear session
            navigate('/'); // go back to login
          }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 transition-colors">
          <span>
            <CgLogOut className="w-5 h-5" />
          </span>
          Log Out
        </button>
      </div>
    </div>
  )
};

// Bottom nav for Mobile
const BottomNav = () => {
  const navigate = useNavigate();
  const params = useParams<{ userId: string }>();
  const userId = params.userId ?? '';
  const location = useLocation();

  const { t } = useT();

  const items = [
    {
      id: 0,
      label: t("profile.sidebar.overview"),
      icon: Chart,
      link: `/profile/${userId}/overview`,
    },
    {
      id: 1,
      label: t("profile.sidebar.orderHistory"),
      icon: BsFillWalletFill,
      link: `/profile/${userId}/order-history`,
    },
    {
      id: 2,
      label: t("profile.sidebar.myDevices"),
      icon: Phone,
      link: `/profile/${userId}/devices`,
    },
    {
      id: 3,
      label: t("profile.sidebar.settings"),
      icon: Settings,
      link: `/profile/${userId}/setting`,
    },
    {
      id: 4,
      label: t("profile.sidebar.security"),
      icon: Support,
      link: `/profile/${userId}/security`,
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#9CC5CA1A] dark:bg-[#1C3440] border-t border-gray-200 dark:border-gray-700 flex justify-around py-2">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => navigate(item.link)}
          className={`flex flex-col items-center text-xs ${location.pathname === item.link
            ? 'text-orange-500'
            : 'text-gray-600 dark:text-gray-300'
            }`}
        >
          <item.icon className="w-5 h-5" />
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
};