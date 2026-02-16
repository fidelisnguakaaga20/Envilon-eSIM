import React, { useEffect, useMemo, useState } from 'react'
import HeroBg from '../../assets/HeroBg.jpg'
import { useNavigate, useSearchParams } from 'react-router-dom';
import { IoClose, IoSearch } from 'react-icons/io5';
import { popularTopics, helpCategories } from '../../data';

function nodeToText(node: React.ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);

  if (Array.isArray(node)) return node.map(nodeToText).join(" ");

  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode };
    return nodeToText(props.children);
  }

  return "";
}

const SEARCH_SYNONYMS: Record<string, string[]> = {
  payment: ["payment", "payments", "billing", "charge", "card", "refund", "paypal", "stripe", "razorpay"],
  activate: ["activate", "activation", "enable", "turn on", "setup", "set up"],
  esim: ["esim", "e-sim", "qr", "sm-dp", "activation code", "eid"],
  device: ["device", "iphone", "android", "samsung", "pixel", "supported", "compatibility"],
  plan: ["plan", "plans", "data", "validity", "bundle", "package", "pricing"],
  roaming: ["roaming", "data roaming", "international", "travel"],
  install: ["install", "installation", "add esim", "scan qr", "manual", "enter details"],
  support: ["support", "help", "contact", "customer care"],
};

function expandQuery(query: string): string[] {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const expanded = tokens.flatMap((t) => SEARCH_SYNONYMS[t] ?? [t]);
  return Array.from(new Set(expanded));
}

function matchesQuery(text: string, query: string): boolean {
  const q = query.trim();
  if (!q) return false;

  const haystack = text.toLowerCase();
  const tokens = expandQuery(q);

  return tokens.some((t) => haystack.includes(t));
}

type SearchResult = {
  id: string;
  title: string;
  subtitle: string;
  link: string;
  text: string;
};

const Hero: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const [value, setValue] = useState<string>(params.get("q") ?? "");
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Sync external changes (e.g., back/forward nav)
    const q = params.get("q") ?? "";
    setValue(q);
  }, [params]);

  const searchPool = useMemo<SearchResult[]>(() => {
    const popular: SearchResult[] = popularTopics.map((t) => {
      const pointsText = t.points.map(nodeToText).join(" ");
      const text = `${t.title} ${t.summary} ${pointsText}`;

      return {
        id: t.id,
        title: t.title,
        subtitle: t.summary,
        link: `/help-center/articles/${t.id}`,
        text,
      };
    });

  const faqs: SearchResult[] = helpCategories.flatMap((cat) =>
      cat.items.map((item) => {
        const answerText = nodeToText(item.answer);
        const text = `${cat.title} ${cat.description} ${item.question} ${answerText}`;

        return {
          id: item.id,
          title: item.question,
          subtitle: cat.title,
          link: `/help-center/articles/${item.id}`,
          text,
        };
      })
    );

    return [...popular, ...faqs];
  }, []);

  /* Filter results based on input value */
  const results = useMemo<SearchResult[]>(() => {
    if (!value.trim()) return [];

    return searchPool
      .filter((r) => matchesQuery(r.text, value))
      .slice(0, 10);
  }, [value, searchPool]);

  /* Submit (keeps your original behaviour) */
  function submit(query?: string) {
    const q = (query ?? value).trim();

    // Update URL params
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (q) next.set("q", q);
      else next.delete("q");
      return next;
    });

    if (!q) return;

    const matched = searchPool.filter((r) => matchesQuery(r.text, q));

    if (matched.length === 1) {
      navigate(matched[0].link);
      return;
    }

    navigate(`/help-center?q=${encodeURIComponent(q)}`);

    setTimeout(() => {
      const el = document.getElementById("results");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 400);
  }

  return (
    <div className="relative w-full h-[70vh] flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: `url(${HeroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}>
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 max-w-5xl px-4">
        <h1 className="text-3xl sm:text-5xl font-bold mb-4">
          Welcome to the Envilon Help Center
        </h1>

        <p className="text-lg sm:text-xl mb-6">
          Find answer to common questions, learn how to use your eSIM, or get in touch with our support team
        </p>

        <form
          role="search"
          className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <div className="relative w-full">
            <div className="relative flex w-full items-center rounded-full border border-primary/15 bg-white/60 px-4 py-2 shadow-sm ring-primary/20 focus-within:ring-2">
              {/* left icon always */}
              <IoSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#59595c] pointer-events-none" />

              <input
                id="help-search"
                name="query"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  setHasSearched(true);
                }}
                onFocus={() => setIsInputFocused(true)}
                placeholder="Search topics like activation, devices, plans…"
                className="w-full pl-10 pr-10 py-2 bg-transparent text-[#59595c] focus:outline-none"
              />

              {/* clear button */}
              {value && (
                <button
                  type="button"
                  onClick={() => {
                    setValue("");
                    setHasSearched(false);
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#59595c] hover:opacity-80"
                  aria-label="Clear search"
                >
                  <IoClose className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* DROPDOWN */}
            {isInputFocused && value.trim() && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-in slide-in-from-top-2 duration-200">
                {results.length > 0 ? (
                  <div className="max-h-80 overflow-y-auto">
                    <div className="p-3 bg-gray-50 border-b border-gray-100">
                      <p className="text-sm text-gray-600 font-medium">
                        {results.length} result{results.length !== 1 ? "s" : ""} found
                      </p>
                    </div>

                    {results.map((r) => (
                      <div
                        key={r.id}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-b-0"
                        onMouseDown={(e) => e.preventDefault()} // prevents blur before click
                        onClick={() => {
                          setIsInputFocused(false);
                          submit(r.title); // OR submit(value) if you prefer
                          navigate(`/help-center/articles/${r.id}`);
                        }}
                      >
                        <div className="flex-1 min-w-0 text-left">
                          <h4 className="text-sm font-medium text-gray-900 truncate">
                            {r.title}
                          </h4>
                          <p className="text-xs text-gray-500 truncate">
                            {r.subtitle}
                          </p>
                        </div>

                        <IoSearch className="text-gray-400 w-4 h-4" />
                      </div>
                    ))}
                  </div>
                ) : hasSearched ? (
                  <div className="p-8 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IoSearch className="text-2xl text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No results found
                    </h3>
                    <p className="text-gray-600">
                      No topics match{" "}
                      <span className="font-semibold text-gray-900">
                        &ldquo;{value}&rdquo;
                      </span>
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Try adjusting your search terms
                    </p>
                  </div>
                ) : (
                  <div className="p-6 text-center text-sm text-gray-500">
                    Searching...
                  </div>
                )}
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default Hero