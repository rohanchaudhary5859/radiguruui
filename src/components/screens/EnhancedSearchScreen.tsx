import { Search, MapPin, Award, Video, FileText, TrendingUp } from 'lucide-react';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { motion } from 'motion/react';
import { SpecialtyBadge } from '../SpecialtyBadge';
import { useState, useEffect } from 'react';
import { searchAPI, userAPI } from '../../utils/api';
import '../../styles/globals.css';

export function EnhancedSearchScreen() {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any>({ users: [], posts: [], tags: [] });
  const [trending, setTrending] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    loadTrending();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      performSearch();
    } else {
      setSearchResults({ users: [], posts: [], tags: [] });
    }
  }, [searchQuery, activeTab]);

  const loadTrending = async () => {
    try {
      const { trending: trendingData } = await searchAPI.getTrending();
      setTrending(trendingData || []);
    } catch (error) {
      console.error('Failed to load trending:', error);
    }
  };

  const performSearch = async () => {
    try {
      setLoading(true);
      const type = activeTab === 'all' ? 'all' : activeTab === 'people' ? 'users' : activeTab === 'posts' ? 'posts' : 'tags';
      const results = await searchAPI.search(searchQuery, type);
      setSearchResults(results);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const filters = [
    'All Locations', 'New York', 'Los Angeles', 'Chicago', '0-5 years', '5-10 years', '10+ years',
  ];

  const doctors = searchResults.users || [];

  const topics = [
    { name: 'Heart Disease Prevention', posts: '1.2k', icon: '💙' },
    { name: 'Pediatric Care', posts: '890', icon: '👶' },
    { name: 'Mental Health', posts: '2.1k', icon: '🧠' },
    { name: 'Surgical Innovation', posts: '654', icon: '🏥' },
  ];

  const videos = [
    'https://images.unsplash.com/photo-1564732122118-d9584c2b66dc?w=400&fit=crop',
    'https://images.unsplash.com/photo-1707303902323-6fb2aa97d269?w=400&fit=crop',
    'https://images.unsplash.com/photo-1659019479972-82d9e3e8cfb7?w=400&fit=crop',
    'https://images.unsplash.com/photo-1565647946321-a146ac24a220?w=400&fit=crop',
  ];

  const topCases = [
    {
      title: 'Revolutionary cardiac imaging technique providing unprecedented clarity.',
      doctor: 'Dr. James Wilson',
      field: 'Cardiology',
      likes: '891',
      views: '6,780',
      rank: 1,
      image: 'https://images.unsplash.com/photo-1588776814546-9813b6c22a71?w=400&fit=crop',
    },
    {
      title: 'Important breakthrough in pediatric care: 95% success rate in early intervention.',
      doctor: 'Dr. Emily Rodriguez',
      field: 'Pediatrics',
      likes: '567',
      views: '4,320',
      rank: 2,
      image: 'https://images.unsplash.com/photo-1606248897732-2c99fca96bba?w=400&fit=crop',
    },
    {
      title: 'Fascinating neuroplasticity case study on stroke recovery.',
      doctor: 'Dr. Michael Chen',
      field: 'Neurology',
      likes: '342',
      views: '2,840',
      rank: 3,
      image: 'https://images.unsplash.com/photo-1581090464777-8ce98d1d7a13?w=400&fit=crop',
    },
  ];

  const toggleFilter = (filter: string) => {
    setSelectedFilters(prev =>
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Search Bar */}
      <div className="sticky top-0 bg-white/80 backdrop-blur-lg border-b border-gray-200 z-50 shadow-sm px-4 py-3">
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search doctors, hospitals, or specializations..."
            className="pl-10 rounded-full border-gray-200 bg-gray-100 focus:ring-2 focus:ring-primary focus:border-primary transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="max-w-md mx-auto">
        {/* Filter Chips */}
        <div className="px-4 py-4">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
            {filters.map((filter, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap font-medium transition-all duration-300 ${
                  selectedFilters.includes(filter)
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {filter}
                {selectedFilters.includes(filter) && <span className="ml-1">×</span>}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="doctors" className="w-full">
          <TabsList className="w-full grid grid-cols-4 h-12 bg-white border-b border-gray-200 sticky top-[68px] z-40 shadow-sm">
            {['doctors', 'topics', 'videos', 'cases'].map(tab => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="data-[state=active]:border-b-2 data-[state=active]:border-b-primary rounded-none transition-colors duration-300"
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Doctors Tab */}
          <TabsContent value="doctors" className="mt-0 px-4 py-4 space-y-4">
            {doctors.map((doctor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, type: 'spring', stiffness: 80 }}
                className="bg-white rounded-3xl p-4 shadow-md hover:shadow-xl transition-all flex items-start gap-4"
              >
                <Avatar className="w-16 h-16 ring-4 ring-primary/20">
                  <AvatarImage src={doctor.avatar} />
                  <AvatarFallback>{doctor.name[0]}</AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-gray-900 font-semibold text-base">{doctor.name}</h3>
                    {doctor.verified && (
                      <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </div>
                  <SpecialtyBadge specialty={doctor.specialty} />
                  <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                    <MapPin className="w-3 h-3" />
                    <span>{doctor.hospital}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <span>{doctor.followers} followers</span>
                    <span>{doctor.location}</span>
                  </div>
                </div>

                <Button
                  size="sm"
                  className="bg-gradient-to-r from-primary to-secondary text-white rounded-full px-6 hover:scale-105 transition-transform"
                >
                  Follow
                </Button>
              </motion.div>
            ))}
          </TabsContent>

          {/* Topics Tab */}
          <TabsContent value="topics" className="mt-0 px-4 py-4 space-y-3">
            {topics.map((topic, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, type: 'spring', stiffness: 70 }}
                className="w-full bg-white rounded-3xl p-4 shadow-md hover:shadow-lg transition-all flex items-center gap-4 text-left"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center text-2xl">
                  {topic.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1 font-medium">{topic.name}</h3>
                  <p className="text-sm text-gray-500">{topic.posts} posts</p>
                </div>
                <Badge className="bg-primary/10 text-primary">Trending</Badge>
              </motion.button>
            ))}
          </TabsContent>

          {/* Videos Tab */}
          <TabsContent value="videos" className="mt-0 p-1">
            <div className="grid grid-cols-2 gap-2">
              {videos.map((video, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, type: 'spring', stiffness: 60 }}
                  className="relative overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-all cursor-pointer"
                >
                  <img src={video} alt={`Video ${index + 1}`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <Video className="absolute top-2 right-2 w-6 h-6 text-white" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-white text-sm mb-1 font-medium">Medical Tutorial</p>
                    <p className="text-white/80 text-xs">1.2k views</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Modernized Cases Tab */}
          <TabsContent value="cases" className="mt-0 px-4 py-4 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white shadow-md">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h2 className="text-gray-900 font-semibold text-lg">Top Cases This Week</h2>
              </div>
              <button className="text-sm text-primary font-medium hover:underline">See all</button>
            </div>

            {topCases.map((caseItem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all"
              >
                <div className="relative">
                  <img src={caseItem.image} alt="" className="w-full h-40 object-cover" />
                  <div className="absolute top-3 left-3 bg-white/80 backdrop-blur-md rounded-xl px-3 py-1 text-xs font-medium text-gray-800 shadow">
                    #{caseItem.rank} • {caseItem.field}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 mb-1 line-clamp-2">{caseItem.title}</h3>
                  <p className="text-sm text-gray-500 mb-2">{caseItem.doctor}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <Badge className="bg-primary/10 text-primary text-xs">{caseItem.likes} likes</Badge>
                    <span>{caseItem.views} views</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
