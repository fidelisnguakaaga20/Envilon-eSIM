import React, { useState } from 'react'
import { DESTINATIONS } from '../../hooks/destination';
import Container from '../../layouts/Container';
import { ChevronDown } from 'lucide-react';
import { IoClose, IoSearch } from 'react-icons/io5';
import { Link } from 'react-router-dom';
import Location from '../icon/Location';
import Star from '../icon/Star';
import Wifi from '../icon/Wifi';

const ITEMS_PER_PAGE = 9;

const DestinationPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [activeFilter, setActiveFilter] = useState("Single Country");
  const [currentPage, setCurrentPage] = useState(1);

  // Map filter names to destination types
  const getDestinationTypeFromFilter = (filter: string) => {
    if (filter === "Single Country") return "single-country";
    if (filter === "Region eSIM") return "region";
    if (filter === "Global eSIM") return "global";
    return "single-country";
  };

  const filteredDestinations = DESTINATIONS.filter((dest) => {
    const matchesType = dest.type === getDestinationTypeFromFilter(activeFilter);
    const matchesSearch = dest.country
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  const totalPages = Math.ceil(filteredDestinations.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedDestinations = filteredDestinations.slice(startIndex, endIndex);

  return (
    <Container className="pt-14 md:pt-22 pb-10 px-4 lg:px-6">
      <div className="flex flex-row items-center gap-4 mb-8 max-w-[700px] mx-auto">
        <div className="flex-1 w-full relative">
          <input
            type="text"
            placeholder="Search for your destination"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); // Reset to first page when searching
            }}
            className="w-full pl-10 pr-4 py-3 text-[#59595c] dark:text-white border dark:border-white rounded-2xl focus:outline-none"
          />
          {searchTerm ? (
            <IoClose
              onClick={() => setSearchTerm("")}
              className="absolute top-4 right-3 w-5 h-5 text-[#59595c] dark:text-white cursor-pointer duration-200"
            />
          ) : (
            <IoSearch
              className="absolute top-4 left-3 w-5 h-5 text-[#59595c] dark:text-white pointer-events-none"
            />
          )}
        </div>

        <button className="flex items-center gap-2 p-3 border dark:border-white rounded-2xl text-sm font-medium hover:bg-gray-50 transition">
          {currency}
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      <div className="flex justify-center items-center overflow-x-auto pb-2 ">
        {["Single Country", "Region eSIM", "Global eSIM"].map((filter) => (
          <button
            key={filter}
            onClick={() => {
              setActiveFilter(filter);
              setCurrentPage(1); // Reset to first page when filter changes
            }}
            className={`px-4 py-2 text-[#033043] dark:text-white hover:text-[#033043B2] hover:dark:text-[#E8E2D9] text-sm md:text-base font-medium border-b border-b-[#9CC5CA4D] whitespace-nowrap transition ${activeFilter === filter
              ? "border-b border-b-orange-500 text-[#033043B2] dark:text-[#E8E2D9]"
              : "text-[#033043B2] dark:text-[#E8E2D9]"
              }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="px-4 py-12 ">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {paginatedDestinations.map((dest) => (
              <Link
                key={dest.id}
                to={`/destination/${dest.slug}`}
                className="group border border-border rounded-lg overflow-hidden hover:shadow-lg transition"
              >
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={dest.flag}
                      alt={`${dest.country} flag`}
                      className="w-8 h-8 mb-2 object-contain"
                    />
                    <div>
                      <h3 className="font-bold text-lg text-foreground">
                        {dest.country}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {dest.region}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1 text-[#033043B2] dark:text-[#E8E2D9]">
                      <Wifi className="w-5 h-5" />
                      {dest.networks} Networks
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-[#E27E36] text-[#E27E36]" />
                      <span className="text-foreground font-medium">
                        {dest.rating}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="">
                    <p className="text-sm text-muted-foreground">Starting From</p>
                    <p className="text-2xl font-bold text-foreground">
                      ${dest.price.toFixed(2)}
                    </p>
                  </div>

                  <button className="bg-[#E27E36] text-white py-2 px-6 rounded-lg font-medium hover:bg-[#c45e15] transition group-hover:bg-[#c45e15]">
                    View plans
                  </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-border rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    currentPage === page
                      ? "bg-[#E27E36] text-white"
                      : "border border-border"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-border rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </Container>
  )
}

export default DestinationPage