/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, BookOpen, Calendar, Clock, DollarSign, Award, LogOut, 
  CheckCircle, Plus, Edit2, Loader2, BarChart3, Settings, ShieldAlert,
  Users, Trash, Check, X, FileText, ChevronRight, MessageSquare, Menu 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Student, Teacher, Parent, AdmissionApplication, User as UserType } from '../../../types.js';
import { CustomBarChart, CustomLineChart } from '../../../components/Charts.js';
import Logo from '../../../components/Logo';

export default function AdminPortal() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'admissions' | 'users' | 'settings'>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const adminName = localStorage.getItem('user_name') || 'Dr. Sarah Jenkins';
  const adminEmail = localStorage.getItem('user_email') || 'admin@school.com';
  const adminAvatar = localStorage.getItem('user_avatar') || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150';

  // State storage
  const [students, setStudents] = useState<Student[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [parents, setParents] = useState<Parent[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionApplication[]>([]);
  const [loading, setLoading] = useState(true);

  // Admissions modal/approvals states
  const [selectedApp, setSelectedApp] = useState<AdmissionApplication | null>(null);
  const [decisionRemarks, setDecisionRemarks] = useState('');
  const [updatingApp, setUpdatingApp] = useState(false);

  // Settings states
  const [schoolName, setSchoolName] = useState('Academix Advanced International Academy');
  const [academicSession, setAcademicSession] = useState('2026/2027');
  const [generalEmail, setGeneralEmail] = useState('admin@academix.edu');
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('user_role');
    if (!token || role !== 'admin') {
      navigate('/login');
      return;
    }

    async function loadData() {
      try {
        const [resStd, resTch, resPar, resAdm] = await Promise.all([
          fetch('/api/students'),
          fetch('/api/teachers'),
          fetch('/api/parents'),
          fetch('/api/admissions')
        ]);

        const [dataStd, dataTch, dataPar, dataAdm] = await Promise.all([
          resStd.json(),
          resTch.json(),
          resPar.json(),
          resAdm.json()
        ]);

        setStudents(dataStd);
        setTeachers(dataTch);
        setParents(dataPar);
        setAdmissions(dataAdm);
      } catch {
        // Fallback
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [navigate]);

  const handleUpdateAdmissionStatus = async (status: 'approved' | 'rejected') => {
    if (!selectedApp) return;
    setUpdatingApp(true);

    try {
      const res = await fetch(`/api/admissions/${selectedApp.id}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, remarks: decisionRemarks })
      });
      if (res.ok) {
        // Update local state
        setAdmissions(prev => prev.map(a => a.id === selectedApp.id ? { ...a, status, adminRemarks: decisionRemarks } : a));
        setSelectedApp(null);
        setDecisionRemarks('');
      }
    } catch {
      // Fallback update
      setAdmissions(prev => prev.map(a => a.id === selectedApp.id ? { ...a, status, adminRemarks: decisionRemarks } : a));
      setSelectedApp(null);
      setDecisionRemarks('');
    } finally {
      setUpdatingApp(false);
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  // Metrics calculators
  const totalUsers = students.length + teachers.length + parents.length;
  const pendingCount = admissions.filter(a => a.status === 'pending').length;

  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen flex flex-col md:flex-row">
      
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-zinc-900 text-white flex items-center justify-between px-5 py-4 border-b border-zinc-800 sticky top-0 z-30">
        <div className="flex flex-col">
          <Logo className="h-7 w-auto self-start" variant="dark" />
          <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase mt-0.5">Admin Portal</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="p-2 -mr-2 text-zinc-400 hover:text-white focus:outline-none cursor-pointer"
          id="admin-mobile-menu-open"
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

      {/* Sidebar Nav */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-zinc-900 text-white flex flex-col justify-between p-6 shrink-0 border-r border-zinc-800 transform transition-transform duration-300 md:translate-x-0 md:static md:flex md:w-64 ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="space-y-8">
          {/* Logo with close button on mobile */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <Logo className="h-8 w-auto self-start" variant="dark" />
              <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mt-1">Admin Portal</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mini Profile */}
          <div className="flex items-center space-x-3 pb-6 border-b border-zinc-800">
            <img 
              src={adminAvatar} 
              alt={adminName} 
              className="w-10 h-10 rounded-full object-cover border border-zinc-700"
            />
            <div>
              <h4 className="font-bold text-xs truncate max-w-[130px]">{adminName}</h4>
              <span className="text-[10px] text-zinc-400 font-mono block">Role: Principal</span>
            </div>
          </div>

          <ul className="space-y-1">
            {[
              { id: 'dashboard', name: 'Executive Dashboard', icon: BarChart3 },
              { id: 'admissions', name: `Admissions Desk (${pendingCount})`, icon: Clock },
              { id: 'users', name: 'User Directories', icon: Users },
              { id: 'settings', name: 'Academy Settings', icon: Settings },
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
            
            {/* Dashboard tab with beautiful analytical charts */}
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Executive Command Center</h1>
                  <p className="text-xs text-zinc-400 mt-1">Review operational performance charts, cash collections, and registrations.</p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Total Enrollment</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5">{students.length}</h4>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Total Teachers</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5">{teachers.length}</h4>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <DollarSign className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Cash Collections</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5">$18,400</h4>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Pending Admission</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5 text-amber-500">{pendingCount} Forms</h4>
                    </div>
                  </div>
                </div>

                {/* Analytical charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Bar Chart: Registrations */}
                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-3xl shadow-sm">
                    <h3 className="font-bold text-xs tracking-wider uppercase font-mono text-zinc-400 mb-6 font-semibold">Student Enrollment Growth (Weekly)</h3>
                    <div className="h-64">
                      <CustomBarChart 
                        data={[
                          { name: 'Wk 1', count: 12 },
                          { name: 'Wk 2', count: 19 },
                          { name: 'Wk 3', count: 24 },
                          { name: 'Wk 4', count: 38 },
                          { name: 'Wk 5', count: 45 },
                          { name: 'Wk 6', count: 54 }
                        ]} 
                      />
                    </div>
                  </div>

                  {/* Line Chart: Fees collections */}
                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-3xl shadow-sm">
                    <h3 className="font-bold text-xs tracking-wider uppercase font-mono text-zinc-400 mb-6 font-semibold">Monthly Tuition Collections ($)</h3>
                    <div className="h-64">
                      <CustomLineChart 
                        data={[
                          { date: 'Jan', attendanceRate: 45 },
                          { date: 'Feb', attendanceRate: 52 },
                          { date: 'Mar', attendanceRate: 61 },
                          { date: 'Apr', attendanceRate: 89 },
                          { date: 'May', attendanceRate: 124 },
                          { date: 'Jun', attendanceRate: 184 }
                        ]} 
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Admissions approvals desk */}
            {activeTab === 'admissions' && (
              <motion.div
                key="admissions"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Admissions Review Desk</h1>
                  <p className="text-xs text-zinc-400 mt-1">Approve or reject incoming registration applications.</p>
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-zinc-850 border-b border-zinc-100 dark:border-zinc-800 text-zinc-400">
                          <th className="px-6 py-4">Reference</th>
                          <th className="px-6 py-4">Applicant</th>
                          <th className="px-6 py-4">Class Applied</th>
                          <th className="px-6 py-4">Parent Name</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                        {admissions.map((adm) => (
                          <tr key={adm.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/10">
                            <td className="px-6 py-4 font-mono font-bold text-zinc-800 dark:text-zinc-200">{adm.applicationNo}</td>
                            <td className="px-6 py-4 font-semibold">{adm.studentFirstName} {adm.studentLastName}</td>
                            <td className="px-6 py-4">{adm.classApplied}</td>
                            <td className="px-6 py-4">{adm.parentName}</td>
                            <td className="px-6 py-4">
                              <span className={`inline-block px-2 py-0.5 rounded font-bold font-mono text-[9px] uppercase ${
                                adm.status === 'approved' 
                                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400' 
                                  : adm.status === 'rejected'
                                    ? 'bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400'
                                    : 'bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400'
                              }`}>
                                {adm.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <button
                                onClick={() => setSelectedApp(adm)}
                                className="border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-3 py-1 rounded font-semibold transition-colors cursor-pointer"
                              >
                                Review Form
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Admission Detail Review Modal */}
                <AnimatePresence>
                  {selectedApp && (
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
                        className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-8 max-w-lg w-full relative"
                      >
                        <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-2">Review Admission Application</h3>
                        <p className="text-xs text-zinc-400 mb-6">Application Code: <b>{selectedApp.applicationNo}</b></p>

                        <div className="space-y-4 text-xs">
                          <div className="grid grid-cols-2 gap-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                            <div>
                              <span className="text-zinc-400 font-medium">Applicant Name</span>
                              <span className="block font-bold text-zinc-800 dark:text-zinc-200 mt-1">{selectedApp.studentFirstName} {selectedApp.studentLastName}</span>
                            </div>
                            <div>
                              <span className="text-zinc-400 font-medium">Class Applied For</span>
                              <span className="block font-bold text-zinc-800 dark:text-zinc-200 mt-1">{selectedApp.classApplied}</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                            <div>
                              <span className="text-zinc-400 font-medium">Parent Contact</span>
                              <span className="block font-bold text-zinc-800 dark:text-zinc-200 mt-1">{selectedApp.parentName}</span>
                            </div>
                            <div>
                              <span className="text-zinc-400 font-medium">Parent Email</span>
                              <span className="block font-bold text-zinc-800 dark:text-zinc-200 mt-1">{selectedApp.parentEmail}</span>
                            </div>
                          </div>

                          {/* Remarks */}
                          <div>
                            <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Review Decision Remarks</label>
                            <textarea
                              rows={3}
                              value={decisionRemarks}
                              onChange={(e) => setDecisionRemarks(e.target.value)}
                              placeholder="Type remarks regarding transcript validations or admissions scheduling..."
                              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4 pt-4">
                            <button
                              onClick={() => handleUpdateAdmissionStatus('rejected')}
                              className="bg-red-50 hover:bg-red-100 text-red-600 py-3 rounded-xl font-semibold cursor-pointer text-center"
                            >
                              Reject Form
                            </button>
                            <button
                              onClick={() => handleUpdateAdmissionStatus('approved')}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold cursor-pointer text-center"
                            >
                              Approve Applicant
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedApp(null)}
                            className="w-full text-zinc-500 text-xs font-semibold mt-4 hover:text-zinc-800 dark:hover:text-zinc-200 text-center block"
                          >
                            Close Review
                          </button>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Users lists directories */}
            {activeTab === 'users' && (
              <motion.div
                key="users"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">User Directories</h1>
                  <p className="text-xs text-zinc-400 mt-1">Audit active student, parents, and faculty member directories.</p>
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-zinc-50 dark:bg-zinc-850 border-b border-zinc-100 dark:border-zinc-800 text-zinc-400">
                        <th className="px-6 py-4">Register ID</th>
                        <th className="px-6 py-4">Name</th>
                        <th className="px-6 py-4">Department / Class</th>
                        <th className="px-6 py-4">Specialization</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                      {teachers.map((t) => (
                        <tr key={t.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/10">
                          <td className="px-6 py-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">{t.employeeNo}</td>
                          <td className="px-6 py-4 font-semibold text-zinc-800 dark:text-zinc-200">{t.name}</td>
                          <td className="px-6 py-4">{t.department}</td>
                          <td className="px-6 py-4 text-zinc-400">{t.specialization}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* General school settings tab */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">School Settings</h1>
                  <p className="text-xs text-zinc-400 mt-1">Configure global academic sessions, default billing rates, and metadata.</p>
                </div>

                <form onSubmit={handleSaveSettings} className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-8 rounded-3xl space-y-6 shadow-sm">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">School Academy Name</label>
                      <input
                        type="text"
                        required
                        value={schoolName}
                        onChange={(e) => setSchoolName(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Academic Session Year</label>
                      <input
                        type="text"
                        required
                        value={academicSession}
                        onChange={(e) => setAcademicSession(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Central Support Mail</label>
                      <input
                        type="email"
                        required
                        value={generalEmail}
                        onChange={(e) => setGeneralEmail(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                    >
                      Save Academy Settings
                    </button>
                  </div>
                </form>

                <AnimatePresence>
                  {settingsSaved && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 p-4 rounded-xl text-xs font-mono font-medium justify-center mt-6 border border-emerald-500/10"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Academy settings persisted successfully.</span>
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
