import React from 'react'
import Container from '../../layouts/Container'
import { SubTitle } from '../ui/text'
import Chat from '../icon/Chat'
import Mail from '../icon/Mail'
import Business from '../icon/Business'

const supportOptions = [
  {
    icon: Mail,
    title: 'Customer Support',
    description: 'Get help with your eSIM, billing, or technical issues',
    extra: 'Support@envilonesim.com',
  },
  {
    icon: Business,
    title: 'Business Inquiries',
    description: 'Partnership opportunities, bulk orders, and enterprise solutions',
    extra: 'partnerships@envilonesim.com',
  },
  {
    icon: Chat,
    title: 'Live Chat',
    description: 'Chat with our support team in real-time',
    extra: (
      <>
        <p className="text-[#033043] dark:text-white text-sm font-bold">Available 24/7</p>
        <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm text-center">Instant response</p>
      </>
    ),
  },
];

const Support = () => {
  return (
    <Container className="py-14 md:py-22 px-4 lg:px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4 gap-x-3 max-w-4xl mx-auto">
        {supportOptions.map(({ icon: Icon, title, description, extra }, idx) => (
          <div
            key={idx}
            className="border border-[#E4E4E7] dark:border-[#BFD2D9] py-4 px-2.5 flex flex-col items-center gap-2 text-center"
          >
            {/* Icon */}
            <div className="bg-[#16546933] dark:bg-[#16546933] p-3 rounded-full">
              <Icon className="w-8 h-8 text-[#144E5A] dark:text-[#7EC7CE]" />
            </div>

            {/* Title */}
            <SubTitle className="text-[#033043] dark:text-white text-xl md:text-2xl font-bold">
              {title}
            </SubTitle>

            {/* Description */}
            <p className="text-[#033043B2] dark:text-[#E8E2D9] text-sm text-center">{description}</p>

            {/* Extra info */}
            {typeof extra === 'string' ? (
              <p className="text-[#033043] dark:text-white text-sm font-bold">{extra}</p>
            ) : (
              extra
            )}
          </div>
        ))}
      </div>
    </Container>
  )
}

export default Support
