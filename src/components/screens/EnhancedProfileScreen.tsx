import {
  Settings,
  Grid,
  Video,
  Bookmark,
  MapPin,
  Briefcase,
  Edit2,
  ArrowLeft,
  Play,
  PhoneCall,
  Mail,
  Clock,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { motion } from "framer-motion";
import { SpecialtyBadge } from "../SpecialtyBadge";
import { useState } from "react";

interface EnhancedProfileScreenProps {
  onNavigate: (screen: string) => void;
}

export function EnhancedProfileScreen({ onNavigate }: EnhancedProfileScreenProps) {
  const [activeTab, setActiveTab] = useState<"posts" | "reels" | "saved">("posts");

  const posts = [
    "https://images.unsplash.com/photo-1564732122118-d9584c2b66dc?w=400&fit=crop",
    "https://images.unsplash.com/photo-1707303902323-6fb2aa97d269?w=400&fit=crop",
    "https://images.unsplash.com/photo-1659019479972-82d9e3e8cfb7?w=400&fit=crop",
  ];

  const reels = [
    "https://sample-videos.com/video123/mp4/240/big_buck_bunny_240p_1mb.mp4",
    "https://sample-videos.com/video123/mp4/240/big_buck_bunny_240p_1mb.mp4",
  ];

  const specialties = ["Cardiology", "Heart Surgery", "Interventional"];

  const stats = [
    { label: "Posts", value: 142 },
    { label: "Followers", value: 2543 },
    { label: "Following", value: 892 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-16">
      {/* Header */}
      <div className="bg-white/70 backdrop-blur-md border-b sticky top-0 z-30">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => onNavigate("back")}>
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </motion.button>
          <h1 className="text-lg font-bold text-gray-900">@dr.johnson</h1>
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => onNavigate("settings")}>
            <Settings className="w-6 h-6 text-gray-700" />
          </motion.button>
        </div>
      </div>

      {/* Profile Section */}
      <div className="max-w-md mx-auto mt-4 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl p-6 relative overflow-hidden"
        >
          {/* Floating background effect */}
          <motion.div
            className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full blur-3xl opacity-25"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 6 }}
          />

          {/* Avatar and Edit */}
          <div className="flex flex-col items-center">
            <div className="relative w-28 h-28 mb-3">
              <Avatar className="w-28 h-28 ring-4 ring-blue-100 shadow-lg">
                <AvatarImage
                  src="https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=200&h=200&fit=crop"
                  alt="Dr. Sarah Johnson"
                  className="object-cover"
                />
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-1 right-1 w-9 h-9 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg"
              >
                <Edit2 className="w-4 h-4" />
              </motion.button>
            </div>

            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-1">
              Dr. Sarah Johnson <span className="text-blue-500 text-base">✓</span>
            </h2>
            <p className="text-sm text-gray-500">Cardiology Specialist</p>
            <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
              <MapPin className="w-3 h-3" /> City General Hospital, New York
            </p>
          </div>

          {/* Stats */}
          <div className="flex justify-around mt-6">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1 }}
                className="text-center cursor-pointer"
              >
                <p className="text-lg font-bold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Specializations */}
          <div className="mt-5">
            <h3 className="text-xs text-gray-400 mb-2">SPECIALIZATIONS</h3>
            <div className="flex flex-wrap gap-2">
              {specialties.map((sp, i) => (
                <SpecialtyBadge key={i} specialty={sp} variant="soft" />
              ))}
            </div>
          </div>

          {/* Contact Buttons */}
          <div className="flex gap-3 mt-6">
            <motion.a
              href="https://wa.me/1234567890"
              target="_blank"
              whileTap={{ scale: 0.95 }}
              className="flex-1 py-3 rounded-xl bg-green-500 text-white flex items-center justify-center gap-2 font-medium shadow-md"
            >
              <PhoneCall className="w-4 h-4" /> WhatsApp
            </motion.a>
            <motion.a
              href="mailto:dr.sarahjohnson@email.com"
              whileTap={{ scale: 0.95 }}
              className="flex-1 py-3 rounded-xl bg-blue-500 text-white flex items-center justify-center gap-2 font-medium shadow-md"
            >
              <Mail className="w-4 h-4" /> Email
            </motion.a>
          </div>

          {/* Availability */}
          <div className="mt-4 text-center text-sm text-gray-600 flex items-center justify-center gap-2 bg-blue-50 p-2 rounded-xl">
            <Clock className="w-4 h-4 text-blue-500" />
            Available: Mon - Sat, 9:00 AM - 6:00 PM
          </div>

          {/* Edit Profile */}
          <Button
            onClick={() => onNavigate("edit-profile")}
            className="w-full mt-5 bg-gradient-to-r from-blue-600 to-indigo-500 text-white rounded-full h-11 shadow-lg hover:scale-105 transition-transform"
          >
            Edit Profile
          </Button>
        </motion.div>

        {/* Tabs */}
        <div className="bg-white mt-6 rounded-3xl shadow-lg p-5">
          <div className="flex justify-around mb-4">
            {["posts", "reels", "saved"].map((tab) => {
              const isActive = activeTab === tab;
              const icons: any = { posts: Grid, reels: Video, saved: Bookmark };
              const Icon = icons[tab];
              return (
                <motion.button
                  key={tab}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab as any)}
                  className={`flex flex-col items-center gap-1 ${
                    isActive ? "text-blue-500" : "text-gray-400"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium capitalize">{tab}</span>
                  {isActive && <motion.div layoutId="underline" className="h-0.5 w-6 bg-blue-500 rounded-full" />}
                </motion.button>
              );
            })}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-3 gap-2">
            {(activeTab === "posts" ? posts : reels).map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="aspect-square rounded-xl overflow-hidden shadow-sm"
              >
                {activeTab === "posts" ? (
                  <img src={item} alt={`Post ${index}`} className="w-full h-full object-cover" />
                ) : (
                  <div className="relative">
                    <video
                      src={item}
                      className="w-full h-full object-cover"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                    <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                      <Play className="w-6 h-6 text-white" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
