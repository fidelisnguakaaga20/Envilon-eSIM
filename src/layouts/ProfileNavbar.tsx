import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { logo2 } from '../assets'
import { useTheme } from '../hooks/use-theme'
import { IoSunny, IoMoon } from "react-icons/io5"
import Avatar, { genConfig } from 'react-nice-avatar'
import { SubText, SubTitle } from '../components/ui/text'
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { fetchUserById } from '../redux/userSlice';
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import Notification from '../components/icon/Notification'
import NotificationDropdown from '../components/NotificationDropdown'

// interface ProfileNavbarProps {
//   title?: string;
//   showNotificationPanel?: boolean;
//   onToggleNotificationPanel?: () => void;
// }

const ProfileNavbar = () => {
  const { theme, setTheme } = useTheme();
  const params = useParams<{ userId: string }>();
  const userId = params?.userId;
  const [notificationCount] = useState(4);

  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.user);

  useEffect(() => {
    if (userId && !user.id) {
      dispatch(fetchUserById(userId));
    }
  }, [dispatch, userId, user.id]);

  return (
    <div className="w-full py-5 px-5 xl:px-0 bg-white dark:bg-white/60 z-[1000]">
      <div className="mx-auto lg:max-w-screen-xl flex items-center justify-between text-[#033043]">
        <div className="flex-1 flex gap-24 items-center">
          <Link to="/" className="text-xl font-bold flex flex-row items-center gap-2">
            <img src={logo2} alt="logo2" className="w-[30px] h-[30px]" />

            <p>Envilon</p>
          </Link>
        </div>

        <div className="relative flex-1 flex justify-end gap-5 md:gap-10">
          {/* Theme notification */}
          <NotificationDropdown />
          {/* <button
            className="relative"
            onClick={onToggleNotificationPanel}
          >
            <Notification className="w-6 h-6" />
            {notificationCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs"
              >
                {notificationCount}
              </Badge>
            )}
          </button> */}

          {/* Notification Dropdown */}
            {/* {showNotificationPanel && (
              <NotificationDropdown />
            )} */}

          {/* Theme Toggle */}
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="cursor-pointer">
            {theme === 'dark' ? <IoSunny /> : <IoMoon />}
          </button>

          <div className="flex items-center gap-2">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={`${user.firstName} ${user.lastName}`}
                className="h-10 w-10 object-cover rounded-full"
              />
            ) : (
              <Avatar
                className="h-10 w-10"
                {...genConfig(`${user.firstName || ''}${user.lastName || ''}`)}
              />
            )}

            <div className="hidden md:block">
              <SubTitle className="font-semibold text-xl">{`${user.firstName} ${user.lastName}`.trim() || 'Guest'}</SubTitle>

              <SubText className="text-lg">{user.email || 'Guest'}</SubText>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileNavbar


