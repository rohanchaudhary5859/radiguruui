import { useEffect } from 'react';
import { ArrowLeft, Heart, MessageCircle, UserPlus, Share2, CheckCheck } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { motion } from 'motion/react';

interface NotificationsScreenProps {
  onBack: () => void;
}

export function NotificationsScreen({ onBack }: NotificationsScreenProps) {
  const { notifications, unreadNotifications, refreshNotifications, markNotificationRead, markAllNotificationsRead } = useApp();

  useEffect(() => {
    refreshNotifications();
  }, []);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="w-5 h-5 text-red-500 fill-red-500" />;
      case 'comment':
        return <MessageCircle className="w-5 h-5 text-blue-500" />;
      case 'follow':
        return <UserPlus className="w-5 h-5 text-green-500" />;
      case 'share':
        return <Share2 className="w-5 h-5 text-purple-500" />;
      default:
        return <Heart className="w-5 h-5" />;
    }
  };

  const getNotificationMessage = (notif: any) => {
    switch (notif.type) {
      case 'like':
        return 'liked your post';
      case 'comment':
        return `commented: "${notif.comment}"`;
      case 'follow':
        return 'started following you';
      case 'share':
        return 'shared your post';
      default:
        return 'interacted with your content';
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-xl font-bold">Notifications</h1>
              {unreadNotifications > 0 && (
                <p className="text-sm text-muted-foreground">
                  {unreadNotifications} unread
                </p>
              )}
            </div>
          </div>
          {unreadNotifications > 0 && (
            <button
              onClick={markAllNotificationsRead}
              className="flex items-center gap-2 px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
            >
              <CheckCheck className="w-4 h-4" />
              Mark all read
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="max-w-2xl mx-auto p-4">
        {notifications.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full flex items-center justify-center">
              <Heart className="w-12 h-12 text-blue-500" />
            </div>
            <h2 className="text-2xl font-bold mb-2">No notifications yet</h2>
            <p className="text-muted-foreground">
              When someone likes or comments on your posts,<br />you'll see them here
            </p>
          </motion.div>
        ) : (
          <div className="space-y-2">
            {notifications.map((notif, index) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => !notif.read && markNotificationRead(notif.id)}
                className={`flex items-start gap-4 p-4 rounded-2xl transition-all cursor-pointer ${
                  notif.read
                    ? 'bg-white hover:bg-slate-50'
                    : 'bg-blue-50 hover:bg-blue-100 border-2 border-blue-200'
                }`}
              >
                {/* Avatar */}
                <div className="relative">
                  <img
                    src={notif.fromUser?.avatar}
                    alt={notif.fromUser?.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-lg">
                    {getNotificationIcon(notif.type)}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-semibold">{notif.fromUser?.name}</span>
                    {' '}
                    <span className="text-muted-foreground">
                      {getNotificationMessage(notif)}
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatTime(notif.createdAt)}
                  </p>
                </div>

                {/* Unread Indicator */}
                {!notif.read && (
                  <div className="w-3 h-3 bg-blue-600 rounded-full flex-shrink-0 mt-2" />
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
