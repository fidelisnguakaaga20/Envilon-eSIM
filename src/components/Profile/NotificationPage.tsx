import React, { useEffect, useMemo, useRef, useState } from "react";
import { SubTitle } from "../ui/text";
import { Check, Trash2 } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { IoClose } from "react-icons/io5";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { useNotifications, type Notification } from "../../hooks/use-notifications";
import { Checkbox } from "../ui/checkbox";
import { CiSearch } from "react-icons/ci";

const NotificationPage: React.FC = () => {
  const {
    notifications,
    unreadCount,
    markAllAsRead,
    markAsRead,
    setNotifications,
  } = useNotifications();

  const [selectedNotifications, setSelectedNotifications] = useState<string[]>(
    []
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("all");

  const [isInputFocused, setIsInputFocused] = useState<boolean>(false);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const searchRef = useRef<HTMLDivElement | null>(null);

  // ✅ Filter notifications by search + tab
  const filteredNotifications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return notifications.filter((n) => {
      const searchable = `${n.title} ${n.description} ${n.type} ${n.time}`.toLowerCase();
      const matchesSearch = !q || searchable.includes(q);

      if (activeTab === "all") return matchesSearch;
      return matchesSearch && n.type === activeTab;
    });
  }, [notifications, searchQuery, activeTab]);

  // ✅ Dropdown shows a short list (first 8 results)
  const dropdownResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return filteredNotifications.slice(0, 8);
  }, [filteredNotifications, searchQuery]);

  const allSelected =
    filteredNotifications.length > 0 &&
    filteredNotifications.every((n) => selectedNotifications.includes(n.id));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedNotifications((prev) =>
        prev.filter((id) => !filteredNotifications.find((n) => n.id === id))
      );
    } else {
      setSelectedNotifications((prev) => [
        ...prev.filter((id) => !filteredNotifications.find((n) => n.id === id)),
        ...filteredNotifications.map((n) => n.id),
      ]);
    }
  };

  const toggleNotificationSelection = (id: string) => {
    setSelectedNotifications((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const clearSelected = () => {
    setNotifications((prev) =>
      prev.filter((n) => !selectedNotifications.includes(n.id))
    );
    setSelectedNotifications([]);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "usage":
        return "bg-orange/20 text-orange";
      case "plan":
        return "bg-teal/20 text-teal";
      case "payment":
        return "bg-green-500/20 text-green-500";
      case "security":
        return "bg-red-500/20 text-red-500";
      case "device":
        return "bg-blue-500/20 text-blue-500";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getBadgeStatus = (notification: Notification) => {
    if (notification.type === "usage")
      return { text: "ACTIVE", variant: "default" as const };
    if (notification.type === "security")
      return { text: "NEW", variant: "destructive" as const };
    return null;
  };

  // ✅ Close dropdown when clicking outside search
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsInputFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-10 px-5">
      <SubTitle className="text-xl sm:text-2xl font-semibold text-[#033043] dark:text-white mb-6">
        Notification
        {unreadCount > 0 && (
          <Badge
            variant="secondary"
            className="bg-orange-100 text-orange-800 border-orange-200 ml-3"
          >
            {unreadCount} Unread
          </Badge>
        )}
      </SubTitle>

      {/* Search + Actions */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-y-3.5 gap-x-2 mb-6 w-full">
        {/* ✅ Search input + dropdown */}
        <div ref={searchRef} className="relative w-full">
          <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

          <input
            id="search"
            type="text"
            placeholder="Search notifications..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setHasSearched(true);
            }}
            onFocus={() => setIsInputFocused(true)}
            className="w-full py-3 border border-gray-400 dark:border-white rounded-lg outline-none pl-12 pr-12 text-gray-900 dark:text-white placeholder:text-[#71717A] placeholder:dark:text-white focus:ring-2 focus:ring-white/30 transition-all duration-200"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setHasSearched(false);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
              aria-label="Clear search"
            >
              <IoClose className="text-xl" />
            </button>
          )}

          {/* DROPDOWN */}
          {isInputFocused && searchQuery.trim() && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#11232C] rounded-xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden z-50 animate-in slide-in-from-top-2 duration-200">
              {dropdownResults.length > 0 ? (
                <div className="max-h-80 overflow-y-auto">
                  <div className="p-3 bg-gray-50 dark:bg-white/5 border-b border-gray-100 dark:border-white/10">
                    <p className="text-sm text-gray-600 dark:text-white/70 font-medium">
                      {filteredNotifications.length} result
                      {filteredNotifications.length !== 1 ? "s" : ""} found
                    </p>
                  </div>

                  {dropdownResults.map((n) => (
                    <div
                      key={n.id}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer border-b border-gray-50 dark:border-white/5 last:border-b-0"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setIsInputFocused(false);
                        markAsRead(n.id);
                      }}
                    >
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-[#033043] dark:text-white truncate">
                          {n.title}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-white/60 truncate">
                          {n.description}
                        </p>
                      </div>

                      <CiSearch className="text-gray-500 dark:text-white/60" />
                    </div>
                  ))}
                </div>
              ) : hasSearched ? (
                <div className="p-8 text-center">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CiSearch className="text-2xl text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    No results found
                  </h3>
                  <p className="text-gray-600 dark:text-white/70">
                    No notifications match{" "}
                    <span className="font-semibold text-gray-900 dark:text-white">
                      &ldquo;{searchQuery}&rdquo;
                    </span>
                  </p>
                  <p className="text-sm text-gray-500 dark:text-white/50 mt-1">
                    Try adjusting your search terms
                  </p>
                </div>
              ) : (
                <div className="p-6 text-center text-sm text-gray-500 dark:text-white/60">
                  Searching...
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            onClick={markAllAsRead}
            className="text-[#033043CC] dark:text-white/60 hover:bg-gray-100"
          >
            <Check className="h-4 w-4 mr-2" />
            Mark all read
          </Button>

          <Button
            variant="ghost"
            onClick={clearSelected}
            disabled={selectedNotifications.length === 0}
            className="text-gray-700 dark:text-white/60 hover:bg-gray-100 disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear all selected
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4 mb-6 w-full">
        <TabsList className="grid w-full grid-cols-6 h-12 bg-[#16546933] dark:bg-[#11232C] p-1 rounded-sm gap-1 mb-3">
          {["all", "usage", "plan", "payment", "security", "device"].map((tab) => (
            <TabsTrigger
              key={tab}
              value={tab}
              className="data-[state=active]:bg-[#FFFFFF33] data-[state=active]:text-[#033043] text-[#033043CC] text-[12px] sm:text-sm"
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={activeTab} className="mt-3 border p-5 rounded-t-md">
          <div className="flex items-center gap-3 w-full bg-[#EB96531A] border border-[#144E5A] dark:border-[#7EC7CE] rounded-t-md p-2">
            <Checkbox checked={allSelected} onCheckedChange={toggleSelectAll} id="select-all" />
            <p className="text-sm font-medium text-black dark:text-white cursor-pointer">
              Select All
            </p>
          </div>

          {/* Notifications List */}
          <div>
            {filteredNotifications.map((notification) => {
              const Icon = notification.icon;
              const isSelected = selectedNotifications.includes(notification.id);
              const badge = getBadgeStatus(notification);

              return (
                <div
                  key={notification.id}
                  className="p-4 lg:p-6 bg-white dark:bg-transparent border border-[#E4E4E7] dark:border-[#BFD2D9] hover:bg-accent/50 transition-colors"
                >
                  <div className="flex flex-col lg:flex-row items-start justify-between gap-y-2.5">
                    <div className="flex items-start gap-3 flex-1">
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => toggleNotificationSelection(notification.id)}
                      />

                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${getTypeColor(
                          notification.type
                        )}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <SubTitle className="font-medium text-[#033043] dark:text-white">
                            {notification.title}
                          </SubTitle>

                          {!notification.read && badge && (
                            <Badge
                              variant="secondary"
                              className="bg-orange-100 text-orange-800 border-orange-200"
                            >
                              {badge.text}
                            </Badge>
                          )}
                        </div>

                        <p className="text-sm text-[#033043CC] dark:text-white/60 mb-2">
                          {notification.description}
                        </p>
                        <p className="text-xs text-[#033043CC] dark:text-white/60">
                          {notification.time}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          markAsRead(notification.id);
                        }}
                        className="text-[#033043CC] dark:text-white hover:bg-gray-100"
                      >
                        <Check className="h-4 w-4" />
                        Mark read
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setNotifications((prev) =>
                            prev.filter((n) => n.id !== notification.id)
                          );
                        }}
                        className="text-gray-500 hover:bg-gray-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default NotificationPage;
