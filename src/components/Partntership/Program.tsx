import React from 'react';
import { SubText, SubTitle } from '../ui/text';
import Container from '../../layouts/Container';
import Global from '../icon/Global';
import Profile from '../icon/Profile';
import Chart from '../icon/Chart';
import Dollar from '../icon/Dollar';
import Trend from '../icon/Trend';
import { Partnership } from '../../assets';
import { Button } from '../ui/button';
import Setup from '../icon/Setup';
import Support from '../icon/Support';
import Digital from '../icon/Digital';
import CheckCircle from '../icon/CheckCircles';

/** --- Data --- */
const programData = [
  {
    name: 'High Commissions',
    description:
      'Earn competitive referral commissions with every successful sale built to reward consistent growth.',
    icon: Dollar,
  },
  {
    name: 'Global Reach',
    description:
      'Promote a travel-ready eSIM service trusted in 100+ countries. No physical product, no shipping delays just instant global access',
    icon: Global,
  },
  {
    name: 'Instant Fulfillment',
    description:
      'Track your performance with detailed analytics including clicks, conversions, and payouts all in one place.',
    icon: Setup,
  },
  {
    name: 'Real-Time Dashboard',
    description:
      'Track your performance with detailed analytics including clicks, conversions, and payouts all in one place.',
    icon: Chart,
  },
  {
    name: 'Strong Conversion Rates',
    description:
      'A high-utility, no-friction product with proven appeal across audiences like travelers, remote workers, and expats.',
    icon: Profile,
  },
  {
    name: 'Ready-to-use Marketing Materials',
    description:
      'Access high-quality banners, visuals, product copy, and promotional asstes to speed up your launch.',
    icon: Trend,
  },
];

const affiliateProfiles = [
  'Travel bloggers & influencers',
  'Tech reviewers & digital creators',
  'YouTubers, podcasters, and streamers',
  'Website owners & comparison platforms',
  'Online communities & remote work advocates',
];

const partnerBenefits = [
  {
    icon: Dollar,
    title: 'Earn Passive Income:',
    text: 'Get rewarded for every sale, no product handling or inventory needed.',
  },
  {
    icon: Global,
    title: 'Global Appeal:',
    text: 'Promote a product useful in over 100 countries.',
  },
  {
    icon: Setup,
    title: 'Easy Setup:',
    text: 'No fees, fast approval, and simple sharing tools.',
  },
  {
    icon: Digital,
    title: 'Digital-Only No Shipping Hassles:',
    text: 'eSIM are delivered instantly, making referrals smooth and scalable.',
  },
  {
    icon: Trend,
    title: 'Real-Time Tracking:',
    text: 'See clicks, conversions, and earnings in your affiliate dashboard.',
  },
  {
    icon: Support,
    title: 'Support That Scales:',
    text: 'Our partner success team is here to help you grow.',
  },
];

/** --- Small UI helpers --- */
const ListItem = ({ icon: Icon, title, text }: any) => (
  <li className="flex items-center gap-3 border border-[#E4E4E7] dark:border-[#BFD2D9] rounded-xl p-3">
    <Icon className="h-6 w-6 text-[#144E5A] dark:text-[#7EC7CE]" />
    <p className="font-medium text-[#033043] dark:text-white">
      {title}
      <span className="text-[#033043CC] dark:text-[#E8E2D9] text-base font-normal pl-1">
        {text}
      </span>
    </p>
  </li>
);

const IconCard = ({ icon: Icon, name, description }: any) => (
  <div className="flex flex-col items-center gap-2 border border-[#E4E4E7] dark:border-[#BFD2D9] py-5 px-3 md:p-5">
    <div className="bg-[#16546933] dark:bg-[#16546933] p-2 rounded-full">
      <Icon className="w-6 h-6 text-[#144E5A] dark:text-[#7EC7CE]" />
    </div>
    <SubTitle className="text-base md:text-lg text-center text-[#033043] dark:text-white">
      {name}
    </SubTitle>
    <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base text-center">
      {description}
    </SubText>
  </div>
);

const CheckList = ({ items }: { items: string[] }) => (
  <ul className="space-y-4">
    {items.map((item, idx) => (
      <li key={idx} className="flex items-center gap-3">
        <CheckCircle className="h-5 w-5 text-[#144E5A] dark:text-[#7EC7CE]" />
        <p className="text-[#033043CC] dark:text-[#E8E2D9] text-base">{item}</p>
      </li>
    ))}
  </ul>
);

/** --- Main Component --- */
const Program = () => {
  return (
    <Container className="py-14 md:pb-22 px-4 lg:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Intro */}
        <SubTitle className="text-xl md:text-2xl font-bold text-[#033043] dark:text-white text-center">
          Overview of the Program
        </SubTitle>

        <div className="flex flex-col items-center gap-7">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-5">
            {/* About */}
            <div className="space-y-2">
              <SubTitle className="text-lg font-bold text-[#033043] dark:text-white">
                What is the program about?
              </SubTitle>
              <SubText className="flex flex-col text-[#033043B2] dark:text-[#E8E2D9] text-base">
                The Envilon Affiliate program allows you to earn money by
                promoting our global eSIM service. As an affiliate, you'll share
                a unique referral link and every time someone makes a purchase
                through your link, you earn a commission.
                <span className="pt-2">
                  It's a simple, digital-first way to monetize your audience
                  while helping travelers, remote workers, and global users stay
                  connected with instant mobile data.
                </span>
              </SubText>
            </div>

            {/* Who */}
            <div className="space-y-2">
              <SubTitle className="text-lg font-bold text-[#033043] dark:text-white">
                Who can become an affiliate?
              </SubTitle>
              <CheckList items={affiliateProfiles} />
            </div>
          </div>

          <Button className="bg-[#EB9653] text-sm rounded-sm text-white hover:bg-transparent hover:border hover:border-[#E27E36] hover:text-[#EB9653] hoverEffect">
            Become an affiliate
          </Button>
        </div>

        {/* Advantages */}
        <div className="mt-10 pt-10 flex flex-col items-center gap-8">
          <SubTitle className="text-xl font-bold text-[#033043] dark:text-white text-center">
            What are the advantages?
          </SubTitle>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-5 gap-x-3">
            {programData.map((item, index) => (
              <IconCard key={index} {...item} />
            ))}
          </div>

          <img
            src={Partnership}
            alt="Partnership"
            className="rounded-2xl w-full md:w-[1000px]"
          />
        </div>

        {/* Partner Success */}
        <div className="mt-14 pt-6 flex flex-col md:flex-row gap-8">
          {/* Left */}
          <div className="md:w-2/4 flex flex-col items-start gap-3">
            <div className="bg-[#F5EBE5] py-1.5 px-3 rounded-full flex flex-row items-center gap-3">
              <Trend className="w-5 h-5 text-[#EB9653]" />
              <p className="text-sm text-[#EB9653]">Partner Success Program</p>
            </div>

            <div className="flex flex-col gap-2">
              <SubTitle className="text-base md:text-lg text-[#033043] dark:text-white">
                Ready to Start Earning?
              </SubTitle>
              <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                Join thousands of affiliates already earning with Envilon eSIM
              </SubText>

              <div className="flex flex-wrap justify-center gap-4">
                {[
                  { value: '100+', label: 'Countries' },
                  { value: '$2M+', label: 'Paid Out Monthly' },
                  { value: '5,000+', label: 'Active Partners' },
                ].map((stat, idx) => (
                  <div key={idx} className="text-center space-y-1.5">
                    <SubTitle className="text-base md:text-lg text-[#033043] dark:text-white font-bold">
                      {stat.value}
                    </SubTitle>
                    <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-sm md:text-base">
                      {stat.label}
                    </SubText>
                  </div>
                ))}
              </div>

              <Button className="bg-[#EB9653] text-sm rounded-sm text-white hover:bg-transparent hover:border hover:border-[#E27E36] hover:text-[#EB9653] hoverEffect w-[40%]">
                Start Earning now
              </Button>
            </div>
          </div>

          {/* Right */}
          <ul className="space-y-2 md:w-2/4">
            {partnerBenefits.map((benefit, idx) => (
              <ListItem key={idx} {...benefit} />
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
};

export default Program;
