/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, BookOpen, Calendar, Clock, DollarSign, Award, LogOut, 
  Menu, Bell, FileText, CheckCircle, CreditCard, ChevronRight, MessageSquare, Loader2, X 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Result, Attendance, Payment, Announcement } from '../../../types.js';
import Logo from '../../../components/Logo';

export default function StudentPortal() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'results' | 'timetable' | 'attendance' | 'payments'>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const studentName = localStorage.getItem('user_name') || 'Alex Rivera';
  const studentEmail = localStorage.getItem('user_email') || 'student@school.com';
  const studentAvatar = localStorage.getItem('user_avatar') || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150';

  // State storage
  const [results, setResults] = useState<Result[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  // Billing payment modal states
  const [selectedInvoice, setSelectedInvoice] = useState<Payment | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paystack' | 'flutterwave'>('stripe');
  const [cardNumber, setCardNumber] = useState('');
  const [processingPayment, setProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    // Check auth
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('user_role');
    if (!token || role !== 'student') {
      navigate('/login');
      return;
    }

    async function loadData() {
      try {
        const [resResults, resAtt, resPay, resAnn] = await Promise.all([
          fetch('/api/students/std-1/results'),
          fetch('/api/students/std-1/attendance'),
          fetch('/api/students/std-1/payments'),
          fetch('/api/announcements?audience=students')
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
        // Fallbacks
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const handlePayInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoice) return;
    setProcessingPayment(true);

    try {
      const res = await fetch(`/api/payments/${selectedInvoice.id}/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentMethod })
      });
      const data = await res.json();
      if (res.ok) {
        // Update local records
        setPayments(prev => prev.map(p => p.id === selectedInvoice.id ? { ...p, status: 'paid', paidAt: new Date().toISOString(), paymentMethod } : p));
        setPaymentSuccess(true);
        setTimeout(() => {
          setPaymentSuccess(false);
          setSelectedInvoice(null);
          setCardNumber('');
        }, 3000);
      }
    } catch {
      // fallback
    } finally {
      setProcessingPayment(false);
    }
  };

  // Calculations for KPI dashboard
  const attendanceRate = attendance.length > 0 
    ? (attendance.filter(a => a.status === 'present').length / attendance.length) * 100 
    : 95;

  const averageGrade = results.length > 0
    ? (results.reduce((sum, r) => sum + (r.marksObtained / r.maxMarks) * 100, 0) / results.length).toFixed(1)
    : '86.4';

  const pendingInvoices = payments.filter(p => p.status === 'pending');

  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen flex flex-col md:flex-row">
      
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-zinc-900 text-white flex items-center justify-between px-5 py-4 border-b border-zinc-800 sticky top-0 z-30">
        <div className="flex flex-col">
          <Logo className="h-7 w-auto self-start" variant="dark" />
          <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase mt-0.5">Student Portal</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="p-2 -mr-2 text-zinc-400 hover:text-white focus:outline-none cursor-pointer"
          id="student-mobile-menu-open"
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

      {/* 1. Sidebar Nav */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-zinc-900 text-white flex flex-col justify-between p-6 shrink-0 border-r border-zinc-800 transform transition-transform duration-300 md:translate-x-0 md:static md:flex md:w-64 ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="space-y-8">
          {/* Logo with Close button on mobile */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <Logo className="h-8 w-auto self-start" variant="dark" />
              <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mt-1">Student Portal</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mini profile */}
          <div className="flex items-center space-x-3 pb-6 border-b border-zinc-800">
            <img 
              src={studentAvatar} 
              alt={studentName} 
              className="w-10 h-10 rounded-full object-cover border border-zinc-700"
            />
            <div>
              <h4 className="font-bold text-xs truncate max-w-[130px]">{studentName}</h4>
              <span className="text-[10px] text-zinc-400 font-mono block">Class: 12 - Science</span>
            </div>
          </div>

          {/* Navigation Links */}
          <ul className="space-y-1">
            {[
              { id: 'dashboard', name: 'Dashboard', icon: User },
              { id: 'results', name: 'Grades & Results', icon: Award },
              { id: 'timetable', name: 'Schedules', icon: Calendar },
              { id: 'attendance', name: 'Attendance Record', icon: Clock },
              { id: 'payments', name: 'Fees & Invoices', icon: DollarSign },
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

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-950/20 hover:text-red-300 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit Portal</span>
        </button>
      </aside>

      {/* 2. Main content wrapper */}
      <main className="flex-1 p-6 md:p-10 max-h-screen overflow-y-auto">
        {loading ? (
          <div className="flex justify-center items-center h-full text-zinc-400">
            <span>Loading database...</span>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                {/* Greeting */}
                <div>
                  <h1 className="text-2xl font-bold font-sans">Welcome Back, {studentName}!</h1>
                  <p className="text-xs text-zinc-400 mt-1">Review announcements and schedule logs.</p>
                </div>

                {/* KPI Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Total Attendance</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5">{attendanceRate.toFixed(1)}%</h4>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Average Score</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5">{averageGrade}%</h4>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <DollarSign className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Unpaid Fees</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5">${pendingInvoices.reduce((s, p) => s + p.amount, 0)}</h4>
                    </div>
                  </div>
                </div>

                {/* Main Dashboard body */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Announcements */}
                  <div className="lg:col-span-2 space-y-6">
                    <h3 className="font-bold text-sm tracking-wider uppercase font-mono text-zinc-400">Recent Announcements</h3>
                    <div className="space-y-4">
                      {announcements.map((ann) => (
                        <div key={ann.id} className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl relative overflow-hidden">
                          {ann.isPinned && (
                            <span className="absolute top-0 right-0 bg-emerald-600 text-white text-[9px] font-mono px-3 py-1 font-bold uppercase rounded-bl-xl">
                              Pinned
                            </span>
                          )}
                          <h4 className="font-bold text-sm pr-12 text-zinc-800 dark:text-zinc-200">{ann.title}</h4>
                          <span className="text-[10px] text-zinc-400 font-mono block mt-1">{new Date(ann.createdAt).toLocaleDateString()}</span>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-4 leading-relaxed">{ann.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Upcoming Schedule */}
                  <div className="space-y-6">
                    <h3 className="font-bold text-sm tracking-wider uppercase font-mono text-zinc-400">Upcoming Exams</h3>
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl space-y-4">
                      {[
                        { subject: 'Advanced Calculus', type: 'Final Examination', date: 'July 15, 2026', time: '09:00 AM' },
                        { subject: 'Organic Chemistry', type: 'Laboratory Evaluation', date: 'July 17, 2026', time: '11:00 AM' }
                      ].map((sch, i) => (
                        <div key={i} className="flex items-start space-x-3 pb-3 border-b border-zinc-100 dark:border-zinc-800 last:border-0 last:pb-0">
                          <div className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 p-2.5 rounded-lg mt-0.5">
                            <Calendar className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-bold text-xs text-zinc-800 dark:text-zinc-200">{sch.subject}</h4>
                            <span className="text-[10px] text-zinc-400 block mt-0.5">{sch.type}</span>
                            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 block mt-2 font-bold">{sch.date} &bull; {sch.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Results/Grades Tab */}
            {activeTab === 'results' && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Academic Results Checker</h1>
                  <p className="text-xs text-zinc-400 mt-1">Review official grades recorded by instructors.</p>
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-zinc-800/40 border-b border-zinc-100 dark:border-zinc-800 text-xs font-mono text-zinc-500 uppercase">
                          <th className="px-6 py-4">Subject</th>
                          <th className="px-6 py-4">Assessment</th>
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

            {/* Schedules / Timetable Tab */}
            {activeTab === 'timetable' && (
              <motion.div
                key="timetable"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Term Timetable</h1>
                  <p className="text-xs text-zinc-400 mt-1">Check class room locations and lecture timings.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day, dIdx) => (
                    <div key={day} className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-5 rounded-2xl">
                      <h4 className="font-bold text-sm text-zinc-800 dark:text-zinc-200 border-b border-zinc-100 dark:border-zinc-800 pb-3 mb-4">{day}</h4>
                      <div className="space-y-3">
                        {[
                          { time: '08:30 - 10:00', subj: 'Calculus', room: 'Lab 3' },
                          { time: '10:30 - 12:00', subj: 'Mechanics', room: 'Lab 3' },
                          { time: '13:00 - 14:30', subj: 'Chemistry', room: 'Lab 1' },
                        ].map((lec, lIdx) => (
                          <div key={lIdx} className="bg-zinc-50 dark:bg-zinc-950 p-3 rounded-xl border border-zinc-100 dark:border-zinc-900">
                            <span className="block font-mono text-[9px] text-zinc-400">{lec.time}</span>
                            <span className="block font-bold text-xs text-zinc-700 dark:text-zinc-300 mt-1">{lec.subj}</span>
                            <span className="block text-[10px] text-emerald-600 dark:text-emerald-400 mt-1 font-semibold">{lec.room}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Attendance tracker Tab */}
            {activeTab === 'attendance' && (
              <motion.div
                key="attendance"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Attendance Logs</h1>
                  <p className="text-xs text-zinc-400 mt-1">View calendar records signed by tutors.</p>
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

            {/* Payments / Stripe Tab */}
            {activeTab === 'payments' && (
              <motion.div
                key="payments"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Fees & Invoices</h1>
                  <p className="text-xs text-zinc-400 mt-1">Review pending receipts and pay via Stripe, Paystack or Flutterwave.</p>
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
                          <th className="px-6 py-4">Payment Method</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
                        {payments.map((p) => (
                          <tr key={p.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                            <td className="px-6 py-4 font-mono font-bold text-zinc-800 dark:text-zinc-200">{p.invoiceNo}</td>
                            <td className="px-6 py-4 capitalize">{p.feeType}</td>
                            <td className="px-6 py-4 font-mono font-medium">${p.amount.toLocaleString()}</td>
                            <td className="px-6 py-4 font-mono">{new Date(p.dueDate).toLocaleDateString()}</td>
                            <td className="px-6 py-4 capitalize font-mono text-zinc-500">{p.paymentMethod || '—'}</td>
                            <td className="px-6 py-4">
                              <span className={`inline-block px-2.5 py-1 rounded-lg font-bold font-mono text-[10px] uppercase ${
                                p.status === 'paid' 
                                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400' 
                                  : 'bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400'
                              }`}>
                                {p.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              {p.status === 'pending' ? (
                                <button
                                  onClick={() => setSelectedInvoice(p)}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-lg font-semibold text-xs transition-colors cursor-pointer"
                                >
                                  Pay Invoice
                                </button>
                              ) : (
                                <span className="text-zinc-400 font-medium">Receipt Issued</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Simulated Payment Modal */}
                <AnimatePresence>
                  {selectedInvoice && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                      <motion.div
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.95 }}
                        className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-8 max-w-md w-full relative"
                      >
                        <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-2">Process School Fee Payment</h3>
                        <p className="text-xs text-zinc-400 mb-6">Complete billing for invoice <b>{selectedInvoice.invoiceNo}</b>.</p>

                        <form onSubmit={handlePayInvoice} className="space-y-4">
                          {/* Payment Integration switch */}
                          <div>
                            <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Billing Gateway</label>
                            <div className="grid grid-cols-3 gap-2">
                              {(['stripe', 'paystack', 'flutterwave'] as const).map((method) => (
                                <button
                                  key={method}
                                  type="button"
                                  onClick={() => setPaymentMethod(method)}
                                  className={`px-3 py-2 rounded-lg text-xs font-semibold capitalize border transition-all cursor-pointer ${
                                    paymentMethod === method 
                                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm' 
                                      : 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                                  }`}
                                >
                                  {method}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Card detail fields */}
                          <div>
                            <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Card Details</label>
                            <div className="relative">
                              <CreditCard className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                              <input
                                type="text"
                                required
                                value={cardNumber}
                                onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                                placeholder="4111 2222 3333 4444"
                                maxLength={19}
                                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-emerald-500 font-mono"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Expiry Date</label>
                              <input
                                type="text"
                                placeholder="MM/YY"
                                maxLength={5}
                                required
                                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 font-mono text-center"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Security CVV</label>
                              <input
                                type="password"
                                placeholder="&bull;&bull;&bull;"
                                maxLength={3}
                                required
                                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 font-mono text-center"
                              />
                            </div>
                          </div>

                          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-center text-xs font-medium">
                            <span className="text-zinc-400">Total Charge:</span>
                            <span className="font-mono text-lg font-bold text-zinc-800 dark:text-zinc-200">${selectedInvoice.amount.toLocaleString()}</span>
                          </div>

                          <button
                            type="submit"
                            disabled={processingPayment}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 mt-6"
                          >
                            {processingPayment ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <>
                                <CreditCard className="w-4 h-4" />
                                <span>Complete Payment (${paymentMethod})</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => setSelectedInvoice(null)}
                            className="w-full text-zinc-500 text-xs font-semibold mt-2 hover:text-zinc-800 dark:hover:text-zinc-200 text-center block"
                          >
                            Cancel & Back
                          </button>
                        </form>

                        {/* Payment Success state */}
                        <AnimatePresence>
                          {paymentSuccess && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="absolute inset-0 bg-white dark:bg-zinc-900 flex flex-col items-center justify-center p-8 rounded-3xl"
                            >
                              <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-4 rounded-full mb-4">
                                <CheckCircle className="w-10 h-10" />
                              </div>
                              <h4 className="font-bold text-lg text-zinc-800 dark:text-zinc-200">Payment Complete!</h4>
                              <p className="text-xs text-zinc-400 text-center mt-2 leading-relaxed">
                                Your tuition invoice status has been updated to Paid. Check your email for the transactional receipt.
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

          </AnimatePresence>
        )}
      </main>

    </div>
  );
}
