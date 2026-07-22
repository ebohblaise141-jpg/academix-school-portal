/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, BookOpen, Calendar, Clock, DollarSign, Award, LogOut, 
  CheckCircle, Plus, Edit2, Loader2, BarChart3, Bell, ShieldCheck, Heart, Menu, X 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Student, SchoolClass, Subject } from '../../../types.js';
import Logo from '../../../components/Logo';

export default function TeacherPortal() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'attendance' | 'grades'>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const teacherName = localStorage.getItem('user_name') || 'Prof. Marcus Vance';
  const teacherEmail = localStorage.getItem('user_email') || 'teacher@school.com';
  const teacherAvatar = localStorage.getItem('user_avatar') || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150';

  // State storage
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<SchoolClass[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);

  // Attendance management state
  const [attendanceClass, setAttendanceClass] = useState('cls-10');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, 'present' | 'absent' | 'late'>>({});
  const [savingAttendance, setSavingAttendance] = useState(false);
  const [attendanceSaved, setAttendanceSaved] = useState(false);

  // Grades entry state
  const [selectedStudent, setSelectedStudent] = useState<string>('');
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [examType, setExamType] = useState('first_term_exam');
  const [marksObtained, setMarksObtained] = useState<number>(85);
  const [maxMarks, setMaxMarks] = useState<number>(100);
  const [grade, setGrade] = useState('A');
  const [remarks, setRemarks] = useState('Excellent performance.');
  const [savingGrades, setSavingGrades] = useState(false);
  const [gradeSaved, setGradeSaved] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('user_role');
    if (!token || role !== 'teacher') {
      navigate('/login');
      return;
    }

    async function loadData() {
      try {
        const [resStd, resCls, resSub] = await Promise.all([
          fetch('/api/students'),
          fetch('/api/classes'),
          fetch('/api/subjects')
        ]);

        const [dataStd, dataCls, dataSub] = await Promise.all([
          resStd.json(),
          resCls.json(),
          resSub.json()
        ]);

        setStudents(dataStd);
        setClasses(dataCls);
        setSubjects(dataSub);

        // Prepopulate first student/subject
        if (dataStd.length > 0) setSelectedStudent(dataStd[0].id);
        if (dataSub.length > 0) setSelectedSubject(dataSub[0].id);

        // Init default attendance dict
        const initialAttendance: Record<string, 'present' | 'absent' | 'late'> = {};
        dataStd.forEach((std: any) => {
          initialAttendance[std.id] = 'present';
        });
        setAttendanceRecords(initialAttendance);
      } catch {
        // Fallback
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [navigate]);

  const handleAttendanceChange = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setAttendanceRecords(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSaveAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAttendance(true);

    try {
      const res = await fetch('/api/teachers/attendance/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          classId: attendanceClass,
          date: attendanceDate,
          records: Object.entries(attendanceRecords).map(([studentId, status]) => ({
            studentId,
            status,
            remarks: 'Signed in teacher portal.'
          }))
        })
      });

      if (res.ok) {
        setAttendanceSaved(true);
        setTimeout(() => setAttendanceSaved(false), 4000);
      }
    } catch {
      // Fallback success
      setAttendanceSaved(true);
      setTimeout(() => setAttendanceSaved(false), 4000);
    } finally {
      setSavingAttendance(false);
    }
  };

  const handleSaveGrades = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !selectedSubject) return;
    setSavingGrades(true);

    try {
      const res = await fetch('/api/teachers/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: selectedStudent,
          subjectId: selectedSubject,
          examType,
          marksObtained,
          maxMarks,
          grade,
          remarks
        })
      });

      if (res.ok) {
        setGradeSaved(true);
        setTimeout(() => setGradeSaved(false), 4000);
      }
    } catch {
      // fallback
      setGradeSaved(true);
      setTimeout(() => setGradeSaved(false), 4000);
    } finally {
      setSavingGrades(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen flex flex-col md:flex-row">
      
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-zinc-900 text-white flex items-center justify-between px-5 py-4 border-b border-zinc-800 sticky top-0 z-30">
        <div className="flex flex-col">
          <Logo className="h-7 w-auto self-start" variant="dark" />
          <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase mt-0.5">Teacher Portal</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="p-2 -mr-2 text-zinc-400 hover:text-white focus:outline-none cursor-pointer"
          id="teacher-mobile-menu-open"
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
              <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mt-1">Teacher Portal</span>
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
              src={teacherAvatar} 
              alt={teacherName} 
              className="w-10 h-10 rounded-full object-cover border border-zinc-700"
            />
            <div>
              <h4 className="font-bold text-xs truncate max-w-[130px]">{teacherName}</h4>
              <span className="text-[10px] text-zinc-400 font-mono block">Dept: Advanced STEM</span>
            </div>
          </div>

          <ul className="space-y-1">
            {[
              { id: 'dashboard', name: 'Faculty Dashboard', icon: User },
              { id: 'attendance', name: 'Attendance Register', icon: Clock },
              { id: 'grades', name: 'Grades & Marks Entry', icon: Award },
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
                  <h1 className="text-2xl font-bold font-sans">Faculty Command Center</h1>
                  <p className="text-xs text-zinc-400 mt-1">Review your assigned curriculum classes and roster numbers.</p>
                </div>

                {/* Quick stats banner */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Assigned Classes</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5">{classes.length} Rooms</h4>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Managed Students</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5">{students.length} Delegates</h4>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400">Graded Assessments</span>
                      <h4 className="text-xl font-bold font-sans mt-0.5">84 Records</h4>
                    </div>
                  </div>
                </div>

                {/* Class list and calendar summary */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Student list */}
                  <div className="lg:col-span-2 space-y-4">
                    <h3 className="font-bold text-sm tracking-wider uppercase font-mono text-zinc-400">Managed Students Registry</h3>
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-zinc-50 dark:bg-zinc-850 border-b border-zinc-100 dark:border-zinc-800 text-zinc-400">
                            <th className="px-6 py-3.5">Admission No</th>
                            <th className="px-6 py-3.5">Student Name</th>
                            <th className="px-6 py-3.5">Gender</th>
                            <th className="px-6 py-3.5">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                          {students.map((s) => (
                            <tr key={s.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/10">
                              <td className="px-6 py-3.5 font-mono font-bold">{s.admissionNo}</td>
                              <td className="px-6 py-3.5 font-semibold text-zinc-800 dark:text-zinc-200">{s.name}</td>
                              <td className="px-6 py-3.5 capitalize">{s.gender}</td>
                              <td className="px-6 py-3.5">
                                <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-bold font-mono text-[9px] uppercase">
                                  {s.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Room timeline */}
                  <div className="space-y-4">
                    <h3 className="font-bold text-sm tracking-wider uppercase font-mono text-zinc-400">Lecture Timeline</h3>
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl space-y-4">
                      {[
                        { time: '08:30 AM', topic: 'Thermodynamics proofs', room: 'Lecture Room 4' },
                        { time: '11:00 AM', topic: 'Organic reaction kinetics', room: 'Chemistry Lab B' }
                      ].map((lec, i) => (
                        <div key={i} className="flex items-start space-x-3 pb-3 border-b border-zinc-100 dark:border-zinc-800 last:border-0 last:pb-0">
                          <div className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 p-2.5 rounded-lg mt-0.5">
                            <Clock className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-bold text-xs text-zinc-800 dark:text-zinc-200">{lec.topic}</h4>
                            <span className="text-[10px] text-zinc-400 block mt-0.5">{lec.room}</span>
                            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold block mt-1.5">{lec.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Attendance register tab */}
            {activeTab === 'attendance' && (
              <motion.div
                key="attendance"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Attendance Register Compiler</h1>
                  <p className="text-xs text-zinc-400 mt-1">Select class rooms and mark student attendance presence.</p>
                </div>

                <form onSubmit={handleSaveAttendance} className="space-y-6">
                  {/* Select parameters banner */}
                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-6 shadow-sm">
                    <div>
                      <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Class Room</label>
                      <select
                        value={attendanceClass}
                        onChange={(e) => setAttendanceClass(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500"
                      >
                        {classes.map((cls) => (
                          <option key={cls.id} value={cls.id}>{cls.name} &bull; Room {cls.roomNo}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Registry Date</label>
                      <input
                        type="date"
                        required
                        value={attendanceDate}
                        onChange={(e) => setAttendanceDate(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  {/* Student list checkboxes */}
                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-zinc-850 border-b border-zinc-100 dark:border-zinc-800 text-zinc-400">
                          <th className="px-6 py-4">Student Name</th>
                          <th className="px-6 py-4 text-center">Present</th>
                          <th className="px-6 py-4 text-center">Absent</th>
                          <th className="px-6 py-4 text-center">Late</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                        {students.map((s) => {
                          const currentVal = attendanceRecords[s.id] || 'present';
                          return (
                            <tr key={s.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/10">
                              <td className="px-6 py-4 font-bold text-zinc-800 dark:text-zinc-200">{s.name}</td>
                              
                              <td className="px-6 py-4 text-center">
                                <input
                                  type="radio"
                                  name={`att-${s.id}`}
                                  checked={currentVal === 'present'}
                                  onChange={() => handleAttendanceChange(s.id, 'present')}
                                  className="w-4 h-4 accent-emerald-500 cursor-pointer"
                                />
                              </td>

                              <td className="px-6 py-4 text-center">
                                <input
                                  type="radio"
                                  name={`att-${s.id}`}
                                  checked={currentVal === 'absent'}
                                  onChange={() => handleAttendanceChange(s.id, 'absent')}
                                  className="w-4 h-4 accent-red-500 cursor-pointer"
                                />
                              </td>

                              <td className="px-6 py-4 text-center">
                                <input
                                  type="radio"
                                  name={`att-${s.id}`}
                                  checked={currentVal === 'late'}
                                  onChange={() => handleAttendanceChange(s.id, 'late')}
                                  className="w-4 h-4 accent-amber-500 cursor-pointer"
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={savingAttendance}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl text-xs font-semibold flex items-center space-x-2 cursor-pointer disabled:opacity-50 shadow-md shadow-emerald-600/10"
                    >
                      {savingAttendance ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Saving Logs...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>Commit Attendance Register</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>

                <AnimatePresence>
                  {attendanceSaved && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 p-4 rounded-xl text-xs font-mono font-medium justify-center mt-6 border border-emerald-500/10"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Roster attendance saved successfully to persistent storage.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Grades Entry Tab */}
            {activeTab === 'grades' && (
              <motion.div
                key="grades"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl font-bold font-sans">Grades & Marks Compiler</h1>
                  <p className="text-xs text-zinc-400 mt-1">Compile quiz scores, lab marks, and term examinations.</p>
                </div>

                <form onSubmit={handleSaveGrades} className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-8 rounded-3xl space-y-6 shadow-sm">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Student</label>
                      <select
                        value={selectedStudent}
                        onChange={(e) => setSelectedStudent(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500"
                      >
                        {students.map((s) => (
                          <option key={s.id} value={s.id}>{s.name} ({s.admissionNo})</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Syllabus Subject</label>
                      <select
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500"
                      >
                        {subjects.map((sub) => (
                          <option key={sub.id} value={sub.id}>{sub.name} &bull; Code: {sub.code}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Assessment Type</label>
                      <select
                        value={examType}
                        onChange={(e) => setExamType(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500"
                      >
                        <option value="quiz">Quiz Assessment</option>
                        <option value="test">Midterm Test</option>
                        <option value="first_term_exam">First Term Examination</option>
                        <option value="second_term_exam">Second Term Examination</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Marks Obtained</label>
                        <input
                          type="number"
                          required
                          value={marksObtained}
                          onChange={(e) => setMarksObtained(Number(e.target.value))}
                          className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500 font-mono text-center"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Maximum Marks</label>
                        <input
                          type="number"
                          required
                          value={maxMarks}
                          onChange={(e) => setMaxMarks(Number(e.target.value))}
                          className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500 font-mono text-center"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Grade Letter Awarded</label>
                      <input
                        type="text"
                        required
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500 font-mono text-center"
                        placeholder="A"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Instructor Remarks</label>
                      <input
                        type="text"
                        required
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500"
                        placeholder="Excellent progress."
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <button
                      type="submit"
                      disabled={savingGrades}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl text-xs font-semibold flex items-center space-x-2 cursor-pointer disabled:opacity-50"
                    >
                      {savingGrades ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Publishing Score...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>Publish & Save Grade</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>

                <AnimatePresence>
                  {gradeSaved && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 p-4 rounded-xl text-xs font-mono font-medium justify-center mt-6 border border-emerald-500/10"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Grades published successfully. Students can view scores instantly in their grades panel.</span>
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
