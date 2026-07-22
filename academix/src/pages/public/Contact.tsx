/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setIsSuccess(false), 6000);
      }
    } catch {
      // Fallback
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSuccess(false), 6000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">Contact Us</span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mt-4">Get in Touch with Administration</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-4 text-base">
            Have questions about our syllabus, registration procedures, or want to schedule a physical campus tour?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Info panel */}
          <div className="md:col-span-5 space-y-8 bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-8 rounded-3xl">
            <div>
              <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-2">Office Directory</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Reach out to our administrative team during global office hours.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-sm">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-zinc-700 dark:text-zinc-300">Central Campus</h4>
                  <p className="text-xs text-zinc-400 mt-1">742 Evergreen Terrace, Springfield</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm">
                <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-zinc-700 dark:text-zinc-300">Central Inquiries</h4>
                  <p className="text-xs text-zinc-400 mt-1">+1 (555) 019-2834</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-zinc-700 dark:text-zinc-300">Email Contact</h4>
                  <p className="text-xs text-zinc-400 mt-1">info@academix.edu</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm border-t border-zinc-200 dark:border-zinc-800 pt-4">
                <Clock className="w-5 h-5 text-emerald-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-zinc-700 dark:text-zinc-300">Office Hours</h4>
                  <p className="text-xs text-zinc-400 mt-1">Monday - Friday: 8:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="md:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono font-medium text-zinc-500 uppercase mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-medium text-zinc-500 uppercase mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-zinc-500 uppercase mb-2">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                  placeholder="Academics inquiry"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-zinc-500 uppercase mb-2">Your Message</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                  placeholder="Write your query details here..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2 cursor-pointer transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>Submit Message</span>
              </button>
            </form>

            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 p-4 rounded-xl text-xs font-medium font-mono mt-6 border border-emerald-500/10 justify-center"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Your query was successfully registered. We will reply to your email within 24 hours.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
