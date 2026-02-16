import React from 'react'
import Hero from '../../components/Partntership/Hero';
import Connection from '../../components/Partntership/Connection';
import Program from '../../components/Partntership/Program';
import Faqs from '../../layouts/Faqs';

const faqData = [
  {
    question: "What are the benefits of being an Envilon affiliate?",
    answer: "As an Envilon affiliate, you’ll promote a digital-first product	that’s in high demand among global travelers, and remote 	workers. You get competitive commissions, access to a real-time 	dashboard, ready-made marketing materials, and dedicated 	support to help you	grow and earn consistently.",
  },
  {
    question: "Who can become an affiliate or partner?",
    answer: "Anyone with an audience! Whether you’re a travel blogger, tech content creator, remote work platform, or digital community if	you reach people who travel, you’re a great fit.",
  },
  {
    question: "How does the affiliate program work?",
    answer: "Once approved, you’ll receive a custom referral link and access	to your affiliate dashboard. Every time someone uses your link to	purchase an Envilon eSIM, you earn a commission.",
  },
  {
    question: "What commission will I earn as an affiliate?",
    answer: "We offer a competitive commission structure designed to 	reward 	high-quality referrals. While exact percentages vary 	based on 	performance and campaigns, you can expect industry-leading rates 	with potential for growth.",
  },
  {
    question: "What kind of support does Envilon offer for affiliates?",
    answer: "You’ll have access to our affiliate support team, ready to help	with technical issues, custom creatives, and campaign ideas. We	also provide a library of banners, product images, and 	pre-written copy to	make promoting Envilon easier.",
  },
  {
    question: "What tools are available to help me succeed?",
    answer: "Once you’re approved, you’ll get access to your personal	affiliate dashboard, which includes tracking tools, performance 	insights, and marketing resources like banners, templates, and 	product visuals.",
  },
  {
    question: "Can I request a custom partnership or campaign?",
    answer: "Yes, you can use all those channels, as long as you follow our 	affiliate guidelines. Direct paid search on Envilon-branded 	keywords is not allowed, but you’re encouraged to use paid 	campaigns to promote your own content and drive conversions.",
  }
];


const Partnership = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Connection />
      <Program />
      <Faqs title="Frequently Asked Questions" faqs={faqData} />
    </div>
  )
}

export default Partnership;