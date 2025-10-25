import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { popularTopics, helpCategories } from "../../data";
import type { PopularTopic } from "../../components/HelpCenter/PopularTopic";
import type { HelpItem } from "../../components/HelpCenter/HelpCategory";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../components/ui/accordion";

// Type guard (no change)
const isPopularTopic = (topic: PopularTopic | HelpItem): topic is PopularTopic =>
  topic !== undefined && "title" in topic && "points" in topic;

const ArticlePage: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const { id, categoryId } = useParams<{ id?: string; categoryId?: string }>();

  let topic: PopularTopic | HelpItem | undefined;
  let categoryMode = false;
  let categoryData;

  // Individual article
  if (id) {
    topic =
      popularTopics.find((t) => t.id === id) ||
      helpCategories.flatMap((c) => c.items).find((item) => item.id === id);
  }

  // Category view
  if (categoryId) {
    categoryMode = true;
    categoryData = helpCategories.find((c) => c.id === categoryId);
  }

  if (!topic && !categoryData) {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center">
        <h1 className="text-2xl font-semibold text-primary">Article not found</h1>
        <p className="mt-4">
          Go back to the{" "}
          <Link to="/help-center" className="text-primary underline">
            Help Center
          </Link>.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-3 gap-10">
      {/* Left Column - Article */}
      <div className="md:col-span-2 space-y-6">
        <Link
          to="/help-center"
          className="inline-flex items-center text-sm text-primary"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />

          <span>Back to Help Center</span>
        </Link>

        {/* CATEGORY MODE */}
        {categoryMode && categoryData ? (
          <>
            <h1 className="text-3xl font-bold text-[#033043] dark:text-white">{categoryData.title}</h1>

            <div className="space-y-6 mt-6">
              <Accordion
                type="single"
                collapsible
                className="space-y-3"
              >
                {categoryData.items.map((item, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="rounded-xl border border-primary/10 bg-white/85 shadow-card backdrop-blur"
                  >
                    <AccordionTrigger className="px-4 py-3 text-lg font-semibold text-[#033043] dark:text-white hover:no-underline">
                      <Link to={`/help-center/articles/${item.id}`} className="text-lg font-semibold text-[#033043] dark:text-white">
                        {item.question}
                      </Link>
                    </AccordionTrigger>

                    <AccordionContent className="px-6 pb-4 text-sm text-[#033043B2] dark:text-[#E8E2D9] leading-relaxed">
                      <div className="space-y-2">{item.answer}</div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </>
        ) : (
          /* ARTICLE MODE */
          topic && (
            <>
              <h1 className="text-3xl font-bold text-[#033043] dark:text-white">
                {isPopularTopic(topic) ? topic.title : topic.question}
              </h1>

              <div className="prose prose-blue max-w-none dark:prose-invert">
                {isPopularTopic(topic) ? (
                  <ul className="list-disc pl-5 space-y-2">
                    {topic.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                ) : (
                  topic.answer
                )}
              </div>
            </>
          )
        )}

        {/* {isPopularTopic(topic) && (
          <p className="text-sm text-muted-foreground">{topic.summary}</p>
        )}

        <div className="prose prose-blue max-w-none dark:prose-invert">
          {isPopularTopic(topic) ? (
            <ul className="list-disc pl-5 space-y-2">
              {topic.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          ) : (
            <p>{topic.answer}</p>
          )}
        </div> */}
      </div>

      {/* Sidebar */}
      <aside className="space-y-8 hidden lg:block">
        {/* Popular Topics */}
        <div>
          <h3 className="font-semibold text-xl text-[#033043] dark:text-white mb-2">Popular Topics</h3>

          <ul className="space-y-2 text-sm">
            {popularTopics.slice(0, 5).map((t) => {
              const isActive = activeId === t.id;

              return (
                <li
                  key={t.id}
                  onClick={() => setActiveId(isActive ? null : t.id)}
                  className="rounded-xl p-3 transition hover:-translate-y-1 hover:shadow-glow hover:bg-[#EB96531A] hover:border hover:border-[#E27E36] flex gap-3 cursor-pointer"
                >
                  {/* Arrow only shows when active */}
                  {isActive && (
                    <ArrowLeft className="w-6 h-6 text-[#E27E36] transition-transform duration-300" />
                  )}
                  <Link
                    to={`/help-center/articles/${t.id}`}
                    className="flex-1 text-[#033043] dark:text-white flex flex-col"
                  >
                    <span className="font-semibold text-base">{t.title}</span>

                    <span className="mt-1 text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                      {t.summary}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Help Categories */}
        <div>
          <h3 className="font-semibold text-xl text-[#033043] dark:text-white mb-3">Help Categories</h3>

          <ul className="space-y-2 text-sm">
            {helpCategories.map((cat) => (
              <li key={cat.id}>
                <Link
                  to={`/help-center/category/${cat.id}`}
                  className="hover:underline text-[#033043] dark:text-white text-base font-semibold"
                >
                  {cat.title}
                </Link>

                <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9]">
                  {cat.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
};

export default ArticlePage;
