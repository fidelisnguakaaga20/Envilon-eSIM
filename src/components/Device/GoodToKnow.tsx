import React from 'react'
import Setup from '../icon/Setup';
import Settings from '../icon/Settings';
import Phone from '../icon/Phone';
import { SubText, SubTitle } from '../ui/text';
import Container from '../../layouts/Container';

const detailsData = [
  {
    icon: Setup, // ✅ reference only
    title: "Unlocked Device Required",
    text: "Your phone must be unlocked (not tied to one carrier) to use eSIM services.",
  },
  {
    icon: Phone,
    title: "Dual SIM Support",
    text: "Most supported devices let you use one physical SIM and one eSIM at the same time.",
  },
  {
    icon: Setup,
    title: "Activation via QR",
    text: "Envilon eSIMs activate easily through your phone's settings using a QR code or app.",
  },
  {
    icon: Settings,
    title: "Not Sure?",
    text: "If you're unsure, check your settings under: ios: Settings → Cellular → Add Cellular Plan Android: Settings → Network & Internet → SIMs / Mobile Network",
  },
];

const GoodToKnow = () => {
  return (
    <Container className="py-14 md:py-22 px-4 lg:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-start gap-5">
          <SubTitle className="text-xl md:text-3xl font-bold text-[#033043] dark:text-white">
            Good to Know
          </SubTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-3">
            {detailsData.map(({ icon: Icon, title, text }, idx) => (
              <div key={idx}
                className="border border-[#E4E4E7] dark:border-[#BFD2D9] py-4 px-2.5 flex flex-row items-center gap-2 text-center">
                {/* Icon */}
                <div className="bg-[#16546933] dark:bg-[#16546933] p-2 rounded-full">
                  <Icon className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE]" />
                </div>

                <div className="flex flex-col gap-2">
                  <SubTitle className="text-base md:text-lg text-[#033043] dark:text-white">
                    {title}
                  </SubTitle>
                  <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                    {text}
                  </SubText>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  )
}

export default GoodToKnow
