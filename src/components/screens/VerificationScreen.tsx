import React, { useState } from 'react';
import { CheckCircle2, Clock, AlertCircle, Shield, Award } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

export function VerificationScreen() {
  const [activeTab, setActiveTab] = useState<'verify' | 'verified-doctors'>('verify');
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    licenseNumber: '',
    licenseState: '',
    specialty: '',
    yearsOfExperience: '',
    medicalSchool: '',
    residency: ''
  });

  const verifiedDoctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      credentials: 'MD, Board Certified',
      location: 'New York, NY',
      yearsExp: 12,
      avatar: '👩‍⚕️',
      verified: true,
      badge: '✓ Verified Cardiologist',
      followers: 2500,
      rating: 4.9,
      posts: 156
    },
    {
      id: 2,
      name: 'Dr. Robert Kumar',
      specialty: 'Neurology',
      credentials: 'MD, Board Certified',
      location: 'Los Angeles, CA',
      yearsExp: 15,
      avatar: '👨‍⚕️',
      verified: true,
      badge: '✓ Verified Neurologist',
      followers: 1800,
      rating: 4.8,
      posts: 143
    },
    {
      id: 3,
      name: 'Dr. Emily White',
      specialty: 'Pediatrics',
      credentials: 'MD, Board Certified',
      location: 'Boston, MA',
      yearsExp: 10,
      avatar: '👩‍⚕️',
      verified: true,
      badge: '✓ Verified Pediatrician',
      followers: 1600,
      rating: 4.7,
      posts: 127
    },
    {
      id: 4,
      name: 'Dr. Michael Chen',
      specialty: 'Orthopedic Surgery',
      credentials: 'MD, Board Certified',
      location: 'Chicago, IL',
      yearsExp: 16,
      avatar: '👨‍⚕️',
      verified: true,
      badge: '✓ Verified Orthopedic Surgeon',
      followers: 2100,
      rating: 4.9,
      posts: 178
    }
  ];

  const specialties = [
    'MD - Doctor of Medicine',
    'DO - Doctor of Osteopathic Medicine',
    'Nurse Practitioner',
    'Physician Assistant',
    'Dentist',
    'Pharmacist',
    'Psychologist'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      alert('Verification submitted! We will verify your credentials within 24-48 hours.');
      setStep(1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="text-indigo-600" size={28} />
            <h1 className="text-2xl font-bold text-slate-900">Professional Verification</h1>
          </div>
          <p className="text-slate-600">Verify your credentials to build trust in the community</p>

          {/* Tabs */}
          <div className="flex gap-4 mt-6 border-b border-slate-200">
            <button
              onClick={() => setActiveTab('verify')}
              className={`px-4 py-3 font-semibold border-b-2 transition ${
                activeTab === 'verify'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Get Verified
            </button>
            <button
              onClick={() => setActiveTab('verified-doctors')}
              className={`px-4 py-3 font-semibold border-b-2 transition ${
                activeTab === 'verified-doctors'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Verified Doctors
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {activeTab === 'verify' && (
          <div className="grid md:grid-cols-3 gap-8">
            {/* Left: Progress */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <h3 className="font-bold text-slate-900 mb-6">Verification Steps</h3>
                
                <div className="space-y-4">
                  {[1, 2, 3].map(s => (
                    <div key={s} className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold transition ${
                        s < step ? 'bg-green-500 text-white' :
                        s === step ? 'bg-indigo-600 text-white' :
                        'bg-slate-200 text-slate-600'
                      }`}>
                        {s < step ? '✓' : s}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">
                          {s === 1 ? 'License Info' : s === 2 ? 'Education' : 'Confirmation'}
                        </p>
                        <p className="text-xs text-slate-600">
                          {s === 1 ? 'Provide license details' : s === 2 ? 'Education history' : 'Review & submit'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Benefits */}
                <div className="mt-8 pt-6 border-t border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-4">Benefits</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="text-green-500 flex-shrink-0 mt-0.5" size={16} />
                      <span className="text-slate-700">Verified badge on profile</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="text-green-500 flex-shrink-0 mt-0.5" size={16} />
                      <span className="text-slate-700">Higher trust & credibility</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="text-green-500 flex-shrink-0 mt-0.5" size={16} />
                      <span className="text-slate-700">Access to verified-only features</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="text-green-500 flex-shrink-0 mt-0.5" size={16} />
                      <span className="text-slate-700">Priority in recommendations</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-lg border border-slate-200 p-8">
                {step === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900">License Information</h3>
                    
                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">
                        Professional Credential Type *
                      </label>
                      <select
                        name="specialty"
                        value={formData.specialty}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      >
                        <option value="">Select credential...</option>
                        {specialties.map(spec => (
                          <option key={spec}>{spec}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">
                        License Number *
                      </label>
                      <input
                        type="text"
                        name="licenseNumber"
                        placeholder="Enter your license number"
                        value={formData.licenseNumber}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">
                        License State/Country *
                      </label>
                      <input
                        type="text"
                        name="licenseState"
                        placeholder="e.g., California, New York, Ontario"
                        value={formData.licenseState}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900">Education & Experience</h3>
                    
                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">
                        Medical School/University *
                      </label>
                      <input
                        type="text"
                        name="medicalSchool"
                        placeholder="Enter your medical school"
                        value={formData.medicalSchool}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">
                        Residency/Specialization *
                      </label>
                      <input
                        type="text"
                        name="residency"
                        placeholder="e.g., Internal Medicine, Cardiology"
                        value={formData.residency}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">
                        Years of Experience *
                      </label>
                      <input
                        type="number"
                        name="yearsOfExperience"
                        placeholder="e.g., 10"
                        value={formData.yearsOfExperience}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900">Review & Confirm</h3>
                    
                    <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                      <div className="flex gap-3">
                        <Clock className="text-indigo-600 flex-shrink-0" size={20} />
                        <div>
                          <p className="font-semibold text-indigo-900">Verification Timeline</p>
                          <p className="text-sm text-indigo-700">We verify credentials within 24-48 hours. You'll receive an email notification once verified.</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-slate-900">Your Information:</h4>
                      <div className="bg-slate-50 rounded-lg p-4 space-y-2 text-sm">
                        <p><span className="text-slate-600">Credential:</span> <span className="font-semibold">{formData.specialty}</span></p>
                        <p><span className="text-slate-600">License #:</span> <span className="font-semibold">••••••{formData.licenseNumber.slice(-4)}</span></p>
                        <p><span className="text-slate-600">Location:</span> <span className="font-semibold">{formData.licenseState}</span></p>
                        <p><span className="text-slate-600">School:</span> <span className="font-semibold">{formData.medicalSchool}</span></p>
                        <p><span className="text-slate-600">Experience:</span> <span className="font-semibold">{formData.yearsOfExperience} years</span></p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <input type="checkbox" id="agree" className="mt-1" />
                      <label htmlFor="agree" className="text-sm text-slate-700">
                        I confirm that all information provided is accurate and complete. I understand providing false information may result in account suspension.
                      </label>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 mt-8 pt-6 border-t border-slate-200">
                  <Button
                    onClick={() => setStep(Math.max(1, step - 1))}
                    disabled={step === 1}
                    className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-900 py-2 rounded-lg font-semibold"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold"
                  >
                    {step === 3 ? 'Submit for Verification' : 'Continue'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'verified-doctors' && (
          <div className="grid gap-4">
            <div className="flex items-center gap-3 mb-6">
              <Award className="text-indigo-600" size={28} />
              <h2 className="text-2xl font-bold text-slate-900">Verified Medical Professionals</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {verifiedDoctors.map(doctor => (
                <div key={doctor.id} className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-lg transition">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{doctor.avatar}</div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-slate-900">{doctor.name}</h3>
                          <CheckCircle2 className="text-indigo-600" size={20} />
                        </div>
                        <p className="text-sm text-slate-600">{doctor.specialty}</p>
                        <p className="text-xs text-slate-500">{doctor.yearsExp} years experience</p>
                      </div>
                    </div>
                  </div>

                  <Badge className="bg-indigo-100 text-indigo-700 mb-4">{doctor.badge}</Badge>

                  <p className="text-sm text-slate-600 mb-4">{doctor.credentials} • {doctor.location}</p>

                  <div className="grid grid-cols-3 gap-2 mb-4 text-center text-sm">
                    <div className="bg-slate-50 rounded p-2">
                      <p className="font-bold text-slate-900">{doctor.followers}</p>
                      <p className="text-xs text-slate-600">Followers</p>
                    </div>
                    <div className="bg-slate-50 rounded p-2">
                      <p className="font-bold text-slate-900">⭐{doctor.rating}</p>
                      <p className="text-xs text-slate-600">Rating</p>
                    </div>
                    <div className="bg-slate-50 rounded p-2">
                      <p className="font-bold text-slate-900">{doctor.posts}</p>
                      <p className="text-xs text-slate-600">Posts</p>
                    </div>
                  </div>

                  <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold">
                    View Profile
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default VerificationScreen;
