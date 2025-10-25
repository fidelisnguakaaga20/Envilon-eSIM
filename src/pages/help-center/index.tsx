import React from 'react';
import Hero from '../../components/HelpCenter/Hero';
import PopularTopicSection from '../../components/HelpCenter/PopularTopic';
import { useSearchParams } from 'react-router-dom';
import { helpCategories, popularTopics } from '../../data';
import HelpCategoriesSection from '../../components/HelpCenter/HelpCategory';

const HelpCenter = () => {
  const [params] = useSearchParams();
  const q = (params.get("q") ?? "").trim().toLowerCase();

  // 🔍 Filter both Popular Topics and Help Categories
  const filteredPopularTopics = q
    ? popularTopics.filter((t) =>
      [t.title, t.summary, ...t.points].some(
        (s) => typeof s === "string" && s.toLowerCase().includes(q)
      )
    )
  : popularTopics;

  const filteredCategories = q
    ? helpCategories.filter((c) =>
      [c.title, c.description].some((s) =>
        String(s).toLowerCase().includes(q)
      )
    )
    : helpCategories;

  const showSearchResults = q.length > 0;
  const totalResults = filteredPopularTopics.length + filteredCategories.length;

  return (
    <>
      <Hero />
      <div id="results" className="scroll-mt-24">
        {showSearchResults ? (
          <p className="my-6 text-center text-base text-[#033043] dark:text-white">
            {totalResults} result{totalResults === 1 ? "" : "s"} for “{q}”.
            <a href="/help-center" className="ml-2 font-black text-[#033043] dark:text-white hover:text-[#033043B2] hover:dark:text-[#E8E2D9]">Clear</a>
          </p>
        ) : null}

        <PopularTopicSection topics={filteredPopularTopics} />

        <HelpCategoriesSection categories={filteredCategories} />
      </div>
    </>
  );
};

export default HelpCenter;