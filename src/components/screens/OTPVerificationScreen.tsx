import React, { useState, useEffect } from 'react';
import { Mail, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { RadiGuruLogo } from '../RadiGuruLogo';

interface OTPVerificationScreenProps {
  email: string;
  onVerified: () => void;
  onBack: () => void;
}

export function OTPVerificationScreen({ email, onVerified, onBack }: OTPVerificationScreenProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [resendDisabled, setResendDisabled] = useState(true);
  const [resendCountdown, setResendCountdown] = useState(30);

  // Timer for OTP expiry
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  // Timer for resend button
  useEffect(() => {
    if (!resendDisabled) return;

    const timer = setTimeout(() => {
      setResendCountdown(resendCountdown - 1);
      if (resendCountdown <= 1) {
        setResendDisabled(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendCountdown, resendDisabled]);

  const handleOTPChange = (index: number, value: string) => {
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text/plain').replace(/\D/g, '');

    if (pastedText.length <= 6) {
      const newOtp = pastedText.split('').concat(Array(6 - pastedText.length).fill(''));
      setOtp(newOtp as string[]);

      // Focus the last filled input
      const lastFilledIndex = Math.min(pastedText.length - 1, 5);
      const input = document.getElementById(`otp-${lastFilledIndex}`);
      if (input) input.focus();
    }
  };

  const otpCode = otp.join('');
  const isComplete = otpCode.length === 6;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleVerifyOTP = async () => {
    if (!isComplete) {
      setError('Please enter all 6 digits');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: otpCode })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Verification failed');
        setOtp(['', '', '', '', '', '']);
        return;
      }

      setSuccess(true);
      setTimeout(onVerified, 2000);

    } catch (err: any) {
      setError(err.message || 'Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setResendDisabled(true);
    setResendCountdown(30);
    setError('');

    try {
      const response = await fetch('/api/auth/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || 'Failed to resend OTP');
        setResendDisabled(false);
        return;
      }

      setTimeLeft(600);
      setOtp(['', '', '', '', '', '']);

    } catch (err) {
      setError('Failed to resend OTP. Please try again.');
      setResendDisabled(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <RadiGuruLogo size="large" showText />
        </div>

        {/* Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 border border-slate-200">
          {!success ? (
            <>
              {/* Header */}
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4"
                >
                  <Mail className="text-blue-600" size={32} />
                </motion.div>
                <h1 className="text-2xl font-bold text-slate-900 mb-2">
                  Verify Your Email
                </h1>
                <p className="text-slate-600">
                  We've sent a 6-digit code to<br />
                  <span className="font-semibold">{email}</span>
                </p>
              </div>

              {/* Timer */}
              <div className="mb-6 text-center">
                <p className="text-sm text-slate-600 mb-2">
                  Code expires in:
                </p>
                <p className={`text-2xl font-bold ${
                  timeLeft < 60 ? 'text-red-600' : 'text-green-600'
                }`}>
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </p>
              </div>

              {/* OTP Input */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-900 mb-4">
                  Enter 6-Digit Code
                </label>
                <div className="flex gap-2 justify-center" onPaste={handlePaste}>
                  {otp.map((digit, index) => (
                    <motion.input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOTPChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="w-12 h-12 text-center text-lg font-bold border-2 border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition"
                      autoComplete="off"
                    />
                  ))}
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 border border-red-200 rounded-lg p-3 mb-6 flex gap-2"
                >
                  <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
                  <p className="text-sm text-red-700">{error}</p>
                </motion.div>
              )}

              {/* Verify Button */}
              <Button
                onClick={handleVerifyOTP}
                disabled={!isComplete || isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white py-2 rounded-lg font-semibold mb-4 transition"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw size={16} className="animate-spin" />
                    Verifying...
                  </span>
                ) : (
                  'Verify Email'
                )}
              </Button>

              {/* Resend Option */}
              <div className="text-center border-t border-slate-200 pt-4">
                <p className="text-sm text-slate-600 mb-3">
                  Didn't receive the code?
                </p>
                <button
                  onClick={handleResendOTP}
                  disabled={resendDisabled}
                  className="text-blue-600 hover:text-blue-700 disabled:text-gray-400 font-semibold text-sm transition"
                >
                  {resendDisabled ? (
                    `Resend in ${resendCountdown}s`
                  ) : (
                    'Resend OTP'
                  )}
                </button>
              </div>

              {/* Back Button */}
              <button
                onClick={onBack}
                className="w-full mt-4 text-slate-600 hover:text-slate-900 text-sm font-medium transition"
              >
                Back to Sign Up
              </button>
            </>
          ) : (
            /* Success State */
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle2 className="text-green-600" size={32} />
              </motion.div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                Email Verified!
              </h2>
              <p className="text-slate-600 mb-6">
                Your account has been successfully verified.
              </p>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-sm text-slate-600 mt-4">
                Redirecting...
              </p>
            </motion.div>
          )}
        </div>

        {/* Tips */}
        <div className="mt-6 bg-blue-50 rounded-lg p-4 border border-blue-200">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">💡 Tips:</h4>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• Check your spam folder if you don't see the email</li>
            <li>• Make sure to verify within 10 minutes</li>
            <li>• You can paste the 6 digits directly</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export default OTPVerificationScreen;
