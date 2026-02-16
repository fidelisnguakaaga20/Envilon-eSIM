import React, { useState } from 'react'
import { SubText, SubTitle } from '../ui/text'
import { Button } from '../ui/button'
import Edit from '../icon/Edit'
import User from '../icon/User'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../../store'
import Profile from '../icon/Profile'
import Support from '../icon/Support'
import EditProfileModal from './EditProfileModal'
import ChangePasswordModal from './ChangePasswordModal'
import ChangePhotoModal from './ChangePhotoModal'
import { currencies, languages, timezones, updateAvatar, updateProfile, type UserProfile } from '../../redux/userSlice'
import Avatar, { genConfig } from 'react-nice-avatar'
import { Badge } from '../ui/badge'
import { Switch } from '../ui/switch'
import Notification from '../icon/Notification'
import Settings from '../icon/Settings'

const SettingPage = () => {
  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch()
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [changePhotoOpen, setChangePhotoOpen] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  const handleUpdateProfile = (updatedProfile: UserProfile) => {
    dispatch(updateProfile(updatedProfile))
    setEditProfileOpen(false)
  }

  const handleUpdatePhoto = (newAvatar: string) => {
    dispatch(updateAvatar(newAvatar))
    setChangePhotoOpen(false)
  }

  const getTimezoneLabel = (value: string) =>
    timezones.find(tz => tz.value === value)?.label || value;

  const getLanguageLabel = (value: string) =>
    languages.find(lang => lang.value === value)?.label || value;

  const getCurrencyLabel = (value: string) =>
    currencies.find(curr => curr.value === value)?.label || value;

  return (
    <div className="mb-14 md:mb-10">
      <div className="max-w-3xl mx-auto space-y-6 py-10 px-5">
        <SubTitle className="text-xl sm:text-2xl font-semibold text-[#033043] dark:text-white mb-6">
          Account settings
        </SubTitle>

        <div className="bg-transparent dark:bg-[#2D3748] border border-[#E4E4E7] dark:border-[#7EC7CE] py-6 px-4 rounded-sm shadow-md">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3 mb-6">
              <User className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE]" />

              <SubTitle className="text-lg font-medium text-[#033043] dark:text-white">Account Info</SubTitle>
            </div>

            <button
              onClick={() => setEditProfileOpen(true)}
              className="flex items-center space-x-1 bg-transparent text-base text-[#033043] dark:text-white"
            >
              <Edit className="w-5 h-5 text-[#144E5A] dark:text-[#7EC7CE]" />
              <span>Edit</span>
            </button>
          </div>

          <div className="flex flex-col items-start space-x-6">
            {/* Profile Photo */}
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 ring-4 ring-white/50 rounded-full overflow-hidden">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="h-full w-full object-cover rounded-full"
                  />
                ) : (
                  <Avatar
                    className="h-full w-full"
                    {...genConfig(`${user.firstName || ''}${user.lastName || ''}`)}
                  />
                )}
              </div>

              <div className="space-y-3">
                <p className="text-[#033043] dark:text-white">
                  {`${user.firstName} ${user.lastName}`.trim() || 'Guest'}
                </p>

                <p className="text-xs text-[#033043B2] dark:text-[#E8E2D9]">
                  Click the edit button to change your profile picture
                </p>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setChangePhotoOpen(true)}
                  className="flex items-center space-x-2 text-xs"
                >
                  <Edit className="w-3 h-3 text-[#033043] dark:text-white" />
                  <span className="text-[#033043] dark:text-white">Change Photo</span>
                </Button>


              </div>
            </div>

            {/* User Info */}
            <div className="flex-1 space-y-4 mt-16 w-full">
              <div className="w-full space-y-2">
                <div className="flex items-center gap-2 mb-5">
                  <div className="bg-[#9CC5CA33] p-2 rounded-full overflow-hidden flex-shrink-0">
                    <Profile className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE]" />
                  </div>

                  <SubTitle className="font-semibold text-lg text-[#033043] dark:text-white">
                    Personal Information
                  </SubTitle>
                </div>

                <div className="flex flex-row justify-between items-center">
                  <SubTitle className="text-[#033043] dark:text-white">
                    Name:
                  </SubTitle>
                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">{`${user.firstName} ${user.lastName}`.trim() || 'Guest'}</p>
                </div>

                <div className="flex flex-row justify-between items-center">
                  <SubTitle className="text-[#033043] dark:text-white">
                    Email:
                  </SubTitle>
                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">{user.email || 'Guest'}</p>
                </div>

                <div className="flex flex-row justify-between items-center">
                  <SubTitle className="text-[#033043] dark:text-white">
                    Phone Number:
                  </SubTitle>
                  <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">{user.phoneNumber || 'Guest'}</p>
                </div>
              </div>

              <div className="flex flex-row justify-between items-center">
                <SubTitle className="text-[#033043] dark:text-white">
                  Gender:
                </SubTitle>
                <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light">{user.gender || 'Guest'}</p>
              </div>

              <div className="pt-4">
                <div className="flex items-center gap-2 mb-5">
                  <div className="bg-[#9CC5CA33] p-2 rounded-full overflow-hidden flex-shrink-0">
                    <Support className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE]" />
                  </div>

                  <SubTitle className="font-semibold text-lg text-[#033043] dark:text-white">
                    Security
                  </SubTitle>
                </div>

                <div className="flex flex-row justify-between items-center">
                  <div>
                    <SubTitle className="text-[#033043] dark:text-white">
                      Password
                    </SubTitle>

                    <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light text-sm">
                      Last changed 30 days ago
                    </p>
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => setChangePasswordOpen(true)}
                    className="text-[#033043] dark:text-white"
                  >
                    Change Password
                  </Button>
                </div>
              </div>

              <div className="pt-4">
                <div className="flex items-center gap-2 mb-5">
                  <div className="bg-[#9CC5CA33] p-2 rounded-full overflow-hidden flex-shrink-0">
                    <Notification className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE]" />
                  </div>

                  <SubTitle className="font-semibold text-lg text-[#033043] dark:text-white">
                    Notification
                  </SubTitle>
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <SubTitle className="text-[#033043] dark:text-white">Email alerts</SubTitle>

                      <p className="text-[#033043B2] dark:text-[#E8E2D9] font-light text-sm">
                        Receive notifications about your eSIM plans
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pr-0 lg:pr-5">
                      <Switch
                        checked={twoFactorEnabled}
                        onCheckedChange={setTwoFactorEnabled}
                        aria-label="Toggle two-factor authentication"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto space-y-6 pt-5 pb-8 md:pb-5 px-5">
        <div className="bg-transparent dark:bg-[#2D3748] border border-[#E4E4E7] dark:border-[#7EC7CE] py-6 px-4 rounded-sm shadow-md">
          <div className="flex items-center space-x-3 mb-6">
            <Settings className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE]" />

            <SubTitle className="text-lg font-medium text-[#033043] dark:text-white">Preferences
            </SubTitle>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 ">
            <div className="p-4 bg-[#9CC5CA4D] dark:bg-white/50 rounded-lg space-y-2">
              <SubText className="text-sm font-medium text-[#033043] dark:text-white flex items-center gap-2">
                {/* <Globe className="h-4 w-4 text-blue-600" /> */}
                Timezone
              </SubText>
              <p className="text-[#033043B2] dark:text-[#E8E2D9] font-medium text-sm">{getTimezoneLabel(user.timezone)}</p>
            </div>
            <div className="p-4 bg-[#9CC5CA4D] dark:bg-white/50 rounded-lg space-y-2">
              <SubText className="text-sm font-medium text-[#033043] dark:text-white flex items-center gap-2">
                {/* <Languages className="h-4 w-4 text-green-600" /> */}
                Language
              </SubText>
              <p className="text-[#033043B2] dark:text-[#E8E2D9] font-medium text-sm">{getLanguageLabel(user.language)}</p>
            </div>
            <div className="p-4 bg-[#9CC5CA4D] dark:bg-white/50 rounded-lg space-y-2">
              <SubText className="text-sm font-medium text-[#033043] dark:text-white flex items-center gap-2">
                {/* <DollarSign className="h-4 w-4 text-orange-600" /> */}
                Currency
              </SubText>
              <p className="text-[#033043B2] dark:text-[#E8E2D9] font-medium text-sm">{getCurrencyLabel(user.currency)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <EditProfileModal
        isOpen={editProfileOpen}
        onClose={() => setEditProfileOpen(false)}
        user={user}
        onSave={handleUpdateProfile}
      />

      <ChangePasswordModal
        isOpen={changePasswordOpen}
        onClose={() => setChangePasswordOpen(false)}
        email={user.email}
      />

      <ChangePhotoModal
        isOpen={changePhotoOpen}
        onClose={() => setChangePhotoOpen(false)}
        onSave={handleUpdatePhoto}
      />
    </div>
  )
}

export default SettingPage