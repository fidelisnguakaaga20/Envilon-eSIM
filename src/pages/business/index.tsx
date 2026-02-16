import React from 'react'
import Hero from '../../components/Business/Hero'
import Partnering from '../../components/Business/Partnering'
import Faqs from '../../layouts/Faqs';
import Contact from '../../components/Business/Contact';

const faqData = [
  {
    question: "What types of business partnerships does Envilon offer?",
    answer: "We support resellers, distributors, travel companies, and enterprises looking to provide eSIM connectivity under their brand or through our platform.",
  },
  {
    question: "Can Envilon eSIM be integrated into existing systems?",
    answer: "Yes. We offer robust APIs and management dashboards for seamless integration.",
  },
  {
    question: "Do you provide white-label or co-branded solutions?",
    answer: "Absolutely. Our white-label program allows you to launch your own eSIM service powered by Envilon’s technology.",
  },
  {
    question: "How can I become an Envilon partner?",
    answer: "Fill out our partnership form, and our business team will contact you to discuss the best collaboration model.",
  },
  {
    question: "What support do you provide for partners?",
    answer: "Dedicated business support, onboarding assistance, and marketing resources to help you scale quickly and efficiently.",
  }
];

const Business = () => {
  return (
    <div>
     <Hero />
     <Partnering />
     <Contact />
     <Faqs title="Frequently Asked Questions" faqs={faqData} />
    </div>
  )
}

export default Business