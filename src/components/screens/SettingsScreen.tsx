import { ArrowLeft, ChevronRight, Lock, Bell, Shield, LogOut, UserCheck } from 'lucide-react';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { useState } from 'react';
import { motion } from 'framer-motion';

interface SettingsScreenProps {
  onBack: () => void;
  onLogout: () => void;
  onEditProfile: () => void;
  onChangePassword: () => void;
  onOpenLink: (link: string) => void; // For terms, privacy, help, guidelines
}

export function SettingsScreen({ onBack, onLogout, onEditProfile, onChangePassword, onOpenLink }: SettingsScreenProps) {
  const [isPrivate, setIsPrivate] = useState(false);
  const [isProfessional, setIsProfessional] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const buttonVariants = {
    hover: { scale: 1.02 },
    tap: { scale: 0.98 }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto">

        {/* Header */}
        <div className="flex items-center gap-4 px-6 py-5 bg-white shadow-sm sticky top-0 z-10">
          <button onClick={onBack}>
            <ArrowLeft className="w-6 h-6 text-gray-800 hover:text-gray-600 transition" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">Settings</h1>
        </div>

        <div className="px-6 py-6 space-y-8">

          {/* Account Section */}
          <div>
            <h2 className="text-sm font-medium text-gray-500 mb-3">ACCOUNT</h2>
            <div className="space-y-2">
              <motion.button
                whileHover="hover" whileTap="tap" variants={buttonVariants}
                onClick={onEditProfile}
                className="w-full flex items-center justify-between py-3 px-4 bg-white rounded-xl shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <UserCheck className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-900">Edit Profile</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </motion.button>

              <motion.button
                whileHover="hover" whileTap="tap" variants={buttonVariants}
                onClick={onChangePassword}
                className="w-full flex items-center justify-between py-3 px-4 bg-white rounded-xl shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-900">Change Password</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </motion.button>
            </div>
          </div>

          <Separator />

          {/* Privacy Section */}
          <div>
            <h2 className="text-sm font-medium text-gray-500 mb-3">PRIVACY</h2>
            <div className="space-y-4">
              <motion.div whileHover="hover" whileTap="tap" variants={buttonVariants} className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="text-gray-900 font-medium">Private Account</p>
                    <p className="text-xs text-gray-500">Only approved followers can see your posts</p>
                  </div>
                </div>
                <Switch checked={isPrivate} onCheckedChange={setIsPrivate} />
              </motion.div>

              <motion.div whileHover="hover" whileTap="tap" variants={buttonVariants} className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-start gap-3">
                  <Bell className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="text-gray-900 font-medium">Notifications</p>
                    <p className="text-xs text-gray-500">Push notifications for likes, comments, and messages</p>
                  </div>
                </div>
                <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
              </motion.div>
            </div>
          </div>

          <Separator />

          {/* Professional Account */}
          <div>
            <h2 className="text-sm font-medium text-gray-500 mb-3">PROFESSIONAL</h2>
            <div className="bg-blue-50 rounded-2xl p-4 mb-4 shadow-inner">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#2B7FBD] rounded-full flex items-center justify-center flex-shrink-0">
                  <UserCheck className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900 font-medium mb-1">Professional Doctor Account</p>
                  <p className="text-xs text-gray-600">Verified as a medical professional with full access to features.</p>
                </div>
              </div>
            </div>

            <motion.div whileHover="hover" whileTap="tap" variants={buttonVariants} className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm">
              <div>
                <p className="text-gray-900 font-medium">Professional Account</p>
                <p className="text-xs text-gray-500">Show verified badge on profile</p>
              </div>
              <Switch checked={isProfessional} onCheckedChange={setIsProfessional} />
            </motion.div>
          </div>

          <Separator />

          {/* About Section */}
          <div>
            <h2 className="text-sm font-medium text-gray-500 mb-3">ABOUT</h2>
            <div className="space-y-2">
              {[
                { label: "Terms of Service", link: "/terms" },
                { label: "Privacy Policy", link: "/privacy" },
                { label: "Help & Support", link: "/help" },
                { label: "Professional Guidelines", link: "/guidelines" }
              ].map((item, idx) => (
                <motion.button
                  key={idx}
                  whileHover="hover" whileTap="tap" variants={buttonVariants}
                  onClick={() => onOpenLink(item.link)}
                  className="w-full flex items-center justify-between py-3 px-4 bg-white rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <span className="text-gray-900">{item.label}</span>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </motion.button>
              ))}
            </div>
          </div>

          <Separator />

          {/* Logout */}
          <motion.button
            whileHover="hover" whileTap="tap" variants={buttonVariants}
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-3 py-3 bg-red-50 text-red-600 font-medium rounded-xl hover:bg-red-100 transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Log Out</span>
          </motion.button>

          <p className="text-center text-xs text-gray-400 pt-4">
            Medigram v1.0.0
          </p>
        </div>
      </div>
    </div>
  );
}
