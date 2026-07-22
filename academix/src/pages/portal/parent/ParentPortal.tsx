/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, BookOpen, Calendar, Clock, DollarSign, Award, LogOut, 
  MessageSquare, Send, CheckCircle, Bell, ShieldAlert, Heart, Menu, X 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Result, Attendance, Payment, Announcement } from '../../../types.js';
import Logo from '../../../components/Logo';

export default function ParentPortal() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'results' | 'attendance' | 'payments' | 'messages'>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const parentName = localStorage.getItem('user_name') || 'Carlos Rivera';
  const parentEmail = localStorage.getItem('user_email') || 'parent@school.com';
  const parentAvatar = localStorage.getItem('user_avatar') || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150';

  const [results, setResults] = useState<Result[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  // Parent teacher chat states
  const [messages, setMessages] = useState<Array<{ sender: 'parent' | 'teacher'; text: string; time: string }>>([
    { sender: 'teacher', text: 'Hello Mr. Rivera, Alex performed exceptionally well in the calculus quiz yesterday. Just wanted to share the progress!', time: 'Yesterday' },
    { sender: 'parent', text: 'Thank you Professor Vance! We appreciate the extra help.', time: 'Yesterday' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('user_role');
    if (!token || role !== 'parent') {
      navigate('/login');
      return;
    }

    async function loadWardData() {
      try {
        const [resResults, resAtt, resPay, resAnn] = await Promise.all([
          fetch('/api/students/std-1/results'),
          fetch('/api/students/std-1/attendance'),
          fetch('/api/students/std-1/payments'),
          fetch('/api/announcements?audience=parents')
        ]);

        const [dataRes, dataAtt, dataPay, dataAnn] = await Promise.all([
          resResults.json(),
          resAtt.json(),
          resPay.json(),
          resAnn.json()
        ]);

        setResults(dataRes);
        setAttendance(dataAtt);
        setPayments(dataPay);
        setAnnouncements(dataAnn);
      } catch {
        // Fallback
      } finally {
        setLoading(false);
      }
    }
    loadWardData();
  }, [navigate]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage) return;
    
    const newMsg = { sender: 'parent' as const, text: newMessage, time: 'Just now' };
    setMessages(prev => [...prev, newMsg]);
    setNewMessage('');

    // Simulate quick auto-reply from teacher
    setTimeout(() => {
      setMessages(prev => [...prev, {
        sender: 'teacher',
        text: 'Thank you for your message. I am currently in a physics lecture but will review and reply within my office hours.',
        time: 'Just now'
      }]);
    }, 1500);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const attendanceRate = attendance.length > 0 
    ? (attendance.filter(a => a.status === 'present').length / attendance.length) * 100 
    : 95;

  const averageGrade = results.length > 0
    ? (results.reduce((sum, r) => sum + (r.marksObtained / r.maxMarks) * 100, 0) / results.length).toFixed(1)
    : '86.4';

  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen flex flex-col md:flex-row">
      
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-zinc-900 text-white flex items-center justify-between px-5 py-4 border-b border-zinc-800 sticky top-0 z-30">
        <div className="flex flex-col">
          <Logo className="h-7 w-auto self-start" variant="dark" />
          <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase mt-0.5">Parent Portal</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="p-2 -mr-2 text-zinc-400 hover:text-white focus:outline-none cursor-pointer"
          id="parent-mobile-menu-open"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Backdrop for mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-zinc-900 text-white flex flex-col justify-between p-6 shrink-0 border-r border-zinc-800 transform transition-transform duration-300 md:translate-x-0 md:static md:flex md:w-64 ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="space-y-8">
          {/* Logo with close button on mobile */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <Logo className="h-8 w-auto self-start" variant="dark" />
              <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mt-1">Parent Portal</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User badge */}
          <div className="flex items-center space-x-3 pb-6 border-b border-zinc-800">
            <img 
              src={parentAvatar} 
              alt={parentName} 
              className="w-10 h-10 rounded-full object-cover border border-zinc-700"
            />
            <div>
              <h4 className="font-bold text-xs truncate max-w-[130px]">{parentName}</h4>
              <span className="text-[10px] text-zinc-400 font-mono block">Ward: Alex Rivera</span>
            </div>
          </div>

          <ul className="space-y-1">
            {[
              { id: 'dashboard', name: 'Dashboard', icon: User },
              { id: 'results', name: 'Ward Grades', icon: Award },
              { id: 'attendance', name: 'Ward Attendance', icon: Clock },
              { id: 'payments', name: 'Payment History', icon: DollarSign },
              { id: 'messages', name: 'Teacher Mailbox', icon: MessageSquare },
            ].map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      setActiveTab(link.id as any);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                      isActive 
                        ? 'bg-emerald-600 text-white' 
                        : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{link.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-950/20 hover:text-red-300 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit Portal</span>
        </button>
      </aside>

      {/* Main Panel Content */}
      <main className="flex-1 p-6 md:p-10 max-h-screen overflow-y-auto">
        {loading ? (
          <div className="flex justify-center items-center h-full text-zinc-400">
            <span>Loading database...</span>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Ward Performance Dashboard</h1>
                  <p className="text-xs text-zinc-400 mt-1">Review the active academic status of <b>Alex Rivera (Grade 12)</b>.</p>
                </div>

                {/* KPI Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Attendance Rate</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5">{attendanceRate.toFixed(1)}%</h4>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">GPA Average Score</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5">{averageGrade}%</h4>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <DollarSign className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Outstanding Invoices</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5">${payments.filter(p => p.status === 'pending').reduce((s, p) => s + p.amount, 0)}</h4>
                    </div>
                  </div>
                </div>

                {/* Quick Ward report details */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <h3 className="font-bold text-sm tracking-wider uppercase font-mono text-zinc-400">School News</h3>
                    <div className="space-y-4">
                      {announcements.map((ann) => (
                        <div key={ann.id} className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl">
                          <h4 className="font-bold text-sm text-zinc-800 dark:text-zinc-200">{ann.title}</h4>
                          <span className="text-[10px] text-zinc-400 font-mono block mt-1">{new Date(ann.createdAt).toLocaleDateString()}</span>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-4 leading-relaxed">{ann.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="font-bold text-sm tracking-wider uppercase font-mono text-zinc-400">Ward Syllabus Timeline</h3>
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl text-xs space-y-4">
                      <div className="p-3 bg-zinc-50 dark:bg-zinc-950 rounded-xl border border-zinc-100 dark:border-zinc-900">
                        <span className="font-bold text-zinc-700 dark:text-zinc-300">Continuous Assessment Review</span>
                        <p className="text-[10px] text-zinc-400 mt-1">Syllabus assessments for Term 1 have been signed by Principal Sarah Jenkins.</p>
                      </div>
                      <div className="p-3 bg-zinc-50 dark:bg-zinc-950 rounded-xl border border-zinc-100 dark:border-zinc-900">
                        <span className="font-bold text-zinc-700 dark:text-zinc-300">AP Calculus Examination Prep</span>
                        <p className="text-[10px] text-zinc-400 mt-1">Olympiad revision classes are hosted daily from 14:30 - 15:30.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Ward Grades Tab */}
            {activeTab === 'results' && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Ward Academic Results</h1>
                  <p className="text-xs text-zinc-400 mt-1">Track examination grades and performance marks.</p>
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-zinc-800/40 border-b border-zinc-100 dark:border-zinc-800 text-xs font-mono text-zinc-500 uppercase">
                          <th className="px-6 py-4">Subject</th>
                          <th className="px-6 py-4">Assessment Type</th>
                          <th className="px-6 py-4">Marks Obtained</th>
                          <th className="px-6 py-4">Letter Grade</th>
                          <th className="px-6 py-4">Instructor Remarks</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
                        {results.map((res) => (
                          <tr key={res.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                            <td className="px-6 py-4 font-semibold text-zinc-800 dark:text-zinc-200">{res.subjectName}</td>
                            <td className="px-6 py-4 capitalize">{res.examType.replace('_', ' ')}</td>
                            <td className="px-6 py-4 font-mono font-medium">{res.marksObtained}/{res.maxMarks}</td>
                            <td className="px-6 py-4">
                              <span className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-lg font-bold font-mono text-xs">
                                {res.grade}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-zinc-500 italic">{res.remarks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Ward Attendance Tab */}
            {activeTab === 'attendance' && (
              <motion.div
                key="attendance"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Ward Attendance Reports</h1>
                  <p className="text-xs text-zinc-400 mt-1">Review lecture presence statistics and timestamps.</p>
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-zinc-800/40 border-b border-zinc-100 dark:border-zinc-800 text-xs font-mono text-zinc-500 uppercase">
                          <th className="px-6 py-4">Date</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Instructor Remarks</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
                        {attendance.map((att) => (
                          <tr key={att.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                            <td className="px-6 py-4 font-mono font-medium">{new Date(att.date).toLocaleDateString()}</td>
                            <td className="px-6 py-4">
                              <span className={`inline-block px-2.5 py-1 rounded-lg font-bold font-mono text-[10px] uppercase ${
                                att.status === 'present' 
                                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400' 
                                  : att.status === 'late'
                                    ? 'bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400'
                                    : 'bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400'
                              }`}>
                                {att.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-zinc-500 italic">{att.remarks || 'Signed on system.'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Ward Billing/Payments Tab */}
            {activeTab === 'payments' && (
              <motion.div
                key="payments"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Payment Records</h1>
                  <p className="text-xs text-zinc-400 mt-1">Review invoices and transaction histories.</p>
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-zinc-800/40 border-b border-zinc-100 dark:border-zinc-800 text-xs font-mono text-zinc-500 uppercase">
                          <th className="px-6 py-4">Invoice No</th>
                          <th className="px-6 py-4">Fee Type</th>
                          <th className="px-6 py-4">Amount</th>
                          <th className="px-6 py-4">Due Date</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Transaction ID</th>
                          <th className="px-6 py-4">Date Paid</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
                        {payments.map((p) => (
                          <tr key={p.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                            <td className="px-6 py-4 font-mono font-bold text-zinc-800 dark:text-zinc-200">{p.invoiceNo}</td>
                            <td className="px-6 py-4 capitalize">{p.feeType}</td>
                            <td className="px-6 py-4 font-mono font-medium">${p.amount.toLocaleString()}</td>
                            <td className="px-6 py-4 font-mono">{new Date(p.dueDate).toLocaleDateString()}</td>
                            <td className="px-6 py-4">
                              <span className={`inline-block px-2.5 py-1 rounded-lg font-bold font-mono text-[10px] uppercase ${
                                p.status === 'paid' 
                                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400' 
                                  : 'bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400'
                              }`}>
                                {p.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 font-mono text-zinc-400">{p.transactionId || '—'}</td>
                            <td className="px-6 py-4 font-mono text-zinc-400">{p.paidAt ? new Date(p.paidAt).toLocaleDateString() : '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Messaging System Tab */}
            {activeTab === 'messages' && (
              <motion.div
                key="messages"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Teacher Mailbox</h1>
                  <p className="text-xs text-zinc-400 mt-1">Discuss your ward's syllabus and progression directly with faculty instructors.</p>
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl overflow-hidden h-[500px] flex flex-col justify-between">
                  {/* Chat header */}
                  <div className="bg-zinc-50 dark:bg-zinc-800/40 border-b border-zinc-100 dark:border-zinc-800 p-4 flex items-center space-x-3">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" 
                      alt="Marcus Vance" 
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-xs">Prof. Marcus Vance</h4>
                      <span className="text-[9px] text-emerald-600 font-bold uppercase font-mono block">Active &bull; Head of Maths</span>
                    </div>
                  </div>

                  {/* Message stack */}
                  <div className="flex-1 p-6 overflow-y-auto space-y-4">
                    {messages.map((m, idx) => {
                      const isMe = m.sender === 'parent';
                      return (
                        <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-xs p-4 rounded-2xl text-xs leading-relaxed ${
                            isMe 
                              ? 'bg-emerald-600 text-white rounded-tr-none' 
                              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-tl-none'
                          }`}>
                            <p>{m.text}</p>
                            <span className={`block font-mono text-[8px] mt-2 text-right ${
                              isMe ? 'text-emerald-200' : 'text-zinc-400'
                            }`}>
                              {m.time}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Chat input footer */}
                  <form onSubmit={handleSendMessage} className="bg-zinc-50 dark:bg-zinc-800/20 p-4 border-t border-zinc-100 dark:border-zinc-800 flex space-x-2">
                    <input
                      type="text"
                      required
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type your message to Prof. Marcus Vance..."
                      className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500"
                    />
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 rounded-xl transition-colors cursor-pointer flex items-center justify-center"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        )}
      </main>

    </div>
  );
}
