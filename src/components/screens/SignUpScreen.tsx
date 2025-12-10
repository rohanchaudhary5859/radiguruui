import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Upload, Camera } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { toast } from 'sonner';

interface SignUpScreenProps {
  onBack: () => void;
  onSignUp: (email: string, password: string, name: string, specialization: string, hospital: string, phone: string, avatar: string) => Promise<void>;
}

export function SignUpScreen({ onBack, onSignUp }: SignUpScreenProps) {
  const [step, setStep] = useState<'signup' | 'otp'>('signup');
  const [profileImage, setProfileImage] = useState<string>('');
  const [role, setRole] = useState<'doctor' | 'student'>('doctor');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Form fields
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [hospital, setHospital] = useState('');
  
  // OTP fields
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const otpInputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (!email || !phone || !name) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Move to OTP verification
    setStep('otp');
    toast.success('OTP sent to your email and phone');
  };

  const handleVerifyOtp = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      toast.error('Please enter complete OTP');
      return;
    }

    setIsLoading(true);
    try {
      // In real app, verify OTP first
      // For now, proceed with signup
      await onSignUp(email, password, name, specialization || 'General Practice', hospital || 'Not specified', phone, profileImage);
    } catch (error) {
      console.error('Sign up error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e3f2fd] to-[#f8f9fa] flex justify-center items-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100"
      >
        {/* Header */}
        <div className="flex items-center gap-4 px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-[#2B7FBD] to-[#1a5a8a]">
          <button onClick={step === 'otp' ? () => setStep('signup') : onBack} className="text-white hover:scale-110 transition-transform">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold text-white">
            {step === 'signup' ? 'Create Account' : 'Verify OTP'}
          </h1>
        </div>

        <AnimatePresence mode="wait">
          {step === 'signup' ? (
            <motion.form
              key="signup"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onSubmit={handleSubmit}
              className="px-6 py-8 space-y-6"
            >
              {/* Profile Photo */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col items-center mb-6"
              >
                <div className="relative group">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="rounded-full border-4 border-[#2B7FBD]/20 shadow-lg"
                  >
                    <Avatar className="w-24 h-24 bg-gray-100">
                      {profileImage ? (
                        <AvatarImage src={profileImage} alt="Profile" />
                      ) : (
                        <AvatarFallback>
                          <Camera className="w-8 h-8 text-gray-400" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                  </motion.div>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-0 right-0 w-9 h-9 bg-[#2B7FBD] hover:bg-[#1a5a8a] rounded-full flex items-center justify-center text-white shadow-lg"
                  >
                    <Upload className="w-4 h-4" />
                  </motion.button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
                <p className="text-sm text-gray-600 mt-3 font-medium">Add profile photo</p>
              </motion.div>

              {/* Role Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">I am a</label>
                <Select onValueChange={(value) => setRole(value as 'doctor' | 'student')} defaultValue="doctor">
                  <SelectTrigger className="rounded-lg border-gray-300 h-12">
                    <SelectValue placeholder="Select Role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="doctor">Doctor</SelectItem>
                    <SelectItem value="student">Student</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Common Fields */}
              <Input
                type="text"
                placeholder="Full Name *"
                className="rounded-lg border-gray-300 h-12"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              {/* Animated Role Fields */}
              <AnimatePresence mode="wait">
                {role === 'doctor' ? (
                  <motion.div
                    key="doctor"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <Select onValueChange={(value) => setSpecialization(value)}>
                      <SelectTrigger className="rounded-lg border-gray-300 h-12">
                        <SelectValue placeholder="Select Specialization" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Cardiology">Cardiology</SelectItem>
                        <SelectItem value="Dermatology">Dermatology</SelectItem>
                        <SelectItem value="Neurology">Neurology</SelectItem>
                        <SelectItem value="Orthopedics">Orthopedics</SelectItem>
                        <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                        <SelectItem value="Psychiatry">Psychiatry</SelectItem>
                        <SelectItem value="Surgery">Surgery</SelectItem>
                        <SelectItem value="General Practice">General Practice</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      type="text"
                      placeholder="Hospital/Clinic Name"
                      className="rounded-lg border-gray-300 h-12"
                      value={hospital}
                      onChange={(e) => setHospital(e.target.value)}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="student"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <Input
                      type="text"
                      placeholder="College/University Name"
                      className="rounded-lg border-gray-300 h-12"
                      value={hospital}
                      onChange={(e) => setHospital(e.target.value)}
                    />
                    <Input
                      type="text"
                      placeholder="Course or Year"
                      className="rounded-lg border-gray-300 h-12"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Shared Fields */}
              <div className="space-y-4">
                <Input
                  type="email"
                  placeholder="Email *"
                  className="rounded-lg border-gray-300 h-12"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Input
                  type="tel"
                  placeholder="Phone Number *"
                  className="rounded-lg border-gray-300 h-12"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
                <Input
                  type="password"
                  placeholder="Password *"
                  className="rounded-lg border-gray-300 h-12"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Input
                  type="password"
                  placeholder="Confirm Password *"
                  className="rounded-lg border-gray-300 h-12"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              {/* Terms */}
              <p className="text-xs text-gray-600 text-center leading-snug">
                By signing up, you agree to our{' '}
                <span className="text-[#2B7FBD] font-semibold cursor-pointer hover:underline">
                  Terms
                </span>
                ,{' '}
                <span className="text-[#2B7FBD] font-semibold cursor-pointer hover:underline">
                  Privacy Policy
                </span>{' '}
                and{' '}
                <span className="text-[#2B7FBD] font-semibold cursor-pointer hover:underline">
                  Professional Guidelines
                </span>.
              </p>

              {/* Sign Up Button */}
              <motion.div whileTap={{ scale: 0.96 }}>
                <Button
                  type="submit"
                  className="w-full bg-[#2B7FBD] hover:bg-[#1a5a8a] transition-all duration-300 rounded-xl h-12 text-white font-semibold text-base shadow-md hover:shadow-lg"
                >
                  Continue
                </Button>
              </motion.div>
            </motion.form>
          ) : (
            <motion.div
              key="otp"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="px-6 py-8 space-y-6"
            >
              {/* OTP Info */}
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📧</span>
                </div>
                <h2 className="text-xl font-semibold">Enter Verification Code</h2>
                <p className="text-sm text-gray-600">
                  We've sent a 6-digit code to<br />
                  <span className="font-semibold text-gray-900">{email}</span> and <span className="font-semibold text-gray-900">{phone}</span>
                </p>
              </div>

              {/* OTP Input */}
              <div className="flex gap-2 justify-center">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (otpInputs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    className="w-12 h-14 text-center text-xl font-semibold border-2 border-gray-300 rounded-xl focus:border-[#2B7FBD] focus:outline-none transition-colors"
                  />
                ))}
              </div>

              {/* Resend */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => toast.success('OTP resent successfully')}
                  className="text-sm text-[#2B7FBD] font-semibold hover:underline"
                >
                  Resend Code
                </button>
              </div>

              {/* Verify Button */}
              <Button
                onClick={handleVerifyOtp}
                disabled={isLoading}
                className="w-full bg-[#2B7FBD] hover:bg-[#1a5a8a] transition-all duration-300 rounded-xl h-12 text-white font-semibold text-base shadow-md hover:shadow-lg"
              >
                {isLoading ? 'Verifying...' : 'Verify & Create Account'}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}