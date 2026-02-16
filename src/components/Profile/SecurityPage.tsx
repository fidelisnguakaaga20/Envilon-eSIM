import React, { useState } from 'react'
import { SubTitle } from '../ui/text'
import { Badge } from '../ui/badge'
import { Switch } from '../ui/switch'
import { useNavigate } from 'react-router-dom'
import { Button } from '../ui/button'

export const SecurityPage = () => {
  const navigate = useNavigate();
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  return (
    <div className="mb-14 md:mb-10">
      <div className="max-w-3xl mx-auto space-y-6 py-10 px-5">
        <SubTitle className="text-xl sm:text-2xl font-semibold text-[#033043] dark:text-white mb-6">
          Security settings
        </SubTitle>

        <div className="bg-transparent dark:bg-[#2D3748] border border-[#E4E4E7] dark:border-[#7EC7CE] py-6 px-4 rounded-sm shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex-1 space-y-1.5">
              <SubTitle className="text-[#033043] dark:text-white">Two-factor authentication</SubTitle>

              <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">Add an extra layer of security</p>

              <div className="flex items-center gap-2 mt-1">
                <Badge
                  variant="secondary"
                  className={`${twoFactorEnabled
                    ? 'bg-green-100 text-green-700 border-green-200'
                    : 'bg-gray-100 text-gray-700 border-gray-200'
                    }`}
                >
                  {twoFactorEnabled ? 'Enabled' : 'Disabled'}
                </Badge>
                <span className="text-[#033043B2] dark:text-[#E8E2D9] font-light text-xs">
                  {twoFactorEnabled ? 'Extra security for your account' : 'Enable for better security'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={twoFactorEnabled}
                onCheckedChange={setTwoFactorEnabled}
                aria-label="Toggle two-factor authentication"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-3">
            <p className="text-sm text-[#033043] dark:text-white">
              Last Login:
            </p>

            <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">
              June 27, 2025, 14:42 UTC
            </p>
          </div>
        </div>

        <div className="block md:hidden">
            <Button 
        onClick={() => {
            localStorage.removeItem('userId'); // clear session
            navigate('/'); // go back to login
          }}
        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors">
          
          Log Out
        </Button>
          </div>
      </div>
    </div>
  )
}
