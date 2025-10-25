import React, { useEffect, useMemo, useState } from 'react'
import HeroBg from '../../assets/HeroBg.jpg'
import { useNavigate, useSearchParams } from 'react-router-dom';
import { IoClose, IoSearch } from 'react-icons/io5';
import { popularTopics } from '../../data';


const Hero = () => {
  const [params, setParams] = useSearchParams();
  const [value, setValue] = useState<string>(params.get("q") ?? "");
  const navigate = useNavigate();

  useEffect(() => {
    // Sync external changes (e.g., back/forward nav)
    const q = params.get("q") ?? "";
    setValue(q);
  }, [params]);

  const matches = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return [];
    return popularTopics.filter((t) =>
      [t.title, t.summary, ...t.points].some((s) =>
        typeof s === "string" && s.toLowerCase().includes(q)
      )
    );
  }, [value]);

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

    if (matches.length === 1) {
      // ✅ If one exact match, go to article
      navigate(`/help-center/articles/${matches[0].id}`);
    } else {
      // ✅ Otherwise, go to help center with query
      navigate(`/help-center?q=${encodeURIComponent(q)}`);

      // ✅ Smooth scroll to results section
      setTimeout(() => {
        const el = document.getElementById("results");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 400); // small delay so page navigation finishes first
    }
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
          <div className="relative flex w-full items-center rounded-full border border-primary/15 bg-white/60 px-4 py-2 shadow-sm ring-primary/20 focus-within:ring-2">
            <input
              id="help-search"
              name="query"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Search topics like activation, devices, plans…"
              className="w-full pl-10 pr-10 py-2 bg-transparent text-[#59595c] dark:border-white focus:outline-none"
            />

            {value ? (
              <IoClose
                onClick={() => setValue("")}
                className="absolute top-5 right-3 w-5 h-5 text-[#59595c] cursor-pointer duration-200"
              />
            ) : (
              <IoSearch
                className="absolute top-5 left-3 w-5 h-5 text-[#59595c] pointer-events-none"
              />
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default Hero