/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'admin' | 'teacher' | 'student' | 'parent';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  address?: string;
  createdAt: string;
}

export interface Student {
  id: string;
  userId: string;
  admissionNo: string;
  classId: string;
  className: string;
  parentId: string;
  parentName: string;
  rollNo: string;
  dob: string;
  gender: string;
  bloodGroup?: string;
  enrollmentDate: string;
  status: 'active' | 'suspended' | 'graduated';
}

export interface Teacher {
  id: string;
  userId: string;
  employeeNo: string;
  designation: string;
  qualification: string;
  joiningDate: string;
  specialization: string;
  status: 'active' | 'on_leave' | 'inactive';
}

export interface Parent {
  id: string;
  userId: string;
  occupation: string;
  relationship: string;
  emergencyContact: string;
}

export interface SchoolClass {
  id: string;
  name: string;
  section: string;
  roomNo: string;
  teacherId?: string;
  teacherName?: string;
  studentCount?: number;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  classId: string;
  teacherId?: string;
  teacherName?: string;
  credits?: number;
}

export interface Result {
  id: string;
  studentId: string;
  studentName: string;
  subjectId: string;
  subjectName: string;
  classId: string;
  examType: 'mid_term' | 'final' | 'test' | 'assignment';
  marksObtained: number;
  maxMarks: number;
  grade: string;
  remarks: string;
  semester: string;
  academicYear: string;
  date: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  studentName: string;
  classId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  remarks?: string;
}

export interface AdmissionApplication {
  id: string;
  applicationNo: string;
  studentFirstName: string;
  studentLastName: string;
  dob: string;
  gender: string;
  classApplied: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  address: string;
  passportPhoto?: string;
  birthCertificate?: string;
  previousReportCard?: string;
  status: 'pending' | 'reviewing' | 'approved' | 'rejected';
  adminRemarks?: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  feeType: 'tuition' | 'exam' | 'library' | 'transport' | 'other';
  status: 'paid' | 'pending' | 'failed';
  paymentMethod: 'stripe' | 'paystack' | 'flutterwave' | 'cash';
  transactionId?: string;
  invoiceNo: string;
  dueDate: string;
  paidAt?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  audience: 'all' | 'students' | 'teachers' | 'parents';
  createdBy: string;
  createdAt: string;
  isPinned: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'campus' | 'sports' | 'events' | 'academics';
  imageUrl: string;
  description?: string;
  createdAt: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  author: string;
  category: 'academic' | 'sports' | 'announcement' | 'event';
  publishedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  createdAt: string;
}
