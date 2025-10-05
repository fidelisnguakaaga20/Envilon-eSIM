import React from 'react'
import Container from '../../layouts/Container'
import { SubTitle } from '../ui/text'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';


const faqData = [
  {
    question: "Which devices are compatible with eSIM?",
    answer: "Most Apple devices, including iPhone 12 and newer models, iPad 	Wi-Fi + Cellular models, and Apple Watch LTE or Ultra models, are 	compatible with eSIM. Samsung devices such as the Galaxy S, Z, 		Tab, and Watch LTE series also support eSIM, as do Google Pixel 3 	and newer models along with the Pixel Watch LTE. Other brands 	including Huawei, Oppo, Xiaomi, Vivo, OnePlus, Motorola, and 	more include devices that support eSIM, though support may vary 	depending on the model and the region in which the device was 	purchased.",
  },
  {
    question: "Do all models of a device support eSIM?",
    answer: "Not all models within a device line support eSIM. Compatibility 	varies by generation, model, and region. For instance, some 	Samsung Galaxy models such as the S23 FE or A54 have partial 	eSIM support, while certain Xiaomi and Oppo watches support 	eSIM only in select regions. It is important to verify the 	specifications of a particular device to ensure that it is fully 	compatible.",
  },
  {
    question: "Which tablets are compatible?",
    answer: "Only tablets that include cellular connectivity are compatible 		with eSIM. Apple iPads that are Wi-Fi + Cellular models and 	Samsung Galaxy Tab S LTE models can use eSIM functionality. 	Wi-Fi-only tablets do not support eSIM, so users should always 	confirm that the model they 	are purchasing or using includes 	cellular capabilities.",
  },
  {
    question: "Which smartwatches are compatible?",
    answer: "Smartwatches require LTE support to use eSIM. Devices such as 	Apple 	Watch LTE or Ultra models, Samsung Galaxy Watch LTE 	series, Google Pixel 	Watch LTE, and other LTE-enabled watches 	from Huawei, Xiaomi, Oppo,  TicWatch, Fossil, and Garmin can 	use eSIM. Watches that do not include LTE connectivity cannot use 	eSIM and are limited to Bluetooth or Wi-Fi functionality.",
  },
  {
    question: "How can I verify if my device is compatible?",
    answer: " To confirm device compatibility, check the official specifications 	provided by the manufacturer. For tablets, look for Wi-Fi + Cellular 	models, and for phones or watches, ensure the device is LTE/eSIM 	capable. It is also recommended to contact your carrier to verify 	regional support, as compatibility can vary depending on the 	network and country.",
  },
  {
    question: "Are all carriers supported?",
    answer: "No, not all carriers support eSIM on every device. Compatibility 	may be restricted by country, carrier, or device model. Some devices 	may require a carrier update or local activation to enable eSIM 	functionality. It is always best to confirm with your carrier before 	using eSIM to ensure proper support and activation.",
  },
  {
    question: "Can one device use multiple eSIMs?",
    answer: "Many modern phones are capable of supporting multiple eSIM 	profiles, allowing users to switch between different cellular plans on 	a single device. Smartwatches generally support a single eSIM that 	is linked to a paired phone. It is important to check the specifications 	of your specific device to know exactly how many eSIM profiles are 	supported.",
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
