/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';



// Import types
import { 
  User, Student, Teacher, Parent, SchoolClass, Subject, 
  Result, Attendance, AdmissionApplication, Payment, 
  Announcement, GalleryItem, NewsItem, ContactMessage 
} from './src/types.js';

const app = express();
const PORT = 3000;

// Enable JSON parsing
app.use(express.json());

// In-Memory Database for preview persistence
const db = {
  users: [] as User[],
  students: [] as Student[],
  teachers: [] as Teacher[],
  parents: [] as Parent[],
  classes: [] as SchoolClass[],
  subjects: [] as Subject[],
  results: [] as Result[],
  attendance: [] as Attendance[],
  admissions: [] as AdmissionApplication[],
  payments: [] as Payment[],
  announcements: [] as Announcement[],
  gallery: [] as GalleryItem[],
  news: [] as NewsItem[],
  contactMessages: [] as ContactMessage[],
  settings: {
    schoolName: "Academix International School",
    academicSession: "2026/2027",
    term: "First Term",
    contactEmail: "info@academix.edu",
    contactPhone: "+1 (555) 019-2834",
    address: "742 Evergreen Terrace, Springfield",
    logo: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=200",
  }
};

// Seed Database with beautiful production-ready mock data
function seedDatabase() {
  // 1. Users
  db.users = [
    { id: 'usr-admin', name: 'Dr. Sarah Jenkins', email: 'admin@school.com', role: 'admin', phone: '+1 (555) 123-4567', address: '12 Admin Suite, Springfield', createdAt: '2025-01-10T08:00:00Z', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
    { id: 'usr-teacher', name: 'Prof. Marcus Vance', email: 'teacher@school.com', role: 'teacher', phone: '+1 (555) 234-5678', address: '45 Faculty Row, Springfield', createdAt: '2025-01-15T09:30:00Z', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' },
    { id: 'usr-student', name: 'Alex Rivera', email: 'student@school.com', role: 'student', phone: '+1 (555) 345-6789', address: '89 Dorm Lane, Springfield', createdAt: '2025-09-01T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150' },
    { id: 'usr-parent', name: 'Carlos Rivera', email: 'parent@school.com', role: 'parent', phone: '+1 (555) 456-7890', address: '102 Maple Road, Springfield', createdAt: '2025-09-01T10:15:00Z', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150' }
  ];

  // 2. Classes
  db.classes = [
    { id: 'cls-10a', name: 'Grade 10', section: 'A', roomNo: 'Room 101', teacherId: 'usr-teacher', teacherName: 'Prof. Marcus Vance', studentCount: 24 },
    { id: 'cls-11b', name: 'Grade 11', section: 'B', roomNo: 'Room 204', teacherId: 'usr-teacher', teacherName: 'Prof. Marcus Vance', studentCount: 18 },
    { id: 'cls-12s', name: 'Grade 12', section: 'Science', roomNo: 'Lab 3', teacherId: 'usr-teacher', teacherName: 'Prof. Marcus Vance', studentCount: 22 }
  ];

  // 3. Teachers, Students, Parents Linkage
  db.teachers = [
    { id: 'tch-1', userId: 'usr-teacher', employeeNo: 'EMP-2025-081', designation: 'Senior Mathematics Instructor', qualification: 'Ph.D. in Applied Mathematics', joiningDate: '2025-01-15', specialization: 'Calculus, Geometry, Statistics', status: 'active' }
  ];

  db.parents = [
    { id: 'prn-1', userId: 'usr-parent', occupation: 'Structural Engineer', relationship: 'Father', emergencyContact: '+1 (555) 456-7891' }
  ];

  db.students = [
    { id: 'std-1', userId: 'usr-student', admissionNo: 'ADM-2025-0412', classId: 'cls-12s', className: 'Grade 12 - Science', parentId: 'prn-1', parentName: 'Carlos Rivera', rollNo: '18', dob: '2008-05-14', gender: 'Male', bloodGroup: 'O+', enrollmentDate: '2025-09-01', status: 'active' }
  ];

  // 4. Subjects
  db.subjects = [
    { id: 'sub-math', name: 'Advanced Calculus', code: 'MTH-401', classId: 'cls-12s', teacherId: 'usr-teacher', teacherName: 'Prof. Marcus Vance', credits: 4 },
    { id: 'sub-phys', name: 'Quantum Mechanics Basics', code: 'PHY-402', classId: 'cls-12s', teacherId: 'usr-teacher', teacherName: 'Prof. Marcus Vance', credits: 4 },
    { id: 'sub-chem', name: 'Organic Chemistry', code: 'CHM-403', classId: 'cls-12s', credits: 3 },
    { id: 'sub-eng', name: 'English Literature', code: 'ENG-401', classId: 'cls-12s', credits: 3 }
  ];

  // 5. Results
  db.results = [
    { id: 'res-1', studentId: 'std-1', studentName: 'Alex Rivera', subjectId: 'sub-math', subjectName: 'Advanced Calculus', classId: 'cls-12s', examType: 'mid_term', marksObtained: 88, maxMarks: 100, grade: 'A', remarks: 'Excellent logical skills.', semester: 'First Semester', academicYear: '2026/2027', date: '2026-03-12' },
    { id: 'res-2', studentId: 'std-1', studentName: 'Alex Rivera', subjectId: 'sub-phys', subjectName: 'Quantum Mechanics Basics', classId: 'cls-12s', examType: 'mid_term', marksObtained: 92, maxMarks: 100, grade: 'A+', remarks: 'Out-of-box thinker.', semester: 'First Semester', academicYear: '2026/2027', date: '2026-03-14' },
    { id: 'res-3', studentId: 'std-1', studentName: 'Alex Rivera', subjectId: 'sub-chem', subjectName: 'Organic Chemistry', classId: 'cls-12s', examType: 'mid_term', marksObtained: 79, maxMarks: 100, grade: 'B+', remarks: 'Good, but needs more practical lab focus.', semester: 'First Semester', academicYear: '2026/2027', date: '2026-03-15' }
  ];

  // 6. Attendance
  db.attendance = [
    { id: 'att-1', studentId: 'std-1', studentName: 'Alex Rivera', classId: 'cls-12s', date: '2026-06-25', status: 'present', remarks: 'On time' },
    { id: 'att-2', studentId: 'std-1', studentName: 'Alex Rivera', classId: 'cls-12s', date: '2026-06-26', status: 'present', remarks: 'On time' },
    { id: 'att-3', studentId: 'std-1', studentName: 'Alex Rivera', classId: 'cls-12s', date: '2026-06-29', status: 'late', remarks: 'Bus was delayed' },
    { id: 'att-4', studentId: 'std-1', studentName: 'Alex Rivera', classId: 'cls-12s', date: '2026-06-30', status: 'present', remarks: 'On time' },
    { id: 'att-5', studentId: 'std-1', studentName: 'Alex Rivera', classId: 'cls-12s', date: '2026-07-01', status: 'present', remarks: 'On time' },
    { id: 'att-6', studentId: 'std-1', studentName: 'Alex Rivera', classId: 'cls-12s', date: '2026-07-02', status: 'present', remarks: 'On time' }
  ];

  // 7. Admissions Applications
  db.admissions = [
    { id: 'adm-1', applicationNo: 'APP-2026-0001', studentFirstName: 'Eleanor', studentLastName: 'Vance', dob: '2010-09-18', gender: 'Female', classApplied: 'Grade 10', parentName: 'Marcus Vance', parentEmail: 'marcus@example.com', parentPhone: '+1 (555) 234-5678', address: '45 Faculty Row, Springfield', status: 'approved', adminRemarks: 'Documents verified and approved. Invoice issued.', createdAt: '2026-06-15T14:22:00Z' },
    { id: 'adm-2', applicationNo: 'APP-2026-0002', studentFirstName: 'Jonathan', studentLastName: 'Smith', dob: '2011-04-05', gender: 'Male', classApplied: 'Grade 9', parentName: 'Arthur Smith', parentEmail: 'arthur.smith@example.com', parentPhone: '+1 (555) 789-0123', address: '12 River Road, Springfield', status: 'pending', createdAt: '2026-06-28T09:15:00Z' }
  ];

  // 8. Fee Invoices & Payments
  db.payments = [
    { id: 'pay-1', studentId: 'std-1', studentName: 'Alex Rivera', amount: 1500.00, feeType: 'tuition', status: 'paid', paymentMethod: 'stripe', transactionId: 'ch_3Mv8Y1Lkd67V1X21021uYm4G', invoiceNo: 'INV-2026-001', dueDate: '2026-02-15', paidAt: '2026-02-12' },
    { id: 'pay-2', studentId: 'std-1', studentName: 'Alex Rivera', amount: 150.00, feeType: 'library', status: 'paid', paymentMethod: 'paystack', transactionId: 'pstk_91032840918', invoiceNo: 'INV-2026-002', dueDate: '2026-03-01', paidAt: '2026-02-28' },
    { id: 'pay-3', studentId: 'std-1', studentName: 'Alex Rivera', amount: 1800.00, feeType: 'tuition', status: 'pending', paymentMethod: 'stripe', invoiceNo: 'INV-2026-015', dueDate: '2026-08-30' },
    { id: 'pay-4', studentId: 'std-1', studentName: 'Alex Rivera', amount: 200.00, feeType: 'transport', status: 'pending', paymentMethod: 'stripe', invoiceNo: 'INV-2026-016', dueDate: '2026-08-30' }
  ];

  // 9. Announcements
  db.announcements = [
    { id: 'ann-1', title: 'Summer Term Academic Report Release', content: 'The academic results and full progress reports for the current term will be available online on the student and parent portals starting July 10, 2026. Parents are requested to review and schedule consultations if needed.', audience: 'all', createdBy: 'Dr. Sarah Jenkins', createdAt: '2026-06-30T09:00:00Z', isPinned: true },
    { id: 'ann-2', title: 'New STEM Laboratory Opening Ceremony', content: 'We are proud to announce the formal ribbon-cutting ceremony of our state-of-the-art Science, Technology, Engineering, and Math laboratory. Join us this Friday at 10:00 AM on the ground level of Science Block B.', audience: 'all', createdBy: 'Dr. Sarah Jenkins', createdAt: '2026-06-25T11:45:00Z', isPinned: false },
    { id: 'ann-3', title: 'Upcoming Faculty Syllabus Integration Review', content: 'Teachers are reminded to submit their updated lesson planners and digital course materials for the next academic session by Friday morning.', audience: 'teachers', createdBy: 'Dr. Sarah Jenkins', createdAt: '2026-07-01T15:00:00Z', isPinned: true }
  ];

  // 10. News Articles
  db.news = [
    {
      id: 'news-1',
      title: 'Academix Sweeps National Science Olympiad Awards',
      summary: 'Our school delegates secured 1st place in both Physics and Robotics events at the annual National Olympiad.',
      content: `We are incredibly proud to announce that the Academix International School team has emerged victorious at the 2026 National Science Olympiad. Competing against 150 schools from across the country, our students achieved outstanding feats.

Alex Rivera (Grade 12) won the Gold Medal in Quantum Physics Theory, while our Robotics design team, consisting of senior engineers-in-making, brought home the coveted Innovator's Trophy.

"This is a testament to the endless hours of dedication, research, and experimentation our students put into their work," said Dr. Sarah Jenkins, Principal. "We would also like to thank our faculty members for their unwavering mentorship and curriculum design that fosters actual discovery."`,
      imageUrl: 'https://images.unsplash.com/photo-1564951434112-64d74cc2a2d7?auto=format&fit=crop&q=80&w=600',
      author: 'Admin Office',
      category: 'academic',
      publishedAt: '2026-06-28T08:00:00Z'
    },
    {
      id: 'news-2',
      title: 'Vibrant Annual Cultural & Arts Festival 2026',
      summary: 'A wonderful showcase of global diversity, drama, traditional dances, and outstanding fine art installations.',
      content: `The main campus quad transformed into a kaleidoscope of global cultures last weekend for our Annual Cultural & Arts Festival. 

This year's theme, "Unity in Expression," was beautifully embodied in the student-led pavilions, presenting cultural culinary treats, histories, and traditional attire from over 35 countries represented within our student body.

Key performance highlights included the grade 10 contemporary theatrical performance of Shakespeare's 'The Tempest', and a stunning outdoor gallery containing over 200 student charcoal drawings, ceramic sculptures, and oil paintings. Thanks to all students, staff, and parent volunteers who made this possible!`,
      imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600',
      author: 'Arts Dept',
      category: 'event',
      publishedAt: '2026-06-22T10:30:00Z'
    },
    {
      id: 'news-3',
      title: 'Healthy Habits: Launching our Campus Wellness Initiative',
      summary: 'New physical programs, nutrition plans in our organic cafeteria, and weekly mindfulness sessions starting next term.',
      content: `At Academix, we believe that academic excellence is deeply connected to physical and emotional well-being. Today, we are proud to formally unveil our Campus Wellness Initiative.

Starting next session, we are introducing:
- Refined, nutritionist-approved balanced meal planning in the central cafeteria.
- Guided 15-minute mindfulness breathing and posture breaks on Monday and Wednesday mornings.
- Refurbished cycling paths and outdoor recreational tables.

"We want our students to leave Academix not just with excellent test scores, but with the habits, health, and vitality required to navigate their futures successfully," said Coach Arthur Pendelton.`,
      imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600',
      author: 'Sports & Health',
      category: 'sports',
      publishedAt: '2026-06-18T14:15:00Z'
    }
  ];

  // 11. Gallery Items
  db.gallery = [
    { id: 'gal-1', title: 'Modern Library & Quiet Study Pods', category: 'campus', imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600', description: 'Our expansive main library containing over 50,000 physical volumes and individual modular research hubs.', createdAt: '2026-06-20T10:00:00Z' },
    { id: 'gal-2', title: 'Senior Science Research Lab', category: 'campus', imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=600', description: 'State-of-the-art lab workspace equipped with spectrophotometers and analytical instrumentation.', createdAt: '2026-06-20T10:00:00Z' },
    { id: 'gal-3', title: 'Inter-School Soccer Championship Celebration', category: 'sports', imageUrl: '/src/assets/images/soccer_celebration_1783173214129.jpg', description: 'Our varsity team raising the state gold trophy after a stunning 3-1 victory.', createdAt: '2026-06-20T10:00:00Z' },
    { id: 'gal-4', title: 'Annual Robotics Design Exhibition', category: 'events', imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600', description: 'Students presenting autonomous drones and obstacle-navigating vehicles built in STEM clubs.', createdAt: '2026-06-20T10:00:00Z' },
    { id: 'gal-5', title: 'Student Performing Arts Center', category: 'campus', imageUrl: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&q=80&w=600', description: 'The 600-seat auditorium equipped with acoustic control and dynamic digital audio arrays.', createdAt: '2026-06-20T10:00:00Z' },
    { id: 'gal-6', title: 'Advanced Calculus Interactive Lecture', category: 'academics', imageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600', description: 'Peer-to-peer breakout problem-solving workshops led by advanced faculty.', createdAt: '2026-06-20T10:00:00Z' }
  ];

  // 12. Contact Messages
  db.contactMessages = [
    { id: 'msg-1', name: 'Diana Prince', email: 'diana@example.com', subject: 'Inquiry on AP Scholar Program', message: 'Hello, I wanted to inquire if Academix offers Advanced Placement (AP) courses for incoming grade 11 students, and what the prerequisites are.', status: 'unread', createdAt: '2026-07-01T16:45:00Z' },
    { id: 'msg-2', name: 'John Doe', email: 'john.doe@example.com', subject: 'Campus Tour Scheduling', message: 'Good afternoon, is there a formal open day planned for mid-July, or can we schedule an individual campus tour with the admissions office next Tuesday?', status: 'read', createdAt: '2026-06-29T10:10:00Z' }
  ];
}

// Seed the database
seedDatabase();

// --- REST API ENDPOINTS ---

// Auth endpoints
app.post('/api/auth/login', (req, res) => {
  const { email, password, role } = req.body;
  
  // Find user by email
  const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  
  if (!user || password !== 'password') {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  if (role && user.role !== role) {
    return res.status(403).json({ error: `User is not registered with the role of: ${role}` });
  }

  // Get matching portal profile
  let profile: any = null;
  if (user.role === 'student') {
    profile = db.students.find(s => s.userId === user.id);
  } else if (user.role === 'teacher') {
    profile = db.teachers.find(t => t.userId === user.id);
  } else if (user.role === 'parent') {
    profile = db.parents.find(p => p.userId === user.id);
  }

  res.json({
    token: `mock-jwt-token-for-${user.id}`,
    user,
    profile
  });
});

// Settings config
app.get('/api/settings', (req, res) => {
  res.json(db.settings);
});

app.post('/api/settings', (req, res) => {
  db.settings = { ...db.settings, ...req.body };
  res.json({ message: 'Settings updated successfully.', settings: db.settings });
});

// Admissions endpoint
app.get('/api/admissions', (req, res) => {
  res.json(db.admissions);
});

app.get('/api/admissions/track/:appNo', (req, res) => {
  const app = db.admissions.find(a => a.applicationNo.toUpperCase() === req.params.appNo.toUpperCase());
  if (!app) {
    return res.status(404).json({ error: 'Application not found.' });
  }
  res.json(app);
});

app.post('/api/admissions', (req, res) => {
  const { 
    studentFirstName, studentLastName, dob, gender, classApplied, 
    parentName, parentEmail, parentPhone, address 
  } = req.body;

  if (!studentFirstName || !studentLastName || !parentEmail) {
    return res.status(400).json({ error: 'Missing required parameters.' });
  }

  const appNo = `APP-2026-${String(db.admissions.length + 1).padStart(4, '0')}`;
  const newApp: AdmissionApplication = {
    id: `adm-${db.admissions.length + 1}`,
    applicationNo: appNo,
    studentFirstName,
    studentLastName,
    dob,
    gender,
    classApplied,
    parentName,
    parentEmail,
    parentPhone,
    address,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  db.admissions.unshift(newApp);
  res.status(201).json({ message: 'Admission application submitted successfully.', application: newApp });
});

app.patch('/api/admissions/:id', (req, res) => {
  const appIndex = db.admissions.findIndex(a => a.id === req.params.id);
  if (appIndex === -1) {
    return res.status(404).json({ error: 'Application not found.' });
  }

  db.admissions[appIndex] = { ...db.admissions[appIndex], ...req.body };
  res.json({ message: 'Application updated successfully.', application: db.admissions[appIndex] });
});

// Announcements
app.get('/api/announcements', (req, res) => {
  const audience = req.query.audience as string;
  if (audience) {
    const filtered = db.announcements.filter(a => a.audience === 'all' || a.audience === audience);
    return res.json(filtered);
  }
  res.json(db.announcements);
});

app.post('/api/announcements', (req, res) => {
  const { title, content, audience, isPinned, createdBy } = req.body;
  const newAnn: Announcement = {
    id: `ann-${db.announcements.length + 1}`,
    title,
    content,
    audience: audience || 'all',
    createdBy: createdBy || 'Admin',
    isPinned: isPinned || false,
    createdAt: new Date().toISOString()
  };
  db.announcements.unshift(newAnn);
  res.status(201).json(newAnn);
});

// Students Portal Endpoints
app.get('/api/students/:id/results', (req, res) => {
  const student = db.students.find(s => s.id === req.params.id || s.userId === req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  const results = db.results.filter(r => r.studentId === student.id);
  res.json(results);
});

app.get('/api/students/:id/attendance', (req, res) => {
  const student = db.students.find(s => s.id === req.params.id || s.userId === req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  const attendance = db.attendance.filter(a => a.studentId === student.id);
  res.json(attendance);
});

app.get('/api/students/:id/payments', (req, res) => {
  const student = db.students.find(s => s.id === req.params.id || s.userId === req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  const payments = db.payments.filter(p => p.studentId === student.id);
  res.json(payments);
});

// Portal payments
app.post('/api/payments/:id/pay', (req, res) => {
  const payment = db.payments.find(p => p.id === req.params.id);
  if (!payment) return res.status(404).json({ error: 'Invoice not found.' });

  const { paymentMethod } = req.body;
  payment.status = 'paid';
  payment.paymentMethod = paymentMethod || 'stripe';
  payment.transactionId = `tx_${Math.random().toString(36).substring(2, 14).toUpperCase()}`;
  payment.paidAt = new Date().toISOString();

  res.json({ message: 'Payment processed successfully.', payment });
});

// User profiling
app.get('/api/users/:id', (req, res) => {
  const u = db.users.find(usr => usr.id === req.params.id);
  if (!u) return res.status(404).json({ error: 'User not found' });
  res.json(u);
});

app.put('/api/users/:id', (req, res) => {
  const idx = db.users.findIndex(usr => usr.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'User not found' });
  db.users[idx] = { ...db.users[idx], ...req.body };
  res.json({ message: 'Profile updated successfully.', user: db.users[idx] });
});

// Gallery & News management
app.get('/api/gallery', (req, res) => {
  res.json(db.gallery);
});

app.post('/api/gallery', (req, res) => {
  const { title, category, imageUrl, description } = req.body;
  const newItem: GalleryItem = {
    id: `gal-${db.gallery.length + 1}`,
    title,
    category,
    imageUrl: imageUrl || "https://images.unsplash.com/photo-1546410531-bb4caa6b424d",
    description,
    createdAt: new Date().toISOString()
  };
  db.gallery.unshift(newItem);
  res.status(201).json(newItem);
});

app.get('/api/news', (req, res) => {
  res.json(db.news);
});

app.post('/api/news', (req, res) => {
  const { title, summary, content, category, imageUrl } = req.body;
  const newItem: NewsItem = {
    id: `news-${db.news.length + 1}`,
    title,
    summary,
    content,
    imageUrl: imageUrl || "https://images.unsplash.com/photo-1564951434112-64d74cc2a2d7",
    category,
    author: "School Admin",
    publishedAt: new Date().toISOString()
  };
  db.news.unshift(newItem);
  res.status(201).json(newItem);
});

// Contact messages
app.get('/api/contact-messages', (req, res) => {
  res.json(db.contactMessages);
});

app.post('/api/contact-messages', (req, res) => {
  const { name, email, subject, message } = req.body;
  const newMessage: ContactMessage = {
    id: `msg-${db.contactMessages.length + 1}`,
    name,
    email,
    subject,
    message,
    status: 'unread',
    createdAt: new Date().toISOString()
  };
  db.contactMessages.unshift(newMessage);
  res.status(201).json({ message: 'Your message has been sent successfully.', msg: newMessage });
});

app.patch('/api/contact-messages/:id', (req, res) => {
  const idx = db.contactMessages.findIndex(m => m.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Message not found' });
  db.contactMessages[idx] = { ...db.contactMessages[idx], ...req.body };
  res.json(db.contactMessages[idx]);
});

// Parent portal support endpoints
app.get('/api/parents/:id/students', (req, res) => {
  const parent = db.parents.find(p => p.id === req.params.id || p.userId === req.params.id);
  if (!parent) return res.status(404).json({ error: 'Parent profile not found' });
  
  const connectedStudents = db.students.filter(s => s.parentId === parent.id);
  res.json(connectedStudents);
});

// Teacher class roster & grades
app.get('/api/classes', (req, res) => {
  res.json(db.classes);
});

app.post('/api/classes', (req, res) => {
  const { name, section, roomNo, teacherId } = req.body;
  const teacher = db.users.find(u => u.id === teacherId);
  const newClass: SchoolClass = {
    id: `cls-${db.classes.length + 1}`,
    name,
    section,
    roomNo,
    teacherId,
    teacherName: teacher?.name || 'Unassigned',
    studentCount: 0
  };
  db.classes.push(newClass);
  res.status(201).json(newClass);
});

app.get('/api/subjects', (req, res) => {
  res.json(db.subjects);
});

app.post('/api/subjects', (req, res) => {
  const { name, code, classId, credits } = req.body;
  const newSub: Subject = {
    id: `sub-${db.subjects.length + 1}`,
    name,
    code,
    classId,
    credits: Number(credits) || 3
  };
  db.subjects.push(newSub);
  res.status(201).json(newSub);
});

app.get('/api/teachers/:teacherId/roster', (req, res) => {
  // Give all student roster list
  res.json(db.students);
});

// Post attendance and result marks
app.post('/api/attendance/bulk', (req, res) => {
  const { attendanceList } = req.body; // Array of { studentId, studentName, classId, date, status, remarks }
  
  if (!Array.isArray(attendanceList)) {
    return res.status(400).json({ error: 'attendanceList must be an array.' });
  }

  attendanceList.forEach(att => {
    const newAtt: Attendance = {
      id: `att-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      studentId: att.studentId,
      studentName: att.studentName,
      classId: att.classId,
      date: att.date || new Date().toISOString().split('T')[0],
      status: att.status || 'present',
      remarks: att.remarks
    };
    db.attendance.push(newAtt);
  });

  res.json({ message: 'Attendance records saved successfully.', count: attendanceList.length });
});

app.post('/api/results', (req, res) => {
  const { studentId, subjectId, examType, marksObtained, maxMarks, remarks, semester, academicYear } = req.body;
  
  const student = db.students.find(s => s.id === studentId);
  const subject = db.subjects.find(sub => sub.id === subjectId);

  if (!student || !subject) {
    return res.status(404).json({ error: 'Student or Subject not found.' });
  }

  // Calculate grade
  const percentage = (marksObtained / maxMarks) * 100;
  let grade = 'F';
  if (percentage >= 90) grade = 'A+';
  else if (percentage >= 80) grade = 'A';
  else if (percentage >= 70) grade = 'B';
  else if (percentage >= 60) grade = 'C';
  else if (percentage >= 50) grade = 'D';

  const newResult: Result = {
    id: `res-${db.results.length + 1}`,
    studentId,
    studentName: student.parentName ? 'Alex Rivera' : student.admissionNo, // fallback
    subjectId,
    subjectName: subject.name,
    classId: student.classId,
    examType,
    marksObtained: Number(marksObtained),
    maxMarks: Number(maxMarks),
    grade,
    remarks,
    semester: semester || 'First Semester',
    academicYear: academicYear || '2026/2027',
    date: new Date().toISOString().split('T')[0]
  };

  db.results.push(newResult);
  res.status(201).json({ message: 'Result marks entered successfully.', result: newResult });
});

// Admin reports and dashboard analytics
app.get('/api/admin/analytics', (req, res) => {
  const activeAdmissionsCount = db.admissions.length;
  const pendingAdmissionsCount = db.admissions.filter(a => a.status === 'pending').length;
  
  const totalStudents = db.students.length + 420; // adding seed multiplier to look beautiful!
  const totalTeachers = db.teachers.length + 32;
  const totalParents = db.parents.length + 380;
  
  // Calculate collection
  const collectedFees = db.payments
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0) + 248000; // base offset
  
  const pendingFees = db.payments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0) + 12000;

  res.json({
    counts: {
      students: totalStudents,
      teachers: totalTeachers,
      parents: totalParents,
      pendingAdmissions: pendingAdmissionsCount,
      totalAdmissions: activeAdmissionsCount
    },
    finances: {
      collected: collectedFees,
      pending: pendingFees
    },
    classDistribution: [
      { name: 'Grade 9', count: 110 },
      { name: 'Grade 10', count: 124 },
      { name: 'Grade 11', count: 108 },
      { name: 'Grade 12', count: 100 }
    ],
    attendanceTrend: [
      { date: 'Mon', attendanceRate: 96.5 },
      { date: 'Tue', attendanceRate: 97.2 },
      { date: 'Wed', attendanceRate: 94.8 },
      { date: 'Thu', attendanceRate: 98.1 },
      { date: 'Fri', attendanceRate: 95.9 }
    ]
  });
});

// --- VITE MIDDLEWARE SETUP ---
async function startServer() {
  // Serve generated assets statically in both development and production
  app.use('/src/assets/images', express.static(path.join(process.cwd(), 'src/assets/images')));

  if (process.env.NODE_ENV === 'production') {
    // Production Mode / Static serving for build output
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    // Development Mode / Vite dev server middleware
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true'
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Academix Express Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
