import React, { useState } from 'react';
import { SubTitle } from '../ui/text';
import { Check, Trash2 } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { IoClose, IoSearch } from 'react-icons/io5';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { useNotifications, type Notification } from '../../hooks/use-notifications';
import { Checkbox } from '../ui/checkbox';

const NotificationPage = () => {
  const { notifications, unreadCount, markAllAsRead, markAsRead, setNotifications } = useNotifications();
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch =
      notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notification.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === "all") return matchesSearch;
    return matchesSearch && notification.type === activeTab;
  });

  const allSelected =
    filteredNotifications.length > 0 &&
    filteredNotifications.every(n => selectedNotifications.includes(n.id));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedNotifications(prev =>
        prev.filter(id => !filteredNotifications.find(n => n.id === id))
      );
    } else {
      setSelectedNotifications(prev => [
        ...prev.filter(id => !filteredNotifications.find(n => n.id === id)),
        ...filteredNotifications.map(n => n.id),
      ]);
    }
  };

  const toggleNotificationSelection = (id: string) => {
    setSelectedNotifications(prev =>
      prev.includes(id)
        ? prev.filter(notifId => notifId !== id)
        : [...prev, id]
    );
  };

  const clearSelected = () => {
    setNotifications(prev => prev.filter(n => !selectedNotifications.includes(n.id)));
    setSelectedNotifications([]);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'usage':
        return 'bg-orange/20 text-orange';
      case 'plan':
        return 'bg-teal/20 text-teal';
      case 'payment':
        return 'bg-green-500/20 text-green-500';
      case 'security':
        return 'bg-red-500/20 text-red-500';
      case 'device':
        return 'bg-blue-500/20 text-blue-500';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getBadgeStatus = (notification: Notification) => {
    if (notification.type === 'usage') return { text: 'ACTIVE', variant: 'default' as const };
    if (notification.type === 'security') return { text: 'NEW', variant: 'destructive' as const };
    return null;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-10 px-5">
      <SubTitle className="text-xl sm:text-2xl font-semibold text-black dark:text-white mb-6">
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
      <div className="flex flex-col md:flex-row items-center justify-between gap-y-3.5 mb-6 w-full">
        <div className="relative w-full">
          {searchQuery ? (
            <IoClose
              onClick={() => setSearchQuery("")}
              className="absolute top-2.5 left-3 w-6 h-6 text-[#71717A] cursor-pointer duration-200"
            />
          ) : (
            <IoSearch className="absolute top-2.5 left-3 w-6 h-6 text-[#71717A]" />
          )}
          <input
            id="search"
            name="search"
            placeholder="Search"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="bg-white/70 dark:bg-transparent border border-[#144E5A] dark:border-[#7EC7CE] w-full py-3 px-12 rounded-sm text-lg placeholder:text-base placeholder:text-[#71717A] sm:text-sm"
          />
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
          {["all", "usage", "plan", "payment", "security", "device"].map(tab => (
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
            <Checkbox
              checked={allSelected}
              onCheckedChange={toggleSelectAll}
              id="select-all"
            />

            <p
              className="text-sm font-medium text-black dark:text-white cursor-pointer"
            >
              Select All
            </p>
          </div>

{/* {`p-4 lg:p-6 border transition-colors cursor-pointer ${selectedNotifications.includes(notification.id)
                      ? 'bg-blue-50 border-blue-200'
                      : 'bg-white dark:bg-transparent border-[#E4E4E7] dark:border-[#BFD2D9] hover:bg-gray-50'
                    }`}
                  onClick={() => toggleNotificationSelection(notification.id)} */}
          {/* Notifications List */}
          <div>
            {filteredNotifications.map(notification => {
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

                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getTypeColor(notification.type)}`}>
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
                        onClick={e => {
                          e.stopPropagation();
                          markAsRead(notification.id);
                        }}
                        className="text-gray-500 hover:bg-gray-100"
                      >
                        <Check className="h-4 w-4" />
                        Mark read
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={e => {
                          e.stopPropagation();
                          setNotifications(prev => prev.filter(n => n.id !== notification.id));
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
