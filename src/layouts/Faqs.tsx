import React from "react";
import Container from "./Container";
import { SubTitle } from "../components/ui/text";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

interface FAQItem {
  question: string;
  answer: string;
}

interface FaqsProps {
  title?: string;
  faqs: FAQItem[];
}

const Faqs: React.FC<FaqsProps> = ({
  title = "Frequently Asked Questions",
  faqs,
}) => {
  return (
    <Container className="py-14 md:pb-22 px-4 lg:px-6">
      <div className="max-w-2xl mx-auto">
        <SubTitle className="text-xl md:text-2xl font-semibold text-[#033043] dark:text-white text-center">
          {title}
        </SubTitle>

        <Accordion type="single" collapsible className="w-full space-y-2 mt-5">
          {faqs.map((item, idx) => (
            <AccordionItem
              key={idx}
              value={`item-${idx}`}
              className="border border-[#E4E4E7] dark:border-[#BFD2D9] rounded-xl p-3"
            >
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
  );
};

export default Faqs;
