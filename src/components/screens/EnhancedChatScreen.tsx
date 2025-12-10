import { ArrowLeft, Phone, Video, Info, Image, Mic, Send, Smile } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Input } from '../ui/input';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { messagingAPI } from '../../utils/api';
import { toast } from 'sonner';

interface EnhancedChatScreenProps {
  onBack: () => void;
  conversationId?: string;
  otherUser?: any;
}

export function EnhancedChatScreen({ onBack, conversationId, otherUser }: EnhancedChatScreenProps) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [hoveredMessage, setHoveredMessage] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const reactions = ['❤️', '👍', '🤔', '😊', '🎉'];

  useEffect(() => {
    if (conversationId) {
      loadMessages();
      markAsRead();
    }
  }, [conversationId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = async () => {
    if (!conversationId) return;
    
    try {
      setLoading(true);
      const { messages: msgs } = await messagingAPI.getMessages(conversationId);
      setMessages(msgs || []);
    } catch (error) {
      console.error('Failed to load messages:', error);
      toast.error('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async () => {
    if (!conversationId) return;
    
    try {
      await messagingAPI.markConversationRead(conversationId);
    } catch (error) {
      console.error('Failed to mark as read:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async () => {
    if (!message.trim() || !otherUser?.id) return;

    try {
      const { message: newMsg } = await messagingAPI.sendMessage(otherUser.id, message, 'text');
      setMessages(prev => [...prev, newMsg]);
      setMessage('');
      toast.success('Message sent');
    } catch (error) {
      console.error('Failed to send message:', error);
      toast.error('Failed to send message');
    }
  };

  const handleReact = async (messageId: string, reaction: string) => {
    try {
      await messagingAPI.reactToMessage(messageId, reaction);
      toast.success('Reaction added');
    } catch (error) {
      console.error('Failed to react:', error);
      toast.error('Failed to add reaction');
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  return (
    <div className="fixed inset-0 bg-muted z-50 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="bg-white/90 backdrop-blur-xl border-b border-gray-200 px-4 py-3 shadow-md"
      >
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.button whileTap={{ scale: 0.85 }} onClick={onBack}>
              <ArrowLeft className="w-6 h-6 text-gray-800" />
            </motion.button>
            <Avatar className="w-11 h-11 ring-2 ring-primary/30">
              <AvatarImage src={otherUser?.avatar} />
              <AvatarFallback>{otherUser?.name?.charAt(0) || 'D'}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-gray-900">{otherUser?.name || 'Doctor'}</p>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <p className="text-xs text-gray-500">Online</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {[Phone, Video].map((Icon, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shadow-sm"
              >
                <Icon className="w-5 h-5 text-primary" />
              </motion.button>
            ))}
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Info className="w-5 h-5 text-gray-600" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 max-w-md mx-auto w-full space-y-4">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No messages yet</p>
            <p className="text-sm text-gray-400 mt-1">Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isMe = msg.sender?.id !== otherUser?.id;
            
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                onMouseEnter={() => setHoveredMessage(msg.id)}
                onMouseLeave={() => setHoveredMessage(null)}
              >
                <div className={`max-w-[75%] relative ${isMe ? 'order-2' : 'order-1'}`}>
                  <div
                    className={`rounded-3xl px-5 py-3 shadow-md ${
                      isMe
                        ? 'gradient-blue text-white rounded-br-md shadow-lg'
                        : 'bg-white text-gray-800 rounded-bl-md'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                    <p className={`text-xs mt-1 ${isMe ? 'text-white/70' : 'text-gray-400'}`}>
                      {formatTime(msg.createdAt)}
                    </p>
                  </div>

                  {/* Quick Reactions */}
                  <AnimatePresence>
                    {hoveredMessage === msg.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 10 }}
                        className={`absolute -top-8 ${
                          isMe ? 'right-0' : 'left-0'
                        } bg-white rounded-full shadow-xl px-2 py-1 flex gap-1 z-10`}
                      >
                        {reactions.map((reaction) => (
                          <motion.button
                            key={reaction}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleReact(msg.id, reaction)}
                            className="text-lg hover:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center"
                          >
                            {reaction}
                          </motion.button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="bg-white/90 backdrop-blur-xl border-t border-gray-200 px-4 py-4 shadow-2xl"
      >
        <div className="max-w-md mx-auto flex items-center gap-3">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Image className="w-6 h-6 text-gray-500" />
          </motion.button>
          <Input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 rounded-full border-gray-300 bg-gray-100 focus:ring-2 focus:ring-primary focus:border-primary transition-all"
          />
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Smile className="w-6 h-6 text-gray-500" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            className="w-11 h-11 bg-gradient-to-r from-primary to-secondary text-white rounded-full flex items-center justify-center shadow-lg"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}