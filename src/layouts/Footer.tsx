import React from 'react'
import { Link } from 'react-router-dom'
import Container from './Container'
import { logo2 } from '../assets'
import {
  FiMail, FiPhone,
  // FiMapPin,
} from 'react-icons/fi'
import { FaGooglePlay, FaAppStoreIos } from 'react-icons/fa'
import { TfiWorld } from 'react-icons/tfi'
import { BsChevronDown } from 'react-icons/bs'
import { CgDollar } from 'react-icons/cg'
import { FaInstagram, FaFacebookF, FaXTwitter } from 'react-icons/fa6'
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from '../components/ui/accordion'
import { SubText } from '../components/ui/text'

const footerLinks = {
  country: [
    { label: 'United State', href: '/' },
    { label: 'Japan', href: '/' },
    { label: 'France', href: '/' },
    { label: 'United Kingdom', href: '/' },
    { label: 'Nigeria', href: '/' },
  ],
  quickLinks: [
    { label: 'Home ', href: '/' },
    { label: 'Destinations', href: '/destinations' },
    { label: 'Partnership', href: '/partnership' },
    { label: 'Contact', href: '/contact' },
    { label: 'Business', href: '/business' },
  ],
  support: [
    { label: 'FAQ', href: 'faq' },
    { label: 'About', href: '/about' },
    { label: 'Device Compatibility', href: '/device-compatibility' },
    { label: 'Help Center', href: '/help-center' },
  ],
  contact: [
    { label: 'support@envilon.com', href: 'mailto:support@envilon.com', icon: <FiMail /> },
    { label: '+123-456-7890', href: 'tel:+1234567890', icon: <FiPhone /> },
  ],
};

const privacyData =[
  {label: 'Privacy Policy', href: '/privacy-policy'},
  {label: 'Terms of Service', href: '/terms-of-service'},
  {label: 'Cookie Policy', href: '/cookie-policy'},
];

const FooterColumn = ({ title, links }: { title: string; links: { label: string; href: string }[] }) => (
  <div>
    <h1 className="text-lg font-semibold text-white mb-4">{title}</h1>
    <div className="flex flex-col gap-2 text-white">
      {links.map((link) => (
        <Link key={link.label} to={link.href} className="hover:text-[#E27E36] text-sm">
          {link.label}
        </Link>
      ))}
    </div>
  </div>
)

const FooterContactColumn = ({
  title, contacts,
}: { title: string; contacts: { label: string; href: string; icon: React.ReactNode }[] }) => (
  <div>
    <h1 className="text-lg font-semibold text-white mb-4">{title}</h1>
    <div className="flex flex-col gap-2 text-white">
      {contacts.map(({ label, href, icon }) => (
        <a key={label} href={href} className="flex items-center gap-2 hover:text-[#E27E36] text-base md:text-sm" target="_blank" rel="noopener noreferrer">
          <span className="text-xl">{icon}</span>
          <span>{label}</span>
        </a>
      ))}
    </div>
  </div>
)

const AppDownloadButtons = () => (
  <div className="mt-5">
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

const Footer = () => {
  return (
    <footer className="bg-[#033043] dark:bg-[#2D465380] text-white/70 py-16">
      <Container className="px-6 md:px-10 lg:px-6">
        <div className="flex flex-col xl:flex-row gap-y-4 md:gap-y-10 gap-x-6">
          {/* Left Logo + Description + Socials */}
          <div className="w-full xl:w-[30%] flex flex-col md:flex-row xl:flex-col justify-between">
            <div>
              <Link to="/" className="text-xl text-white font-bold flex items-center gap-2">
                <img src={logo2} alt="logo2" className="w-[40px] h-[40px]" />
                <p>Envilon</p>
              </Link>
              <p className="text-base md:text-lg max-w-[350px] mt-4">
                Stay connected anywhere in the world with our reliable eSIM technology.
                No roaming fees, instant activation, global coverage.
              </p>
            </div>

            <div className="mt-6 md:mt-0 xl:mt-6 md:pr-8">
              <div className="flex items-center gap-5 mb-5">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500"><FaFacebookF /></a>

                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500"><FaInstagram /></a>

                <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300"><FaXTwitter /></a>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 hover:bg-white/25 py-2 px-3 rounded-2xl">
                  <TfiWorld /><p className="font-semibold">EN</p><BsChevronDown />
                </div>

                <div className="flex items-center gap-2 hover:bg-white/25 py-2 px-3 rounded-2xl">
                  <CgDollar /><p className="font-semibold">USD</p><BsChevronDown />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Accordion */}
          <div className="block md:hidden w-full space-y-4">
            <Accordion type="single" collapsible>
              {['country', 'quickLinks', 'support'].map((section, index) => (
                <AccordionItem key={section} value={`item-${index}`}>
                  <AccordionTrigger className="text-lg font-semibold text-white">
                    {section === 'quickLinks' ? 'Quick Links' : section.charAt(0).toUpperCase() + section.slice(1)}
                  </AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-2 text-white">
                    {footerLinks[section as keyof typeof footerLinks].map(({ label, href }) => (
                      <Link key={label} to={href} className="hover:text-[#E27E36] text-base">{label}</Link>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div>
              <FooterContactColumn title="Contact Us" contacts={footerLinks.contact} />
              <AppDownloadButtons />
            </div>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid flex-1 grid-cols-2 lg:grid-cols-5 gap-y-8 gap-x-4">
            <div className="col-span-1"><FooterColumn title="Country" links={footerLinks.country} /></div>
            <div className="col-span-1"><FooterColumn title="Quick Links" links={footerLinks.quickLinks} /></div>
            <div className="col-span-1"><FooterColumn title="Support" links={footerLinks.support} /></div>
            <div className="lg:col-span-2">
              <FooterContactColumn title="Contact Us" contacts={footerLinks.contact} />
              <AppDownloadButtons />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-y-3 py-6">
          <SubText className="text-white/70 text-sm font-normal">
            Copyright &copy; {new Date().getFullYear()} EnviloneSIM. All rights reserved.
          </SubText>

          <div className="flex gap-2">
            {privacyData.map((link) => (
              <Link key={link.label} to={link.href} className="hover:text-[#E27E36] text-sm">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
