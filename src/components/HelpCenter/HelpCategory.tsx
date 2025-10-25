import React from 'react'
import Container from '../../layouts/Container';
import { SubText, SubTitle } from '../ui/text';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Link } from 'react-router-dom';

export interface HelpItem {
  id: string;
  question: string;
  answer: React.ReactNode; // ✅ allows JSX (<p>, <ul>, <strong>, etc.)
}

export interface HelpCategory {
  id: string;
  title: string;
  description: string;
  items: HelpItem[];
}

interface HelpCategoriesSectionProps {
  categories: HelpCategory[];
}

const HelpCategoriesSection = ({ categories }: HelpCategoriesSectionProps) => {
  return (
    <Container className="pt-14 pb-10 lg:pb-20 px-4 lg:px-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <SubTitle className="text-xl md:text-3xl font-bold text-[#EB9653] dark:text-white">
          Help Categories
        </SubTitle>
        <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-base lg:text-lg max-w-[700px]">
          Browse support articles organized by topic
        </SubText>
      </div>

      <Accordion
        type="single"
        collapsible
        className="space-y-3 mt-10 max-w-[800px] mx-auto"
      >
        {categories.map((category) => {
          return (
            <AccordionItem
              key={category.id}
              value={category.id}
              className="border-[#E4E4E7] dark:border-[#BFD2D9] rounded-xl px-6 shadow-lg"
            >
              <AccordionTrigger className="gap-4 py-6 text-left text-lg font-semibold text-primary">
                <div className="flex flex-col gap-3">
                  <Link
                    to={`/help-center/category/${category.id}`}
                    className="text-lg font-semibold text-[#033043] dark:text-white underline-offset-4 group-hover:underline"
                  >
                    {category.title}
                  </Link>
                  <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                    {category.description}
                  </p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pl-0 md:pl-14 text-base text-foreground/80">
                <ul className="space-y-2">
                  {category.items.map((item, index) => (
                    <li key={`${item.id}-${index}`} className="leading-relaxed">
                      <Link
                        to={`/help-center/articles/${item.id}`}
                        className="text-[#033043] dark:text-white hover:text-[#033043B2] hover:dark:text-[#E8E2D9] underline-offset-2 hover:underline"
                      >
                        {item.question}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </Container>
  )
}

export default HelpCategoriesSection
