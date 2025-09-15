import React from 'react'
import Container from '../../layouts/Container'
import { SubTitle } from '../ui/text'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';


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

const Faqs = () => {
  return (
    <Container className="py-14 md:pb-22 px-4 lg:px-6">
      <div className="max-w-2xl mx-auto">
        <SubTitle className="text-xl md:text-2xl font-bold text-[#033043] dark:text-white text-center">
          Frequently Asked Questions
        </SubTitle>

          <Accordion type="single" collapsible className="w-full space-y-2 mt-5">
          {faqData.map((item, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`} className="border border-[#E4E4E7] dark:border-[#BFD2D9] rounded-xl p-3">
              <AccordionTrigger className="text-left text-[#033043] dark:text-white text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-[#033043B2] dark:text-[#E8E2D9] text-base">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Container>
  )
}

export default Faqs