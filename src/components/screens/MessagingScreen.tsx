import { Search, Edit } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Input } from '../ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { messagingAPI } from '../../utils/api';

interface MessagingScreenProps {
  onOpenChat: () => void;
}

export function MessagingScreen({ onOpenChat }: MessagingScreenProps) {
  const [conversations, setConversations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      setLoading(true);
      const { conversations: convos } = await messagingAPI.getConversations();
      setConversations(convos || []);
    } catch (error) {
      console.error('Failed to load conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredChats = conversations.filter(conv =>
    conv.otherUser?.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTimestamp = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'now';
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 z-50 shadow-sm">
        <div className="max-w-md mx-auto px-4 py-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-800">Messages</h1>
            <button className="w-10 h-10 bg-[#2B7FBD] rounded-full flex items-center justify-center text-white shadow-md hover:bg-[#236499] transition-colors">
              <Edit className="w-5 h-5" />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-2 rounded-full border border-gray-300 bg-gray-100 focus:border-[#2B7FBD] focus:ring-1 focus:ring-[#2B7FBD] transition-all"
            />
          </div>
        </div>
      </div>

      {/* Conversations List */}
      <div className="max-w-md mx-auto">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2B7FBD]"></div>
          </div>
        ) : filteredChats.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No conversations yet</p>
            <p className="text-sm text-gray-400 mt-1">Start a new conversation to connect with doctors</p>
          </div>
        ) : (
          filteredChats.map((conv) => (
            <div
              key={conv.id}
              onClick={onOpenChat}
              className="bg-white border-b border-gray-100 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors active:bg-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="w-14 h-14 border-2 border-white shadow-sm">
                    <AvatarImage src={conv.otherUser?.avatar} alt={conv.otherUser?.name} />
                    <AvatarFallback className="bg-gradient-to-br from-[#2B7FBD] to-[#1E5A8D] text-white">
                      {conv.otherUser?.name?.charAt(0) || 'D'}
                    </AvatarFallback>
                  </Avatar>
                  {conv.otherUser?.online && (
                    <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-800 truncate">
                      {conv.otherUser?.name}
                    </h3>
                    <span className="text-xs text-gray-500 ml-2 flex-shrink-0">
                      {formatTimestamp(conv.lastMessageTime)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500 truncate">
                      {conv.lastMessage}
                    </p>
                    {conv.unreadCount > 0 && (
                      <Badge className="ml-2 bg-[#2B7FBD] text-white px-2 py-0.5 text-xs min-w-[20px] flex items-center justify-center">
                        {conv.unreadCount}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}