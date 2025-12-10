import { useState } from 'react';
import { ArrowLeft, Mail, CheckCircle } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

interface ForgotPasswordScreenProps {
  onBack: () => void;
  onSubmit: (email: string) => Promise<void>;
}

export function ForgotPasswordScreen({ onBack, onSubmit }: ForgotPasswordScreenProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }

    setIsLoading(true);
    try {
      await onSubmit(email);
      setEmailSent(true);
      toast.success('Password reset link sent to your email');
    } catch (error) {
      toast.error('Failed to send reset link. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white shadow-lg rounded-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center gap-4 px-6 py-4 border-b border-gray-200 bg-white">
          <button
            onClick={onBack}
            className="p-2 rounded-full hover:bg-gray-100 transition"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-lg font-semibold text-gray-800">Reset Password</h1>
        </div>

        <div className="px-6 py-10">
          <AnimatePresence mode="wait">
            {!emailSent ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center shadow-sm">
                    <Mail className="w-12 h-12 text-[#2B7FBD]" />
                  </div>
                </div>

                {/* Text */}
                <h2 className="text-center text-gray-800 text-xl font-medium mb-2">
                  Trouble logging in?
                </h2>
                <p className="text-center text-gray-500 text-sm mb-8 px-2">
                  Enter your email and we'll send you a secure link to reset your password.
                </p>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <Input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-xl border-gray-300 focus:ring-2 focus:ring-[#2B7FBD] focus:border-[#2B7FBD]"
                    required
                  />

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#2B7FBD] hover:bg-[#1a5a8a] text-white rounded-xl h-12 shadow-md transition disabled:opacity-50"
                  >
                    {isLoading ? 'Sending...' : 'Send Reset Link'}
                  </Button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-4 my-8">
                  <div className="flex-1 h-px bg-gray-300" />
                  <span className="text-sm text-gray-400">OR</span>
                  <div className="flex-1 h-px bg-gray-300" />
                </div>

                {/* Back to Login */}
                <button
                  onClick={onBack}
                  className="w-full text-sm text-[#2B7FBD] font-medium hover:underline transition"
                >
                  Back to Login
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                {/* Success Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center shadow-sm">
                    <CheckCircle className="w-12 h-12 text-green-600" />
                  </div>
                </div>

                {/* Success Text */}
                <h2 className="text-gray-800 text-xl font-medium mb-2">
                  Check your email
                </h2>
                <p className="text-gray-500 text-sm mb-8 px-2">
                  We've sent a password reset link to<br />
                  <span className="font-semibold text-gray-900">{email}</span>
                </p>

                <p className="text-xs text-gray-500 mb-8">
                  Didn't receive the email? Check your spam folder or{' '}
                  <button
                    onClick={() => {
                      setEmailSent(false);
                      handleSubmit(new Event('submit') as any);
                    }}
                    className="text-[#2B7FBD] font-semibold hover:underline"
                  >
                    resend
                  </button>
                </p>

                {/* Back to Login */}
                <Button
                  onClick={onBack}
                  className="w-full bg-[#2B7FBD] hover:bg-[#1a5a8a] text-white rounded-xl h-12 shadow-md transition"
                >
                  Back to Login
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
