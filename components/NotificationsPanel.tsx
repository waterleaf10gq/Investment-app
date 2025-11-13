
import React from 'react';
import type { Notification } from '../types';
import { BellIcon } from './icons/Icons';

interface NotificationsPanelProps {
  isOpen: boolean;
  notifications: Notification[];
  onClose: () => void;
  onMarkAllAsRead: () => void;
}

const timeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + "y ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + "m ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + "d ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + "h ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + "m ago";
    return Math.floor(seconds) + "s ago";
};

const NotificationItem: React.FC<{ notification: Notification }> = ({ notification }) => (
    <div className="flex items-start gap-3 p-3 hover:bg-neutral-100 dark:hover:bg-neutral-700/50 rounded-lg">
        {!notification.read && <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>}
        <div className={notification.read ? 'ml-5' : ''}>
            <p className="font-semibold text-sm text-neutral-800 dark:text-neutral-100">{notification.title}</p>
            <p className="text-sm text-neutral-600 dark:text-neutral-300">{notification.message}</p>
            <p className="text-xs text-neutral-400 mt-1">{timeAgo(notification.timestamp)}</p>
        </div>
    </div>
);

export const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ isOpen, notifications, onClose, onMarkAllAsRead }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute top-14 right-0 w-80 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow-lg z-50">
        <div className="flex justify-between items-center p-4 border-b border-neutral-200 dark:border-neutral-700">
            <h3 className="font-bold text-neutral-900 dark:text-neutral-100">Notifications</h3>
            <button onClick={onMarkAllAsRead} className="text-sm font-semibold text-primary hover:underline">Mark all as read</button>
        </div>
        <div className="max-h-96 overflow-y-auto p-2">
            {notifications.length > 0 ? (
                notifications.map(notif => <NotificationItem key={notif.id} notification={notif} />)
            ) : (
                <div className="text-center py-12 px-4">
                    <BellIcon className="w-12 h-12 text-neutral-300 dark:text-neutral-600 mx-auto mb-2"/>
                    <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">No new notifications</p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">You're all caught up.</p>
                </div>
            )}
        </div>
    </div>
  );
};
