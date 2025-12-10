import React, { useState } from 'react';
import { Users, Plus, Search, Calendar, Flame, MessageCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

export function CommunitiesScreen() {
  const [activeTab, setActiveTab] = useState<'explore' | 'my-communities'>('explore');
  const [searchQuery, setSearchQuery] = useState('');

  const communities = [
    {
      id: 1,
      name: 'Cardiology Specialists',
      specialty: 'Cardiology',
      members: 2450,
      posts: 1240,
      description: 'Discuss latest cardiac treatments and case studies',
      icon: '❤️',
      trending: true,
      posts_today: 45,
      nextEvent: { title: 'Heart Failure Management', date: '2024-01-20' }
    },
    {
      id: 2,
      name: 'Neurology Masters',
      specialty: 'Neurology',
      members: 1850,
      posts: 956,
      description: 'Advanced neurological cases and research',
      icon: '🧠',
      trending: true,
      posts_today: 38,
      nextEvent: { title: 'Stroke Protocols 2024', date: '2024-01-22' }
    },
    {
      id: 3,
      name: 'Pediatric Care Network',
      specialty: 'Pediatrics',
      members: 1620,
      posts: 843,
      description: 'Share pediatric cases and best practices',
      icon: '👶',
      trending: false,
      posts_today: 32,
      nextEvent: { title: 'Vaccination Guidelines', date: '2024-01-25' }
    },
    {
      id: 4,
      name: 'Orthopedic Surgery Group',
      specialty: 'Orthopedics',
      members: 1950,
      posts: 1120,
      description: 'Surgical techniques and recovery protocols',
      icon: '🦴',
      trending: true,
      posts_today: 52,
      nextEvent: { title: 'Joint Replacement Updates', date: '2024-01-23' }
    },
    {
      id: 5,
      name: 'Dermatology Forum',
      specialty: 'Dermatology',
      members: 1340,
      posts: 721,
      description: 'Skin conditions, treatments, and cosmetics',
      icon: '🩹',
      trending: false,
      posts_today: 28,
      nextEvent: { title: 'Laser Therapy Workshop', date: '2024-01-26' }
    },
    {
      id: 6,
      name: 'Emergency Medicine Hub',
      specialty: 'Emergency Medicine',
      members: 2100,
      posts: 1580,
      description: 'Emergency protocols and critical cases',
      icon: '🚑',
      trending: true,
      posts_today: 67,
      nextEvent: { title: 'Trauma Management', date: '2024-01-21' }
    }
  ];

  const myCommunities = [
    { ...communities[0], joined: true, role: 'Member' },
    { ...communities[1], joined: true, role: 'Moderator' },
    { ...communities[3], joined: true, role: 'Member' }
  ];

  const filteredCommunities = communities.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <Users className="text-purple-600" size={28} />
            <h1 className="text-2xl font-bold text-slate-900">Medical Communities</h1>
          </div>
          <p className="text-slate-600 mb-4">Join specialty-based communities to collaborate with peers</p>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search communities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mt-6 border-b border-slate-200">
            <button
              onClick={() => setActiveTab('explore')}
              className={`px-4 py-3 font-semibold border-b-2 transition ${
                activeTab === 'explore'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Explore Communities
            </button>
            <button
              onClick={() => setActiveTab('my-communities')}
              className={`px-4 py-3 font-semibold border-b-2 transition ${
                activeTab === 'my-communities'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              My Communities
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        {activeTab === 'explore' && (
          <div className="grid gap-6">
            {/* Trending Banner */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <Flame size={24} />
                <h3 className="text-xl font-bold">Trending Communities</h3>
              </div>
              <p>These communities are buzzing with activity today</p>
            </div>

            {/* Communities Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {filteredCommunities.map(community => (
                <div key={community.id} className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-4 border-b border-slate-200">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{community.icon}</div>
                        <div>
                          <h3 className="font-bold text-slate-900 text-lg">{community.name}</h3>
                          <p className="text-sm text-slate-600">{community.specialty}</p>
                        </div>
                      </div>
                      {community.trending && (
                        <div className="flex items-center gap-1 bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-semibold">
                          <Flame size={14} />
                          Trending
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <p className="text-sm text-slate-600 mb-4">{community.description}</p>

                    {/* Stats */}
                    <div className="grid grid-cols-4 gap-2 mb-4 text-center">
                      <div className="bg-slate-50 rounded p-2">
                        <p className="font-bold text-slate-900 text-sm">{community.members}</p>
                        <p className="text-xs text-slate-600">Members</p>
                      </div>
                      <div className="bg-slate-50 rounded p-2">
                        <p className="font-bold text-slate-900 text-sm">{community.posts}</p>
                        <p className="text-xs text-slate-600">Posts</p>
                      </div>
                      <div className="bg-slate-50 rounded p-2">
                        <p className="font-bold text-slate-900 text-sm">{community.posts_today}</p>
                        <p className="text-xs text-slate-600">Today</p>
                      </div>
                      <div className="bg-purple-50 rounded p-2">
                        <p className="font-bold text-purple-700 text-sm">New</p>
                        <p className="text-xs text-purple-600">Member</p>
                      </div>
                    </div>

                    {/* Next Event */}
                    {community.nextEvent && (
                      <div className="bg-purple-50 rounded p-3 mb-4 border-l-4 border-purple-600">
                        <div className="flex items-start gap-2">
                          <Calendar size={16} className="text-purple-600 mt-0.5 flex-shrink-0" />
                          <div className="text-sm">
                            <p className="font-semibold text-slate-900">{community.nextEvent.title}</p>
                            <p className="text-xs text-slate-600">{community.nextEvent.date}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-semibold text-sm">
                        Join Community
                      </Button>
                      <Button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-900 py-2 rounded-lg font-semibold text-sm">
                        Preview
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'my-communities' && (
          <div className="space-y-6">
            {/* Create Community CTA */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-6 text-white flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Create a New Community?</h3>
                <p>Start a community for your specialty or interest</p>
              </div>
              <Button className="bg-white text-purple-600 hover:bg-gray-100 px-6 py-2 rounded-lg font-semibold">
                Create Now
              </Button>
            </div>

            {/* My Communities */}
            <div className="grid gap-4">
              <h2 className="text-2xl font-bold text-slate-900">Your Communities</h2>
              
              {myCommunities.length === 0 ? (
                <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
                  <Users className="mx-auto text-slate-300 mb-4" size={48} />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">No Communities Yet</h3>
                  <p className="text-slate-600 mb-4">Join communities to connect with colleagues</p>
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg">
                    Explore Communities
                  </Button>
                </div>
              ) : (
                myCommunities.map(community => (
                  <div key={community.id} className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-lg transition">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="text-4xl">{community.icon}</div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-bold text-slate-900">{community.name}</h3>
                            <Badge className="bg-purple-100 text-purple-700">{community.role}</Badge>
                          </div>
                          <p className="text-sm text-slate-600">{community.specialty}</p>
                        </div>
                      </div>
                      <Button className="bg-slate-100 hover:bg-slate-200 text-slate-900 px-4 py-2 rounded-lg font-semibold text-sm">
                        Visit
                      </Button>
                    </div>

                    <p className="text-slate-600 text-sm mb-4">{community.description}</p>

                    {/* Stats */}
                    <div className="grid grid-cols-4 gap-3 mb-4 text-sm">
                      <div>
                        <p className="text-slate-600">Members</p>
                        <p className="font-bold text-slate-900">{community.members}</p>
                      </div>
                      <div>
                        <p className="text-slate-600">Posts</p>
                        <p className="font-bold text-slate-900">{community.posts}</p>
                      </div>
                      <div>
                        <p className="text-slate-600">Today</p>
                        <p className="font-bold text-slate-900">{community.posts_today}</p>
                      </div>
                      <div>
                        <p className="text-slate-600">Next Event</p>
                        <p className="font-bold text-purple-600">{community.nextEvent?.date.split('-')[2]}</p>
                      </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-slate-50 rounded p-3 flex items-center gap-2 text-sm">
                      <MessageCircle size={16} className="text-slate-600" />
                      <span className="text-slate-700">
                        <strong>{community.posts_today} posts</strong> added today
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CommunitiesScreen;
