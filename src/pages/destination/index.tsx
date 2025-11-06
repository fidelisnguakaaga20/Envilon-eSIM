import React from 'react'
import Hero from '../../layouts/Hero'
import HeroBg from '../../assets/HeroBg.jpg'
import Faqs from '../../layouts/Faqs';
import DestinationPage from '../../components/Destination/DestinationPage';

const faqData = [
  {
    question: "How do I choose the right Envilon eSIM plan for my destination?",
    answer: "You can browse our regional and global plans by country or continent. Each plan clearly shows the destinations it covers and the available data sizes, simply select the one that matches where you’re traveling.",
  },
  {
    question: "Can I use one eSIM for multiple destinations?",
    answer: "Yes. Our Global and Regional plans cover several countries within the same zone, so you can travel across borders without changing or reinstalling your eSIM.",
  },
  {
    question: "Is Envilon eSIM available for pilgrimage destinations like Saudi Arabia or Israel?",
    answer: "Absolutely. Envilon partners with Hajj and Christian Pilgrim Boards to provide reliable eSIM coverage in key pilgrimage destinations such as Saudi Arabia, Jordan, Israel, and beyond.",
  },
  {
    question: "How soon does my eSIM activate when I arrive at my destination?",
    answer: "Your Envilon eSIM activates instantly once you connect to a local network at your destination. There’s no need for manual setup or delays you’ll be online within minutes.",
  },
  {
    question: "Can I top up my eSIM while abroad?",
    answer: "Yes. You can easily top up your plan through the Envilon app or dashboard, no matter where you are. You don’t need a new QR code your data is added instantly.",
  },
  {
    question: "What network speed can I expect in different destinations?",
    answer: "Envilon partners with top local carriers to ensure strong 4G/LTE and 5G coverage in most destinations. Your experience will depend on local network availability and device compatibility.",
  },
  {
    question: "Do I need to change settings when I move to a new country?",
    answer: "No. Once installed, your Envilon eSIM automatically connects to our partner network in each supported destination. You can focus on your travel — we handle the rest behind the scenes.",
  }
];

const Destination = () => {
  return (
    <div>
     <Hero
        backgroundImage={HeroBg}
        title="All Destinations"
        subtitle="Stay connected in over 100+ destinations worldwide"
      />
      <DestinationPage />
      <Faqs title="Frequently Asked Questions" faqs={faqData} />
    </div>
  )
}

export default Destination