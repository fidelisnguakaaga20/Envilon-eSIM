import React, { useState } from 'react'
import { useNotifications } from "../hooks/use-notifications";
import { useNavigate, useParams } from "react-router-dom";
import { DropdownMenu, DropdownMenuContent, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { SubTitle } from "./ui/text";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import Notification from "./icon/Notification";

const NotificationDropdown = () => {
  const { recentNotifications, unreadCount, markAllAsRead } = useNotifications();
  const navigate = useNavigate();
  const { userId } = useParams<{ userId: string }>();
  const [open, setOpen] = useState(false);

    const handleViewAll = () => {
    setOpen(false);
    navigate(`/profile/${userId}/notification`);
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
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      {/* Trigger */}
      <DropdownMenuTrigger asChild>
        <button className="relative flex items-center justify-center">
          <Notification className="w-6 h-6" />
          {unreadCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-1 md:top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs"
              >
                {unreadCount}
              </Badge>
            )}
        </button>
      </DropdownMenuTrigger>

      {/* Content */}
      <DropdownMenuContent
        align="center"
        className="w-[22rem] md:w-96 bg-white dark:bg-[#141B24] border border-border rounded-lg shadow-lg mx-2"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <SubTitle className="font-semibold text-sm text-[#033043] dark:text-white">
              Notification
            </SubTitle>
            {unreadCount > 0 && (
              <Badge variant="secondary" className="h-5 px-2 text-xs">
                {unreadCount}
              </Badge>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={markAllAsRead}
            className="text-xs text-[#033043CC] dark:text-white/60 h-auto p-1"
          >
            Mark all read
          </Button>
        </div>

        {/* List */}
        <div className="max-h-96 overflow-y-auto scrollbar-none">
          {recentNotifications.map((notification) => {
            const Icon = notification.icon;

            return (
              <div
                key={notification.id}
                className="py-4 px-2 md:px-4 hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-start gap-2">
                  {/* Icon */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${getTypeColor(
                      notification.type
                    )}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-[#033043] dark:text-white leading-none">
                        {notification.title}
                      </p>
                      <span className="text-xs text-[#033043CC] dark:text-white/60">
                        {notification.time}
                      </span>
                    </div>
                    <p className="text-xs text-[#033043CC] dark:text-white/60 leading-relaxed">
                      {notification.description}
                    </p>

                    {/* Unread indicator */}
                    {!notification.read && (
                      <div className="w-2 h-2 bg-teal rounded-full mt-2" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <DropdownMenuSeparator />

        {/* Footer */}
        <div className="p-3 border-t border-border">
          <Button
            variant="ghost"
            className="w-full text-xs text-[#033043] dark:text-white h-8"
            onClick={handleViewAll}
          >
            View All
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NotificationDropdown;
