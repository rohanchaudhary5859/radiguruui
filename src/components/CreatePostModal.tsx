import { useState } from 'react';
import { X, Image, Video, Sparkles } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  type?: 'post' | 'reel';
}

export function CreatePostModal({ isOpen, onClose, type = 'post' }: CreatePostModalProps) {
  const { currentUser, createPost } = useApp();
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [postType, setPostType] = useState<'post' | 'reel'>(type);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim()) {
      toast.error('Please add a caption');
      return;
    }

    if (!imageUrl.trim()) {
      toast.error('Please add an image URL');
      return;
    }

    setIsSubmitting(true);
    try {
      await createPost(content, imageUrl, postType);
      toast.success(postType === 'post' ? 'Post created successfully!' : 'Reel created successfully!');
      setContent('');
      setImageUrl('');
      onClose();
    } catch (error) {
      console.error('Create post error:', error);
      toast.error('Failed to create post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!currentUser) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-card rounded-3xl shadow-2xl z-50 max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-xl font-semibold">Create New {postType === 'post' ? 'Post' : 'Reel'}</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-muted rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Type Selector */}
            <div className="flex gap-2 p-4 border-b border-border">
              <button
                onClick={() => setPostType('post')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl transition-all ${
                  postType === 'post'
                    ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                    : 'bg-muted hover:bg-muted/80'
                }`}
              >
                <Image className="w-5 h-5" />
                <span className="font-medium">Post</span>
              </button>
              <button
                onClick={() => setPostType('reel')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl transition-all ${
                  postType === 'reel'
                    ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                    : 'bg-muted hover:bg-muted/80'
                }`}
              >
                <Video className="w-5 h-5" />
                <span className="font-medium">Reel</span>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-4 space-y-4 overflow-y-auto max-h-[calc(90vh-200px)]">
              {/* User Info */}
              <div className="flex items-center gap-3">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{currentUser.name}</p>
                  <p className="text-sm text-muted-foreground">{currentUser.specialization}</p>
                </div>
              </div>

              {/* Caption */}
              <div>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="What's on your mind?"
                  className="w-full min-h-[120px] p-4 bg-muted rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  maxLength={2000}
                />
                <div className="flex justify-between items-center mt-2 px-2">
                  <p className="text-xs text-muted-foreground">
                    Tip: Add hashtags to reach more doctors
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {content.length}/2000
                  </p>
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  {postType === 'post' ? 'Image URL' : 'Video/Image URL'}
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full p-3 bg-muted rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {imageUrl && (
                  <div className="mt-3 rounded-xl overflow-hidden">
                    <img
                      src={imageUrl}
                      alt="Preview"
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                )}
              </div>

              {/* AI Suggestions */}
              <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-4 border border-blue-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-medium">AI Suggestions</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['#MedicalEducation', '#DoctorLife', '#Healthcare', '#Medicine'].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setContent(prev => prev + ' ' + tag)}
                      className="px-3 py-1 bg-blue-500/10 hover:bg-blue-500/20 rounded-full text-sm text-blue-600 transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </form>

            {/* Footer */}
            <div className="p-4 border-t border-border bg-muted/30">
              <button
                type="submit"
                disabled={isSubmitting || !content.trim() || !imageUrl.trim()}
                onClick={handleSubmit}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg"
              >
                {isSubmitting ? 'Creating...' : `Create ${postType === 'post' ? 'Post' : 'Reel'}`}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
