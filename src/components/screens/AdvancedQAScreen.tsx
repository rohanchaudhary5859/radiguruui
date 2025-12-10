import React, { useState } from 'react';
import { Heart, MessageCircle, Search, Plus, CheckCircle2, TrendingUp } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';

export function AdvancedQAScreen() {
  const [activeTab, setActiveTab] = useState<'browse' | 'ask' | 'top-experts'>('browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  // Sample Q&A data
  const questions = [
    {
      id: 1,
      title: 'What are the latest protocols for managing atrial fibrillation?',
      description: 'Looking for updated treatment approaches...',
      specialty: 'Cardiology',
      author: 'Dr. Sarah Chen',
      avatar: '👨‍⚕️',
      answers: 12,
      views: 245,
      upvotes: 89,
      status: 'answered',
      timestamp: '2 hours ago'
    },
    {
      id: 2,
      title: 'Best practices for patient education in diabetes management',
      description: 'Seeking effective strategies for improving patient compliance...',
      specialty: 'Endocrinology',
      author: 'Dr. James Wilson',
      avatar: '👨‍⚕️',
      answers: 8,
      views: 156,
      upvotes: 64,
      status: 'answered',
      timestamp: '5 hours ago'
    },
    {
      id: 3,
      title: 'Experience with new orthopedic surgical technique?',
      description: 'Has anyone tried the newer rotator cuff repair method?...',
      specialty: 'Orthopedics',
      author: 'Dr. Michael Brown',
      avatar: '👨‍⚕️',
      answers: 5,
      views: 89,
      upvotes: 34,
      status: 'open',
      timestamp: '1 day ago'
    }
  ];

  const topExperts = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      answers: 156,
      upvotes: 1240,
      rating: 4.9,
      verified: true,
      avatar: '👩‍⚕️'
    },
    {
      id: 2,
      name: 'Dr. Robert Kumar',
      specialty: 'Neurology',
      answers: 134,
      upvotes: 1089,
      rating: 4.8,
      verified: true,
      avatar: '👨‍⚕️'
    },
    {
      id: 3,
      name: 'Dr. Emily White',
      specialty: 'Pediatrics',
      answers: 121,
      upvotes: 967,
      rating: 4.7,
      verified: true,
      avatar: '👩‍⚕️'
    }
  ];

  const specialties = ['All', 'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Medical Q&A</h1>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 text-slate-400" size={20} />
            <Input
              type="text"
              placeholder="Ask a question or search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-full"
            />
          </div>

          {/* Specialty Filter */}
          <div className="flex gap-2 overflow-x-auto mt-4 pb-2">
            {specialties.map(specialty => (
              <button
                key={specialty}
                onClick={() => setSelectedSpecialty(specialty)}
                className={`px-3 py-1 rounded-full text-sm whitespace-nowrap transition ${
                  selectedSpecialty === specialty
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {specialty}
              </button>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-t border-slate-200">
          <button
            onClick={() => setActiveTab('browse')}
            className={`flex-1 px-4 py-3 font-semibold border-b-2 transition ${
              activeTab === 'browse'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Browse Questions
          </button>
          <button
            onClick={() => setActiveTab('ask')}
            className={`flex-1 px-4 py-3 font-semibold border-b-2 transition ${
              activeTab === 'ask'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Ask Question
          </button>
          <button
            onClick={() => setActiveTab('top-experts')}
            className={`flex-1 px-4 py-3 font-semibold border-b-2 transition ${
              activeTab === 'top-experts'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Top Experts
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {activeTab === 'browse' && (
          <div className="space-y-4">
            {questions.map(question => (
              <div key={question.id} className="bg-white rounded-lg border border-slate-200 p-5 hover:shadow-md transition">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{question.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-slate-900 hover:text-blue-600 cursor-pointer">
                        {question.title}
                      </h3>
                      {question.status === 'answered' && (
                        <CheckCircle2 className="text-green-500" size={20} />
                      )}
                    </div>
                    
                    <p className="text-slate-600 text-sm mt-1">{question.description}</p>
                    
                    <div className="flex items-center gap-3 mt-3 flex-wrap">
                      <Badge variant="secondary">{question.specialty}</Badge>
                      <span className="text-xs text-slate-500">{question.timestamp}</span>
                      <span className="text-xs text-slate-500">by {question.author}</span>
                    </div>

                    <div className="flex gap-6 mt-4 text-slate-600">
                      <button className="flex items-center gap-2 hover:text-blue-600 transition text-sm">
                        <MessageCircle size={16} />
                        <span>{question.answers} Answers</span>
                      </button>
                      <button className="flex items-center gap-2 hover:text-red-600 transition text-sm">
                        <Heart size={16} />
                        <span>{question.upvotes} Upvotes</span>
                      </button>
                      <span className="text-sm text-slate-500">{question.views} views</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'ask' && (
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Ask the Medical Community</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Question Title *
                </label>
                <Input
                  type="text"
                  placeholder="Be specific and brief..."
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Question Details *
                </label>
                <textarea
                  placeholder="Provide context and details..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={5}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Specialty *
                </label>
                <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  {specialties.slice(1).map(spec => (
                    <option key={spec}>{spec}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="anonymous" className="rounded" />
                <label htmlFor="anonymous" className="text-sm text-slate-700">
                  Ask anonymously
                </label>
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold">
                Post Question
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'top-experts' && (
          <div className="grid gap-4">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="text-blue-600" size={24} />
              <h2 className="text-xl font-bold text-slate-900">Top Medical Experts</h2>
            </div>

            {topExperts.map(expert => (
              <div key={expert.id} className="bg-white rounded-lg border border-slate-200 p-5 hover:shadow-md transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{expert.avatar}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-slate-900">{expert.name}</h3>
                        {expert.verified && (
                          <CheckCircle2 className="text-blue-500" size={20} />
                        )}
                      </div>
                      <p className="text-slate-600 text-sm">{expert.specialty}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                        <span>⭐ {expert.rating}</span>
                        <span>📝 {expert.answers} answers</span>
                        <span>👍 {expert.upvotes} upvotes</span>
                      </div>
                    </div>
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
                    Ask Question
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdvancedQAScreen;
