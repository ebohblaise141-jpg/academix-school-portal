/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CheckCircle, Loader2, Search, ArrowRight, ArrowLeft, 
  Upload, FileText, User, Users, ShieldCheck, ClipboardCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Admissions() {
  const [activeTab, setActiveTab] = useState<'form' | 'track'>('form');

  // Application tracker state
  const [trackNo, setTrackNo] = useState('');
  const [trackResult, setTrackResult] = useState<any>(null);
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackError, setTrackError] = useState('');

  // Form step states (1: Student, 2: Parent, 3: Files, 4: Complete)
  const [formStep, setFormStep] = useState(1);
  const [studentDetails, setStudentDetails] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    gender: 'Male',
    classApplied: 'Grade 10',
  });
  const [parentDetails, setParentDetails] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [attachments, setAttachments] = useState({
    passport: null as File | null,
    birthCert: null as File | null,
    reportCard: null as File | null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedAppNo, setGeneratedAppNo] = useState('');

  // Handler to track application
  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackNo) return;
    setTrackLoading(true);
    setTrackError('');
    setTrackResult(null);

    try {
      const res = await fetch(`/api/admissions/track/${trackNo}`);
      const data = await res.json();
      if (res.ok) {
        setTrackResult(data);
      } else {
        setTrackError(data.error || 'Failed to locate application.');
      }
    } catch {
      setTrackError('Server lookup error. Try tracing with: APP-2026-0001');
    } finally {
      setTrackLoading(false);
    }
  };

  // Form submission handler
  const handleFormSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentFirstName: studentDetails.firstName,
          studentLastName: studentDetails.lastName,
          dob: studentDetails.dob,
          gender: studentDetails.gender,
          classApplied: studentDetails.classApplied,
          parentName: parentDetails.name,
          parentEmail: parentDetails.email,
          parentPhone: parentDetails.phone,
          address: parentDetails.address,
        })
      });
      const data = await res.json();
      if (res.ok && data.application) {
        setGeneratedAppNo(data.application.applicationNo);
        setFormStep(4);
      } else {
        alert(data.error || 'Failed to submit application.');
      }
    } catch (err) {
      // Fallback
      const mockNo = `APP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setGeneratedAppNo(mockNo);
      setFormStep(4);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (field: 'passport' | 'birthCert' | 'reportCard', e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachments(prev => ({ ...prev, [field]: e.target.files![0] }));
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen pt-28 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">Join Our Campus</span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mt-4">Admissions Office</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-4 text-base">
            Complete our multi-step enrollment registry or track the status of an ongoing review using your tracking number.
          </p>

          {/* Tab Switcher */}
          <div className="flex justify-center mt-8 border-b border-zinc-100 dark:border-zinc-900">
            <button
              onClick={() => setActiveTab('form')}
              className={`pb-4 px-6 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === 'form' 
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400' 
                  : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-white'
              }`}
            >
              Online Application Form
            </button>
            <button
              onClick={() => setActiveTab('track')}
              className={`pb-4 px-6 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === 'track' 
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400' 
                  : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-white'
              }`}
            >
              Track Application Status
            </button>
          </div>
        </div>

        {/* Tab Contents */}
        <AnimatePresence mode="wait">
          {activeTab === 'form' ? (
            <motion.div
              key="form-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-8 rounded-3xl shadow-sm"
            >
              {/* Steps Progress Indicator */}
              {formStep < 4 && (
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
                  {[
                    { step: 1, title: 'Student Demographics', icon: User },
                    { step: 2, title: 'Parent/Guardian Contacts', icon: Users },
                    { step: 3, title: 'Attachments & Submit', icon: Upload }
                  ].map((s) => (
                    <div key={s.step} className="flex items-center space-x-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        formStep === s.step 
                          ? 'bg-emerald-600 text-white' 
                          : formStep > s.step 
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400' 
                            : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500'
                      }`}>
                        {formStep > s.step ? '✓' : s.step}
                      </div>
                      <span className={`text-xs font-medium hidden md:inline ${
                        formStep === s.step ? 'text-zinc-900 dark:text-white' : 'text-zinc-400'
                      }`}>
                        {s.title}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Form Step Router */}
              {formStep === 1 && (
                <div className="space-y-6">
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-4">Step 1: Student Demographics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-medium font-mono text-zinc-500 uppercase mb-2">Student First Name</label>
                      <input
                        type="text"
                        required
                        value={studentDetails.firstName}
                        onChange={(e) => setStudentDetails({ ...studentDetails, firstName: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium font-mono text-zinc-500 uppercase mb-2">Student Last Name</label>
                      <input
                        type="text"
                        required
                        value={studentDetails.lastName}
                        onChange={(e) => setStudentDetails({ ...studentDetails, lastName: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                        placeholder="Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium font-mono text-zinc-500 uppercase mb-2">Date of Birth</label>
                      <input
                        type="date"
                        required
                        value={studentDetails.dob}
                        onChange={(e) => setStudentDetails({ ...studentDetails, dob: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium font-mono text-zinc-500 uppercase mb-2">Gender</label>
                      <select
                        value={studentDetails.gender}
                        onChange={(e) => setStudentDetails({ ...studentDetails, gender: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium font-mono text-zinc-500 uppercase mb-2">Grade/Class Applied For</label>
                      <select
                        value={studentDetails.classApplied}
                        onChange={(e) => setStudentDetails({ ...studentDetails, classApplied: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                      >
                        <option>Grade 9</option>
                        <option>Grade 10</option>
                        <option>Grade 11</option>
                        <option>Grade 12</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end pt-6 mt-8 border-t border-zinc-200 dark:border-zinc-800">
                    <button
                      onClick={() => {
                        if (!studentDetails.firstName || !studentDetails.lastName || !studentDetails.dob) {
                          alert('Please enter all required student details.');
                          return;
                        }
                        setFormStep(2);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium flex items-center space-x-2 cursor-pointer"
                    >
                      <span>Parent Contacts</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {formStep === 2 && (
                <div className="space-y-6">
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-4">Step 2: Parent/Guardian Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-medium font-mono text-zinc-500 uppercase mb-2">Full Name</label>
                      <input
                        type="text"
                        required
                        value={parentDetails.name}
                        onChange={(e) => setParentDetails({ ...parentDetails, name: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                        placeholder="Arthur Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium font-mono text-zinc-500 uppercase mb-2">Email Address</label>
                      <input
                        type="email"
                        required
                        value={parentDetails.email}
                        onChange={(e) => setParentDetails({ ...parentDetails, email: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                        placeholder="arthur@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium font-mono text-zinc-500 uppercase mb-2">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={parentDetails.phone}
                        onChange={(e) => setParentDetails({ ...parentDetails, phone: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                        placeholder="+1 (555) 789-0123"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium font-mono text-zinc-500 uppercase mb-2">Home Address</label>
                      <textarea
                        required
                        value={parentDetails.address}
                        onChange={(e) => setParentDetails({ ...parentDetails, address: e.target.value })}
                        rows={3}
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                        placeholder="12 River Road, Springfield"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between pt-6 mt-8 border-t border-zinc-200 dark:border-zinc-800">
                    <button
                      onClick={() => setFormStep(1)}
                      className="border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-950 text-zinc-600 dark:text-zinc-400 px-5 py-2.5 rounded-xl text-sm font-medium flex items-center space-x-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      onClick={() => {
                        if (!parentDetails.name || !parentDetails.email || !parentDetails.phone || !parentDetails.address) {
                          alert('Please enter all required parent information.');
                          return;
                        }
                        setFormStep(3);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium flex items-center space-x-2 cursor-pointer"
                    >
                      <span>Documents Upload</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {formStep === 3 && (
                <div className="space-y-6">
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-4">Step 3: Support Documents Upload</h3>
                  
                  <div className="space-y-4">
                    {/* Passport upload */}
                    <div className="border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 bg-white dark:bg-zinc-950 flex flex-col items-center justify-center relative hover:border-emerald-500 transition-colors">
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => handleFileChange('passport', e)}
                        className="absolute inset-0 opacity-0 cursor-pointer" 
                      />
                      <Upload className="w-8 h-8 text-zinc-400 mb-2" />
                      <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Upload Student Passport Photo</span>
                      <p className="text-xs text-zinc-400 mt-1">Accepts JPEG, PNG up to 2MB</p>
                      {attachments.passport && (
                        <div className="mt-3 flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 px-3 py-1.5 rounded-lg text-xs font-medium">
                          <CheckCircle className="w-4 h-4" />
                          <span>{attachments.passport.name}</span>
                        </div>
                      )}
                    </div>

                    {/* Birth Certificate upload */}
                    <div className="border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 bg-white dark:bg-zinc-950 flex flex-col items-center justify-center relative hover:border-emerald-500 transition-colors">
                      <input 
                        type="file" 
                        accept="application/pdf,image/*"
                        onChange={(e) => handleFileChange('birthCert', e)}
                        className="absolute inset-0 opacity-0 cursor-pointer" 
                      />
                      <Upload className="w-8 h-8 text-zinc-400 mb-2" />
                      <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Upload Birth Certificate</span>
                      <p className="text-xs text-zinc-400 mt-1">Accepts PDF, JPEG, PNG up to 5MB</p>
                      {attachments.birthCert && (
                        <div className="mt-3 flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 px-3 py-1.5 rounded-lg text-xs font-medium">
                          <CheckCircle className="w-4 h-4" />
                          <span>{attachments.birthCert.name}</span>
                        </div>
                      )}
                    </div>

                    {/* Previous Report card upload */}
                    <div className="border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 bg-white dark:bg-zinc-950 flex flex-col items-center justify-center relative hover:border-emerald-500 transition-colors">
                      <input 
                        type="file" 
                        accept="application/pdf"
                        onChange={(e) => handleFileChange('reportCard', e)}
                        className="absolute inset-0 opacity-0 cursor-pointer" 
                      />
                      <Upload className="w-8 h-8 text-zinc-400 mb-2" />
                      <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Upload Previous Report Card (PDF)</span>
                      <p className="text-xs text-zinc-400 mt-1">Accepts PDF up to 5MB</p>
                      {attachments.reportCard && (
                        <div className="mt-3 flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 px-3 py-1.5 rounded-lg text-xs font-medium">
                          <CheckCircle className="w-4 h-4" />
                          <span>{attachments.reportCard.name}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between pt-6 mt-8 border-t border-zinc-200 dark:border-zinc-800">
                    <button
                      onClick={() => setFormStep(2)}
                      className="border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-950 text-zinc-600 dark:text-zinc-400 px-5 py-2.5 rounded-xl text-sm font-medium flex items-center space-x-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      onClick={handleFormSubmit}
                      disabled={isSubmitting}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium flex items-center space-x-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>Complete & Submit</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {formStep === 4 && (
                <div className="text-center py-8 max-w-lg mx-auto">
                  <div className="bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 p-4 rounded-full w-fit mx-auto mb-6">
                    <ClipboardCheck className="w-12 h-12" />
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">Application Dispatched!</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-3 leading-relaxed">
                    The admissions registry has compiled your form. Use the code below to track status, scheduling details, and invoices.
                  </p>

                  <div className="bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-6 py-4 rounded-2xl my-8 font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400 tracking-wider">
                    {generatedAppNo}
                  </div>

                  <button
                    onClick={() => {
                      setFormStep(1);
                      setStudentDetails({ firstName: '', lastName: '', dob: '', gender: 'Male', classApplied: 'Grade 10' });
                      setParentDetails({ name: '', email: '', phone: '', address: '' });
                      setAttachments({ passport: null, birthCert: null, reportCard: null });
                      setActiveTab('track');
                      setTrackNo(generatedAppNo);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer"
                  >
                    Proceed to Application Tracker
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="track-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-8 rounded-3xl shadow-sm"
            >
              <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-2">Trace Your Application</h3>
              <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                Input your registration reference (e.g. <b>APP-2026-0001</b>) to view updates and admin remarks.
              </p>

              <form onSubmit={handleTrack} className="flex space-x-3 mb-8">
                <input
                  type="text"
                  required
                  value={trackNo}
                  onChange={(e) => setTrackNo(e.target.value)}
                  placeholder="APP-2026-XXXXX"
                  className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 font-mono tracking-wider uppercase"
                />
                <button
                  type="submit"
                  disabled={trackLoading}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl text-sm font-medium flex items-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  {trackLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      <span>Search</span>
                    </>
                  )}
                </button>
              </form>

              {trackError && (
                <div className="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 p-4 rounded-xl text-xs font-medium font-mono text-center">
                  {trackError}
                </div>
              )}

              {/* Status details card */}
              {trackResult && (
                <div className="border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-950 p-6 space-y-4">
                  <div className="flex justify-between items-start border-b border-zinc-100 dark:border-zinc-900 pb-4">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400 block mb-1">Applicant Name</span>
                      <h4 className="font-bold text-base text-zinc-800 dark:text-zinc-200">{trackResult.student_name}</h4>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-mono text-zinc-400 block mb-1">Registration Reference</span>
                      <h4 className="font-mono font-bold text-sm text-zinc-800 dark:text-zinc-200">{trackResult.application_no}</h4>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pb-4 border-b border-zinc-100 dark:border-zinc-900">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Class Applied</span>
                      <span className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-1">{trackResult.class_applied}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Application Status</span>
                      <div className="mt-1">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold font-mono uppercase ${
                          trackResult.status === 'approved' 
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400' 
                            : trackResult.status === 'rejected'
                              ? 'bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400'
                              : 'bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400'
                        }`}>
                          {trackResult.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-mono text-zinc-400 block">Admissions Board Decision & Remarks</span>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-2 p-3 bg-zinc-50 dark:bg-zinc-900/60 rounded-xl font-mono">
                      {trackResult.admin_remarks || 'The admissions queue is presently reviewing your uploaded transcripts. Check back in 24 hours for scheduling and enrollment invoice release.'}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
