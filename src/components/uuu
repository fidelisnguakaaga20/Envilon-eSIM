import React, { useEffect, useRef, useState } from 'react'
import { SubText, SubTitle } from '../ui/text'
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { BsChevronDown } from 'react-icons/bs';
import { Download } from 'lucide-react';
import Phone from '../icon/Phone';
import { Popover, PopoverTrigger, PopoverContent } from "../ui/popover";
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose } from "../ui/drawer";
import { Button } from "../ui/button";
import Warning from '../icon/Warning';

const OverviewPage = () => {
  const user = useSelector((state: RootState) => state.user);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [chartType, setChartType] = useState<'daily' | 'weekly' | 'quarterly'>('daily');


  const currentPlan = {
    name: "France 5GB Plan",
    dataRemaining: "2.5GB",
    expiry: "July 18, 2025",
    device: "iPhone 14",
    dailyUsage: [
      { label: "Mon", usage: 70 },
      { label: "Tue", usage: 15 },
      { label: "Wed", usage: 100 },
      { label: "Thu", usage: 35 },
      { label: "Fri", usage: 25 },
      { label: "Sat", usage: 75 },
      { label: "Sun", usage: 30 },
    ],
    weeklyUsage: [
      { label: "Week 1", usage: 50 },
      { label: "Week 2", usage: 15 },
      { label: "Week 3", usage: 100 },
      { label: "Week 4", usage: 25 }
    ],
    quarterlyUsage: [
      { label: "Q1", usage: 70 },
      { label: "Q2", usage: 15 },
      { label: "Q3", usage: 100 },
      { label: "Q4", usage: 45 }
    ]
  };

  const usageData =
    chartType === "daily"
      ? currentPlan.dailyUsage
      : chartType === "weekly"
        ? currentPlan.weeklyUsage
        : currentPlan.quarterlyUsage;

  const chartLabel =
    chartType === "daily"
      ? "Daily Use"
      : chartType === "weekly"
        ? "Weekly Use"
        : "Quarterly Use";

  const handleSelect = (type: "daily" | "weekly" | "quarterly") => {
    setChartType(type);
    setIsDropdownOpen(false);
  };

  const stats = [
    { label: "Active plan", value: "1", icon: Phone },
    { label: "Total Order", value: "6", icon: Phone },
    { label: "Device", value: "2", icon: Phone }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-14 px-5">
      <div className="space-y-2.5">
        <SubTitle className="text-3xl font-bold text-[#033043] dark:text-white mb-2">Welcome, {`${user.firstName}`.trim() || 'Guest'}</SubTitle>
        <SubText className="text-[#033043CC] dark:text-[#E8E2D9]">Here's a quick look at your eSIM activity and account</SubText>
      </div>

      <div className="flex flex-col lg:flex-row xl:justify-between gap-3">
        <div className="bg-white dark:bg-transparent rounded-lg border border-gray-200 dark:border-[#BFD2D9] py-8 px-6 w-full xl:w-[70%]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[#033043CC] dark:text-[#E8E2D9]">Your current plan</p>

            <p className="text-sm bg-[#EB9653] text-white py-1 px-3 border border-[#BFD2D9] rounded-full">
              Active
            </p>
          </div>

          <div className="flex gap-1 mt-3">
            <Phone className="text-[#033043] dark:text-white w-6 h-6" />

            <SubTitle className="text-xl md:text-2xl font-semibold text-[#033043] dark:text-white">
              {currentPlan.name}
            </SubTitle>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 mt-8">
            <div className="flex-1">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <p className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Data Remaining:</p>
                  <p className="text-sm bg-[#EB9653] py-1 px-3 border border-[#BFD2D9] rounded-full text-white">{currentPlan.dataRemaining}</p>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Expiry:</span>
                  <span className="text-sm font-medium text-[#033043] dark:text-white">{currentPlan.expiry}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Device:</span>
                  <span className="text-sm font-medium text-[#033043] dark:text-white">{currentPlan.device}</span>
                </div>
              </div>

              {/* Actions: Popover (desktop) + Drawer (mobile) */}
              <div className="mt-6">
                {/* Desktop: Popover */}
                <div className="hidden lg:flex gap-3 relative">
                  {/* View Details */}
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="secondary"
                        className="px-4 py-2 bg-[#E27E36] text-white rounded-lg text-sm font-normal hover:bg-orange-400 transition-colors"
                      >
                        View Details
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[35rem] max-w-[90vw] bg-white dark:bg-[#2D3748] py-10">
                      <SubTitle className="font-semibold text-2xl mb-2 text-[#033043] dark:text-white">View Details</SubTitle>

                      <p className="text-base text-[#033043CC] dark:text-[#E8E2D9]">
                        Complete information for your France 5GB Plan
                      </p>

                      <div className="bg-[#9CC5CA4D] dark:bg-[#2D465380] border border-[#EB96531A] dark:border-[#7EC7CE] rounded-lg py-4 px-3 mt-8">
                        <div className="flex items-end justify-end">
                          <p className="text-sm bg-[#EB9653] text-white py-1 px-3 border border-[#BFD2D9] rounded-full">
                            Active
                          </p>
                        </div>

                        <div className="flex items-center justify-between my-3">
                          <p className="text-[#033043CC] dark:text-[#E8E2D9] text-sm">
                            Data Usage
                          </p>

                          <p className="text-[#033043CC] dark:text-[#E8E2D9] text-sm">
                            2.7GB / 5GB used
                          </p>
                        </div>

                        <div className="relative w-full h-[12px] bg-[#D9D9D9] rounded-lg overflow-hidden">
                          <span
                            className="absolute bottom-0 left-0 w-[50%] h-[12px] bg-[#2D4653] rounded-lg shadow-xl transition-all duration-300"
                          ></span>
                        </div>

                        <p className="text-[#033043CC] dark:text-[#E8E2D9] text-sm mt-3">
                          2.3gb remaining
                        </p>
                      </div>

                      <div className="border-y border-y-[#E4E4E7] mt-8 py-8">
                        <div className="flex items-center gap-8">
                          <div className="flex-1">
                            <SubText className="font-semibold text-[#033043] dark:text-white">
                              Plan Information
                            </SubText>

                            <div className="space-y-3 mt-3">
                              <div className="flex justify-between">
                                <p className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Plan Type:</p>

                                <p className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">France 5GB</p>
                              </div>

                              <div className="flex justify-between">
                                <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Activation Date:</span>

                                <span className="text-sm text-[#033043] dark:text-white">June 18, 2025</span>
                              </div>

                              <div className="flex justify-between">
                                <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Expiry Date:</span>
                                <span className="text-sm text-[#033043] dark:text-white">July 18, 2025</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex-1">
                            <SubText className="font-semibold text-[#033043] dark:text-white">
                              Device Information
                            </SubText>

                            <div className="space-y-3 mt-3">
                              <div className="flex justify-between">
                                <p className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Device:</p>
                                <p className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">iPhone 14</p>
                              </div>

                              <div className="flex justify-between">
                                <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Network:</span>
                                <span className="text-sm text-[#033043] dark:text-white">Orange France</span>
                              </div>

                              <div className="flex justify-between">
                                <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Signal Strength:</span>
                                <span className="text-sm text-[#033043] dark:text-white">Excellent</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 flex flex-col items-center gap-4">
                          <SubTitle className="font-semibold text-xl mb-2 text-[#033043] dark:text-[#E8E2D9] text-center">
                            Scan this QR code with your device to install the eSIM profile.
                          </SubTitle>

                          <div className="w-32 h-32 bg-gray-200 rounded-lg mb-3"></div>

                          <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 text-sm text-primary font-medium border border-[#E4E4E7] p-3 hover:text-primary/80 transition-colors">
                              <Download className="w-4 h-4" />
                              Download QR
                            </button>

                            <button className="flex items-center gap-2 text-sm text-primary font-medium border border-[#E4E4E7] p-3 hover:text-primary/80 transition-colors">
                              <Download className="w-4 h-4" />
                              Share QR
                            </button>
                          </div>

                          <p className="text-base text-[#033043CC] dark:text-[#E8E2D9]">
                            Keep this QR code secure. Anyone with access can use your eSIM.
                          </p>
                        </div>

                      </div>

                      <div className="mt-5 w-full">
                        <Button className="px-5 py-1 text-sm bg-transparent border border-[#E4E4E7] text-white font-normal w-full">
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                      </div>
                    </PopoverContent>
                  </Popover>

                  {/* Deactivate */}
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="px-4 py-2 bg-transparent text-[#033043] dark:text-white border border-[#E4E4E7] rounded-lg text-sm font-normal hover:bg-gray-200"
                      >
                        Deactivate
                      </Button>
                    </PopoverTrigger>

                    <PopoverContent className="w-[30rem] max-w-[90vw] bg-white dark:bg-[#2D3748]">
                      <div className="flex gap-2 items-center mb-2">
                        <Warning className="w-5 h-5" />

                        <SubTitle className="font-semibold text-2xl mb-1 text-[#033043] dark:text-white">Deactivate eSIM Plan</SubTitle>
                      </div>

                      <p className="text-base text-[#033043CC] dark:text-[#E8E2D9]">
                        Are you sure you want to deactivate this plan?
                      </p>

                      <div className="border border-[#000000] dark:border-[#E8E2D9] rounded-lg p-3 mt-5">
                        <div className="flex gap-2 items-center">
                          <Warning className="w-5 h-5" />

                          <p className="text-[#033043] dark:text-white text-lg font-medium">Important:</p>
                        </div>

                        <ul className="mt-2 list-disc list-inside space-y-1.5 text-black dark:text-[#E8E2D9]">
                          <li>
                            You will lose access to mobile data immediately
                          </li>

                          <li>
                            Remaining data (45gb) will be forfeited
                          </li>

                          <li>
                            This action cannot be undone
                          </li>

                          <li>
                            You can download your QR code now as backup
                          </li>
                        </ul>
                      </div>

                      <div className="mt-5 flex justify-end gap-2">
                        <Button variant="outline" className="px-5 py-1 text-sm font-normal">
                          Cancel
                        </Button>

                        <Button className="px-5 py-1 text-sm bg-red-600 hover:bg-red-500 text-white font-normal">
                          Deactivate
                        </Button>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Mobile: Drawer */}
                <div className="flex lg:hidden gap-3">
                  {/* View Details Drawer */}
                  <Drawer>
                    <DrawerTrigger asChild>
                      <Button
                        variant="secondary"
                        className="px-4 py-2 bg-[#E27E36] text-white rounded-lg text-sm font-normal hover:bg-orange-400 transition-colors"
                      >
                        View Details
                      </Button>
                    </DrawerTrigger>
                    <DrawerContent className="bg-white dark:bg-[#2D3748] py-10">
                      <DrawerHeader>
                        <DrawerTitle className="font-semibold text-2xl mb-2 text-[#033043] dark:text-white">View Details</DrawerTitle>
                        <DrawerDescription className="text-base text-[#033043CC] dark:text-[#E8E2D9]">Complete information for your France 5GB Plan</DrawerDescription>
                      </DrawerHeader>
                      <div className="px-6 pb-4">
                        <div className="bg-[#9CC5CA4D] dark:bg-[#2D465380] border border-[#EB96531A] dark:border-[#7EC7CE] rounded-lg py-4 px-3 mt-8">
                          <div className="flex items-end justify-end">
                            <p className="text-sm bg-[#EB9653] text-white py-1 px-3 border border-[#BFD2D9] rounded-full">
                              Active
                            </p>
                          </div>

                          <div className="flex items-center justify-between my-3">
                            <p className="text-[#033043CC] dark:text-[#E8E2D9] text-sm">
                              Data Usage
                            </p>

                            <p className="text-[#033043CC] dark:text-[#E8E2D9] text-sm">
                              2.7GB / 5GB used
                            </p>
                          </div>

                          <div className="relative w-full h-[12px] bg-[#D9D9D9] rounded-lg overflow-hidden">
                            <span
                              className="absolute bottom-0 left-0 w-[50%] h-[12px] bg-[#2D4653] rounded-lg shadow-xl transition-all duration-300"
                            ></span>
                          </div>

                          <p className="text-[#033043CC] dark:text-[#E8E2D9] text-sm mt-3">
                            2.3gb remaining
                          </p>
                        </div>

                        <div className="border-y border-y-[#E4E4E7] mt-8 py-8">
                          <div className="flex flex-col md:flex-row md:items-center gap-8">
                            <div className="flex-1">
                              <SubText className="font-semibold text-[#033043] dark:text-white">
                                Plan Information
                              </SubText>

                              <div className="space-y-3 mt-3">
                                <div className="flex justify-between">
                                  <p className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Plan Type:</p>

                                  <p className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">France 5GB</p>
                                </div>

                                <div className="flex justify-between">
                                  <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Activation Date:</span>

                                  <span className="text-sm text-[#033043] dark:text-white">June 18, 2025</span>
                                </div>

                                <div className="flex justify-between">
                                  <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Expiry Date:</span>
                                  <span className="text-sm text-[#033043] dark:text-white">July 18, 2025</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex-1">
                              <SubText className="font-semibold text-[#033043] dark:text-white">
                                Device Information
                              </SubText>

                              <div className="space-y-3 mt-3">
                                <div className="flex justify-between">
                                  <p className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Device:</p>
                                  <p className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">iPhone 14</p>
                                </div>

                                <div className="flex justify-between">
                                  <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Network:</span>
                                  <span className="text-sm text-[#033043] dark:text-white">Orange France</span>
                                </div>

                                <div className="flex justify-between">
                                  <span className="text-sm text-[#033043CC] dark:text-[#E8E2D9]">Signal Strength:</span>
                                  <span className="text-sm text-[#033043] dark:text-white">Excellent</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-5 w-full">
                          <Button className="px-5 py-1 text-sm bg-transparent border border-[#E4E4E7] text-white font-normal w-full">
                            <Download className="w-4 h-4" />
                            Download
                          </Button>
                        </div>
                      </div>
                      <DrawerFooter>
                        <DrawerClose asChild>
                          <Button variant="outline">Close</Button>
                        </DrawerClose>
                      </DrawerFooter>
                    </DrawerContent>
                  </Drawer>

                  {/* Deactivate Drawer */}
                  <Drawer>
                    <DrawerTrigger asChild>
                      <Button
                        variant="outline"
                        className="px-4 py-2 bg-transparent text-[#033043] dark:text-white border border-[#E4E4E7] rounded-lg text-sm font-normal hover:bg-gray-200"
                      >
                        Deactivate
                      </Button>
                    </DrawerTrigger>
                    <DrawerContent className="bg-white dark:bg-[#2D3748] py-10">
                      <DrawerHeader>
                        <DrawerTitle>
                          <div className="flex gap-2 items-center mb-2">
                            <Warning className="w-5 h-5" />

                            <SubTitle className="font-semibold text-2xl mb-1 text-[#033043] dark:text-white">Deactivate eSIM Plan</SubTitle>
                          </div>
                        </DrawerTitle>
                        <DrawerDescription className="text-base text-[#033043CC] dark:text-[#E8E2D9]">
                          Are you sure you want to deactivate this plan?
                        </DrawerDescription>
                      </DrawerHeader>
                      <div className="border border-[#000000] dark:border-[#E8E2D9] rounded-lg p-3 mt-5 mx-5">
                        <div className="flex gap-2 items-center">
                          <Warning className="w-5 h-5" />

                          <p className="text-[#033043] dark:text-white text-lg font-medium">Important:</p>
                        </div>

                        <ul className="mt-2 list-disc list-inside space-y-1.5 text-black dark:text-[#E8E2D9]">
                          <li>
                            You will lose access to mobile data immediately
                          </li>

                          <li>
                            Remaining data (45gb) will be forfeited
                          </li>

                          <li>
                            This action cannot be undone
                          </li>

                          <li>
                            You can download your QR code now as backup
                          </li>
                        </ul>
                      </div>
                      <DrawerFooter className="mt-5 flex flex-col md:flex-row justify-center gap-2">
                        <DrawerClose asChild>
                          <Button variant="outline" className="px-5 py-1 text-sm font-normal">
                            Cancel
                          </Button>
                        </DrawerClose>
                        <Button className="px-5 py-1 text-sm bg-red-600 hover:bg-red-500 text-white font-normal">
                          Deactivate
                        </Button>
                      </DrawerFooter>
                    </DrawerContent>
                  </Drawer>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 relative">
                  <p className="font-semibold text-base">Sort:</p>

                  <div
                    className="flex items-center gap-2 text-black text-sm border border-gray-400 cursor-pointer py-1 px-3 rounded-2xl"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  >
                    <p>
                      {chartType === "daily"
                        ? "Daily"
                        : chartType === "weekly"
                          ? "Weekly"
                          : "Quarterly"}
                    </p>
                    <BsChevronDown />
                  </div>

                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-32 bg-white border border-gray-300 rounded-md shadow-lg z-10">
                      <div
                        onClick={() => handleSelect("daily")}
                        className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                      >
                        Daily
                      </div>
                      <div
                        onClick={() => handleSelect("weekly")}
                        className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                      >
                        Weekly
                      </div>
                      <div
                        onClick={() => handleSelect("quarterly")}
                        className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                      >
                        Quarterly
                      </div>
                    </div>
                  )}
                </div>


                <div>
                  <SubTitle>{chartLabel}</SubTitle>

                  <p className="text-sm text-gray-600">
                    {usageData[1]?.label}: {usageData[1]?.usage}mb
                  </p>
                </div>
              </div>

              {/* Chart */}
              <div className="flex items-end justify-end gap-4 w-full mt-6">
                {usageData.map((item, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="relative w-[12px] h-20 bg-[#E9E3D5] rounded-lg overflow-hidden">
                      <span
                        className="absolute bottom-0 left-0 w-full bg-[#F1A76B] rounded-lg shadow-xl transition-all duration-300"
                        style={{ height: `${item.usage}%` }}
                      ></span>
                    </div>
                    <p className="text-xs mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="w-[20%] hidden lg:flex flex-col items-center">
          <h4 className="text-base font-medium text-black dark:text-white mb-3">eSIM QR Code</h4>
          <div className="w-32 h-32 bg-gray-200 rounded-lg mb-3"></div>
          <button className="flex items-center gap-2 text-sm text-primary font-medium hover:text-primary/80 transition-colors">
            <Download className="w-4 h-4" />
            Download QR
          </button>
        </div>
      </div>

      {/* Add Plan Button */}
      <div className="flex justify-center bg-[#EB96531A] p-5 rounded-lg">
        <button className="px-6 py-3 bg-[#E27E36] text-black rounded-lg font-medium hover:bg-orange-500 transition-colors">
          Add Plan
        </button>
      </div>

      <div className="w-full lg:hidden">
        <div className="flex items-center gap-4 border border-[#E4E4E7] p-4">
          <div className="w-32 h-32 bg-gray-200 rounded-lg mb-3"></div>

        <div>
          <h4 className="text-xl font-medium text-black dark:text-white mb-3">eSIM QR Code</h4>
          <button className="flex items-center gap-2 border border-[#E4E4E7] py-2 px-4 text-sm font-normal hover:bg-gray-200 transition-colors">
            <Download className="w-4 h-4" />
            Download QR
          </button>
        </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-6 pt-3">
        {stats.map((stat, index) => (
          <div key={index} className="bg-transparent rounded-lg border border-gray-200 p-4 flex gap-3">
            <div className="bg-[#9CC5CA33] p-3 rounded-full hidden lg:block">
              <stat.icon className="w-8 h-8 text-[#144E5A] dark:text-[#7EC7CE]" />
            </div>

            <div>
              <div className="text-sm lg:text-base text-black dark:text-white font-medium">{stat.label}</div>

              <div className="text-base text-black dark:text-white font-semibold">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OverviewPage;

