import React from 'react'
import { SubText, SubTitle } from '../ui/text';
import Container from '../../layouts/Container';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export interface PopularTopic {
  id: string;
  title: string;
  summary: string;
  points: React.ReactNode[]; // ✅ allows JSX like <strong> and <>
  cta?: string;
  note?: string;
  featured?: boolean;
  link?: string;
}

interface PopularTopicsProps {
  topics: PopularTopic[];
  getLink?: (topic: PopularTopic) => string;
}

const PopularTopicSection = ({ topics, getLink }: PopularTopicsProps) => {
  return (
    <Container className="pt-14 md:pt-22 pb-10 px-4 lg:px-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <SubTitle className="text-xl md:text-3xl font-bold text-[#033043] dark:text-white">
          Popular Topics
        </SubTitle>
        <SubText className="text-[#033043B2] dark:text-[#E8E2D9] text-base lg:text-lg max-w-[700px]">
          Highlight the most requested or essential guides for easy access
        </SubText>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {topics.map((topic) => {
          return (
            <div
              key={topic.id}
              className="group flex h-full flex-col gap-5 border border-[#E4E4E7] dark:border-[#BFD2D9] rounded-xl py-6 px-4 lg:p-6 shadow-md transition hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="flex items-start gap-4">
                <div>
                  <Link to={getLink ? getLink(topic) : `/help-center/articles/${topic.id}`} className="text-lg font-semibold text-[#033043] dark:text-white underline-offset-4 group-hover:underline">
                    {topic.title}
                  </Link>
                  
                  <p className="mt-1 text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                    {topic.summary}
                  </p>
                </div>
              </div>

              <ul className="mt-1 space-y-2 text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                {topic.points.slice(0, 3).map((point, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 p-2 items-center justify-center rounded-full bg-gray-300 text-xs font-semibold text-black">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Optional Note */}
              {topic.note && (
                <p className="text-sm italic text-muted-foreground border-l-2 border-primary/40 pl-3">
                  {topic.note}
                </p>
              )}

              <Link
                to={getLink ? getLink(topic) : `/help-center/articles/${topic.id}`}
                className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-[#033043] dark:text-white transition hover:text-[#033043B2] hover:dark:text-[#E8E2D9]"
              >
                {topic.cta}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </Container>
  )
}

export default PopularTopicSection
