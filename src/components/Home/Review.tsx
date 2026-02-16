import React, { useState } from 'react'
import Container from '../../layouts/Container'
import { SubText, Title } from '../ui/text'
import Quote from '../icon/Quote';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Location from '../icon/Location';
import Star from '../icon/Star';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  title: string;
  location: string;
  stars: number;
  initials: string;
}

const reviewData: Testimonial[] = [
  {
    id: 1,
    quote: "I landed in Tokyo and was online in 2 minutes. Absolutely seamless!",
    author: "Sarah M.",
    title: "Digital Nomad",
    location: "Barcelona, Spain",
    stars: 5,
    initials: "SM",
  },
  {
    id: 2,
    quote: "I landed in Tokyo and was online in 2 minutes. Absolutely seamless!",
    author: "Sarah G.",
    title: "Digital Nomad",
    location: "Barcelona, Spain",
    stars: 5,
    initials: "SM",
  },
  {
    id: 3,
    quote: "I landed in Tokyo and was online in 2 minutes. Absolutely seamless!",
    author: "Sarah F.",
    title: "Digital Nomad",
    location: "Barcelona, Spain",
    stars: 5,
    initials: "SM",
  },
  {
    id: 4,
    quote: "I landed in Tokyo and was online in 2 minutes. Absolutely seamless!",
    author: "Sarah C.",
    title: "Digital Nomad",
    location: "Barcelona, Spain",
    stars: 5,
    initials: "SM",
  },
];

const Review = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? reviewData.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === reviewData.length - 1 ? 0 : prev + 1
    );
  };

  const visibleTestimonials = [
    reviewData[currentIndex],
    reviewData[(currentIndex + 1) % reviewData.length],
    reviewData[(currentIndex + 2) % reviewData.length],
  ];

  return (
    <Container className="py-14 md:py-22 px-4">
      <div className="flex flex-col items-center gap-4 max-w-5xl mx-auto mb-10">
        <Title className="text-2xl md:text-4xl font-semibold text-center">
          Real Travelers.
          <span className="text-[#7EC7CE]">  Real Connectivity.</span>
        </Title>

        <div className="relative mt-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {visibleTestimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="flex flex-col p-6 sm:p-8 hover:shadow-lg transition-shadow"
              >
                <div className="h-10 w-10 flex items-center justify-center bg-[#9CC5CA33] dark:bg-[#2D465380] rounded-full mb-4">
                  <Quote className="w-6 h-6 text-[#144E5A] dark:text-[#E8E2D9]" />
                </div>

                <SubText className="mb-5 flex-grow text-base sm:text-lg text-[#033043B2] dark:text-[#E8E2D9] leading-relaxed">
                  "{testimonial.quote}"
                </SubText>

                <div className="space-y-4 border-t border-t-[#033043B2] dark:border-t-[#E8E2D9] pt-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9CC5CA33] dark:bg-[#2D465380] text-sm font-semibold text-[#033043] dark:text-white">
                      {testimonial.initials}
                    </div>

                    <div>
                      <SubText className="font-semibold text-[#033043] dark:text-white">
                        {testimonial.author}
                      </SubText>

                      <SubText className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                        {testimonial.title}
                      </SubText>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1 text-[#033043B2] dark:text-[#E8E2D9]">
                      <Location className="h-4 w-4 text-[#033043] dark:text-white" />

                      <span className="text-sm">{testimonial.location}</span>
                    </div>

                    <div className="flex gap-1">
                      {[...Array(testimonial.stars)].map((_, i) => (
                        <span
                          key={i}
                          className="text-[#EB9653] text-lg"
                        >
                          <Star />
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2">
            <button
              onClick={handlePrev}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#033043] dark:border-white hover:bg-secondary transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5 text-[#033043] dark:text-white" />
            </button>
            <button
              onClick={handleNext}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#033043] dark:border-white hover:bg-secondary transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5 text-[#033043] dark:text-white" />
            </button>
          </div>
        </div>
      </div>
    </Container>
  )
}

export default Review
