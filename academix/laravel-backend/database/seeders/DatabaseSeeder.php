<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\SchoolParent;
use App\Models\Teacher;
use App\Models\SchoolClass;
use App\Models\Subject;
use App\Models\Result;
use App\Models\Attendance;
use App\Models\Admission;
use App\Models\Payment;
use App\Models\Announcement;
use App\Models\Gallery;
use App\Models\News;
use App\Models\ContactMessage;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Create Admins
        $adminUser = User::create([
            'name' => 'Dr. Sarah Jenkins',
            'email' => 'admin@school.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'phone' => '+1 (555) 123-4567',
            'address' => '12 Admin Suite, Springfield',
            'avatar' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
            'email_verified_at' => now(),
        ]);

        // 2. Create Teachers
        $teacherUser = User::create([
            'name' => 'Prof. Marcus Vance',
            'email' => 'teacher@school.com',
            'password' => Hash::make('password'),
            'role' => 'teacher',
            'phone' => '+1 (555) 234-5678',
            'address' => '45 Faculty Row, Springfield',
            'avatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
            'email_verified_at' => now(),
        ]);

        $teacherProfile = Teacher::create([
            'user_id' => $teacherUser->id,
            'employee_no' => 'EMP-2025-081',
            'designation' => 'Senior Mathematics Instructor',
            'qualification' => 'Ph.D. in Applied Mathematics',
            'joining_date' => '2025-01-15',
            'specialization' => 'Calculus, Geometry, Statistics',
            'status' => 'active',
        ]);

        // 3. Create Parents
        $parentUser = User::create([
            'name' => 'Carlos Rivera',
            'email' => 'parent@school.com',
            'password' => Hash::make('password'),
            'role' => 'parent',
            'phone' => '+1 (555) 456-7890',
            'address' => '102 Maple Road, Springfield',
            'avatar' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
            'email_verified_at' => now(),
        ]);

        $parentProfile = SchoolParent::create([
            'user_id' => $parentUser->id,
            'occupation' => 'Structural Engineer',
            'relationship' => 'Father',
            'emergency_contact' => '+1 (555) 456-7891',
        ]);

        // 4. Create School Classes
        $class12s = SchoolClass::create([
            'name' => 'Grade 12',
            'section' => 'Science',
            'room_no' => 'Lab 3',
            'teacher_id' => $teacherUser->id,
        ]);

        $class10a = SchoolClass::create([
            'name' => 'Grade 10',
            'section' => 'A',
            'room_no' => 'Room 101',
            'teacher_id' => $teacherUser->id,
        ]);

        // 5. Create Students
        $studentUser = User::create([
            'name' => 'Alex Rivera',
            'email' => 'student@school.com',
            'password' => Hash::make('password'),
            'role' => 'student',
            'phone' => '+1 (555) 345-6789',
            'address' => '89 Dorm Lane, Springfield',
            'avatar' => 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150',
            'email_verified_at' => now(),
        ]);

        $studentProfile = Student::create([
            'user_id' => $studentUser->id,
            'admission_no' => 'ADM-2025-0412',
            'school_class_id' => $class12s->id,
            'parent_id' => $parentProfile->id,
            'roll_no' => '18',
            'dob' => '2008-05-14',
            'gender' => 'Male',
            'blood_group' => 'O+',
            'enrollment_date' => '2025-09-01',
            'status' => 'active',
        ]);

        // 6. Create Subjects
        $math = Subject::create([
            'name' => 'Advanced Calculus',
            'code' => 'MTH-401',
            'school_class_id' => $class12s->id,
            'teacher_id' => $teacherUser->id,
            'credits' => 4,
        ]);

        $physics = Subject::create([
            'name' => 'Quantum Mechanics Basics',
            'code' => 'PHY-402',
            'school_class_id' => $class12s->id,
            'teacher_id' => $teacherUser->id,
            'credits' => 4,
        ]);

        // 7. Seed Results
        Result::create([
            'student_id' => $studentProfile->id,
            'subject_id' => $math->id,
            'exam_type' => 'mid_term',
            'marks_obtained' => 88.00,
            'max_marks' => 100.00,
            'grade' => 'A',
            'remarks' => 'Excellent logical skills.',
            'semester' => 'First Semester',
            'academic_year' => '2026/2027',
            'date' => '2026-03-12',
        ]);

        Result::create([
            'student_id' => $studentProfile->id,
            'subject_id' => $physics->id,
            'exam_type' => 'mid_term',
            'marks_obtained' => 92.00,
            'max_marks' => 100.00,
            'grade' => 'A+',
            'remarks' => 'Out-of-box thinker.',
            'semester' => 'First Semester',
            'academic_year' => '2026/2027',
            'date' => '2026-03-14',
        ]);

        // 8. Seed Attendance
        for ($i = 0; $i < 5; $i++) {
            Attendance::create([
                'student_id' => $studentProfile->id,
                'school_class_id' => $class12s->id,
                'date' => now()->subDays($i)->format('Y-m-d'),
                'status' => $i === 2 ? 'late' : 'present',
                'remarks' => $i === 2 ? 'Late due to weather conditions.' : 'On time.',
            ]);
        }

        // 9. Seed Announcements
        Announcement::create([
            'title' => 'Summer Term Academic Report Release',
            'content' => 'The academic results and full progress reports for the current term will be available online on the student and parent portals starting July 10, 2026. Parents are requested to review.',
            'audience' => 'all',
            'created_by' => 'Dr. Sarah Jenkins',
            'is_pinned' => true,
        ]);

        // 10. Seed News
        News::create([
            'title' => 'Academix Sweeps National Science Olympiad Awards',
            'summary' => 'Our school delegates secured 1st place in both Physics and Robotics events at the annual National Olympiad.',
            'content' => 'We are incredibly proud to announce that the Academix International School team has emerged victorious at the 2026 National Science Olympiad...',
            'image_url' => 'https://images.unsplash.com/photo-1564951434112-64d74cc2a2d7?auto=format&fit=crop&q=80&w=600',
            'author' => 'Admin Office',
            'category' => 'academic',
            'published_at' => now(),
        ]);

        // 11. Seed Galleries
        Gallery::create([
            'title' => 'Modern Library & Quiet Study Pods',
            'category' => 'campus',
            'image_url' => 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600',
            'description' => 'Our expansive main library containing over 50,000 physical volumes.',
        ]);

        // 12. Seed Contacts
        ContactMessage::create([
            'name' => 'Diana Prince',
            'email' => 'diana@example.com',
            'subject' => 'Inquiry on AP Scholar Program',
            'message' => 'Hello, I wanted to inquire if Academix offers Advanced Placement (AP) courses for incoming grade 11 students.',
            'status' => 'unread',
        ]);

        // 13. Seed Payments
        Payment::create([
            'student_id' => $studentProfile->id,
            'amount' => 1500.00,
            'fee_type' => 'tuition',
            'status' => 'paid',
            'payment_method' => 'stripe',
            'transaction_id' => 'ch_3Mv8Y1Lkd67V1X21021uYm4G',
            'invoice_no' => 'INV-2026-001',
            'due_date' => now()->subMonths(1)->format('Y-m-d'),
            'paid_at' => now()->subMonths(1),
        ]);

        Payment::create([
            'student_id' => $studentProfile->id,
            'amount' => 1800.00,
            'fee_type' => 'tuition',
            'status' => 'pending',
            'invoice_no' => 'INV-2026-015',
            'due_date' => now()->addMonths(2)->format('Y-m-d'),
        ]);
    }
}
