import { Settings, Grid, Video, Bookmark, MapPin, Briefcase } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface ProfileScreenProps {
  onNavigate: (screen: string) => void;
}

export function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const posts = [
    'https://images.unsplash.com/photo-1564732122118-d9584c2b66dc?w=400&fit=crop',
    'https://images.unsplash.com/photo-1707303902323-6fb2aa97d269?w=400&fit=crop',
    'https://images.unsplash.com/photo-1659019479972-82d9e3e8cfb7?w=400&fit=crop',
    'https://images.unsplash.com/photo-1565647946321-a146ac24a220?w=400&fit=crop',
    'https://images.unsplash.com/photo-1666886573230-2b730505f298?w=400&fit=crop',
    'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=400&fit=crop',
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10 border-b border-gray-200">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">dr.johnson</h1>
          <button
            onClick={() => onNavigate('settings')}
            className="p-2 rounded-full hover:bg-gray-100 transition"
          >
            <Settings className="w-6 h-6 text-gray-800" />
          </button>
        </div>
      </div>

      <div className="max-w-md mx-auto mt-4">
        {/* Profile Info */}
        <div className="bg-white p-5 rounded-2xl shadow-sm mb-4">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="w-24 h-24 ring-2 ring-gray-200 shadow-sm">
              <AvatarImage src="https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=200&h=200&fit=crop" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>

            <div className="flex-1 flex justify-around text-center">
              <div>
                <p className="text-gray-900 font-semibold">142</p>
                <p className="text-sm text-gray-500">Posts</p>
              </div>
              <div>
                <p className="text-gray-900 font-semibold">2,543</p>
                <p className="text-sm text-gray-500">Followers</p>
              </div>
              <div>
                <p className="text-gray-900 font-semibold">892</p>
                <p className="text-sm text-gray-500">Following</p>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-gray-900 font-medium text-lg">Dr. Sarah Johnson</h2>
              <span className="text-[#2B7FBD] text-sm">✓</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <Briefcase className="w-4 h-4" />
              <span>Cardiology Specialist</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <MapPin className="w-4 h-4" />
              <span>City General Hospital, New York</span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              Passionate about heart health 💙 | 15+ years experience | Sharing medical insights and patient care tips
            </p>
          </div>

          <Button className="w-full bg-[#2B7FBD] hover:bg-[#236293] text-white font-medium rounded-xl transition">
            Edit Profile
          </Button>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="posts" className="w-full bg-white rounded-2xl shadow-sm">
          <TabsList className="w-full grid grid-cols-3 h-14 rounded-2xl bg-gray-100 p-1">
            <TabsTrigger
              value="posts"
              className="data-[state=active]:bg-white data-[state=active]:shadow rounded-2xl flex items-center justify-center"
            >
              <Grid className="w-6 h-6" />
            </TabsTrigger>
            <TabsTrigger
              value="reels"
              className="data-[state=active]:bg-white data-[state=active]:shadow rounded-2xl flex items-center justify-center"
            >
              <Video className="w-6 h-6" />
            </TabsTrigger>
            <TabsTrigger
              value="saved"
              className="data-[state=active]:bg-white data-[state=active]:shadow rounded-2xl flex items-center justify-center"
            >
              <Bookmark className="w-6 h-6" />
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-2">
            <div className="grid grid-cols-3 gap-1">
              {posts.map((post, index) => (
                <button key={index} className="aspect-square overflow-hidden rounded-lg hover:scale-105 transition">
                  <img src={post} alt={`Post ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reels" className="mt-2">
            <div className="grid grid-cols-3 gap-1">
              {posts.slice(0, 3).map((post, index) => (
                <button key={index} className="aspect-square relative overflow-hidden rounded-lg hover:scale-105 transition">
                  <img src={post} alt={`Reel ${index + 1}`} className="w-full h-full object-cover" />
                  <Video className="absolute top-2 right-2 w-5 h-5 text-white" />
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="saved" className="mt-2">
            <div className="grid grid-cols-3 gap-1">
              {posts.slice(0, 4).map((post, index) => (
                <button key={index} className="aspect-square overflow-hidden rounded-lg hover:scale-105 transition">
                  <img src={post} alt={`Saved ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
