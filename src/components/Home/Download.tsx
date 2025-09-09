import React from 'react'
import Container from '../../layouts/Container'
import Phone from '../icon/Phone'
import { SubText, SubTitle } from '../ui/text'
import { FaAppStoreIos, FaGooglePlay } from 'react-icons/fa6'
import { Button } from '../ui/button'

const Download = () => {
  const AppDownloadButtons = () => (
    <div className="mt-2">
      <h2 className="text-white font-semibold mb-3">Download Our App</h2>
      <div className="flex gap-4 w-full">
        {[{
          label: 'App Store', icon: <FaAppStoreIos className="text-xl text-white" />,
        }, {
          label: 'Google Play', icon: <FaGooglePlay className="text-xl text-white" />,
        }].map(({ label, icon }) => (
          <div
            key={label}
            className="flex items-center gap-2 border border-white rounded-md px-4 py-3 cursor-not-allowed opacity-60"
          >
            {icon}
            <p className="text-white font-semibold text-sm">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
  return (
    <Container className="py-14 md:pb-22 px-4">
      <div className="border border-[#E4E4E7] rounded-lg dark:border-[#BFD2D9] max-w-4xl mx-auto py-5 px-4 flex flex-col items-center text-center gap-3 bg-gradient-to-r from-[#144E5A] to-[#ffffff] dark:from-[#144E5A] dark:to-[#2D3748]">
        <div className="p-3 bg-[#9CC5CA33] dark:bg-[#9CC5CA33] rounded-full">
          <Phone className="w-6 h-6 text-white" />
        </div>

        <SubTitle className="text-2xl font-semibold text-white">
          Manage Your eSIM on the Go
        </SubTitle>

        <SubText className="text-white text-lg max-w-2xl">
          Activate plans, track usage, and top up anytime with the Envilon app
        </SubText>

        <Button>
          Coming soon
        </Button>

        <AppDownloadButtons />
      </div>
    </Container>
  )
}

export default Download
