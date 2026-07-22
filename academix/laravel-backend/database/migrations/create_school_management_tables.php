<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // 1. Users table (role-based authentication)
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('role')->default('student'); // 'admin', 'teacher', 'student', 'parent'
            $table->string('avatar')->nullable();
            $table->string('phone')->nullable();
            $table->text('address')->nullable();
            $table->boolean('is_two_factor_enabled')->default(false);
            $table->string('two_factor_code')->nullable();
            $table->timestamp('two_factor_expires_at')->nullable();
            $table->rememberToken();
            $table->timestamps();
        });

        // 2. Parents table
        Schema::create('school_parents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('occupation')->nullable();
            $table->string('relationship'); // 'Father', 'Mother', 'Guardian'
            $table->string('emergency_contact');
            $table->timestamps();
        });

        // 3. Teachers table
        Schema::create('teachers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('employee_no')->unique();
            $table->string('designation'); // 'Senior Instructor', etc.
            $table->string('qualification');
            $table->date('joining_date');
            $table->string('specialization');
            $table->string('status')->default('active'); // 'active', 'on_leave', 'inactive'
            $table->timestamps();
        });

        // 4. Classes table
        Schema::create('school_classes', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // 'Grade 10', etc.
            $table->string('section'); // 'A', 'B', etc.
            $table->string('room_no')->nullable();
            $table->foreignId('teacher_id')->nullable()->constrained('users')->onDelete('set null'); // Class teacher
            $table->timestamps();
        });

        // 5. Students table
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('admission_no')->unique();
            $table->foreignId('school_class_id')->nullable()->constrained('school_classes')->onDelete('set null');
            $table->foreignId('parent_id')->nullable()->constrained('school_parents')->onDelete('set null');
            $table->string('roll_no')->nullable();
            $table->date('dob');
            $table->string('gender');
            $table->string('blood_group')->nullable();
            $table->date('enrollment_date');
            $table->string('status')->default('active'); // 'active', 'suspended', 'graduated'
            $table->timestamps();
        });

        // 6. Subjects table
        Schema::create('subjects', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('code')->unique();
            $table->foreignId('school_class_id')->constrained('school_classes')->onDelete('cascade');
            $table->foreignId('teacher_id')->nullable()->constrained('users')->onDelete('set null');
            $table->integer('credits')->default(3);
            $table->timestamps();
        });

        // 7. Results table
        Schema::create('results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students')->onDelete('cascade');
            $table->foreignId('subject_id')->constrained('subjects')->onDelete('cascade');
            $table->string('exam_type'); // 'mid_term', 'final', 'test', 'assignment'
            $table->decimal('marks_obtained', 5, 2);
            $table->decimal('max_marks', 5, 2)->default(100.00);
            $table->string('grade', 5);
            $table->text('remarks')->nullable();
            $table->string('semester'); // 'First Semester', 'Second Semester'
            $table->string('academic_year'); // '2026/2027'
            $table->date('date');
            $table->timestamps();
        });

        // 8. Attendance table
        Schema::create('attendances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students')->onDelete('cascade');
            $table->foreignId('school_class_id')->constrained('school_classes')->onDelete('cascade');
            $table->date('date');
            $table->string('status')->default('present'); // 'present', 'absent', 'late', 'excused'
            $table->text('remarks')->nullable();
            $table->timestamps();
        });

        // 9. Admissions table
        Schema::create('admissions', function (Blueprint $table) {
            $table->id();
            $table->string('application_no')->unique();
            $table->string('student_first_name');
            $table->string('student_last_name');
            $table->date('dob');
            $table->string('gender');
            $table->string('class_applied');
            $table->string('parent_name');
            $table->string('parent_email');
            $table->string('parent_phone');
            $table->text('address');
            $table->string('passport_photo')->nullable();
            $table->string('birth_certificate')->nullable();
            $table->string('previous_report_card')->nullable();
            $table->string('status')->default('pending'); // 'pending', 'reviewing', 'approved', 'rejected'
            $table->text('admin_remarks')->nullable();
            $table->timestamps();
        });

        // 10. Payments table
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students')->onDelete('cascade');
            $table->decimal('amount', 10, 2);
            $table->string('fee_type'); // 'tuition', 'exam', 'library', 'transport', 'other'
            $table->string('status')->default('pending'); // 'paid', 'pending', 'failed'
            $table->string('payment_method')->nullable(); // 'stripe', 'paystack', 'flutterwave', 'cash'
            $table->string('transaction_id')->nullable();
            $table->string('invoice_no')->unique();
            $table->date('due_date');
            $table->timestamp('paid_at')->nullable();
            $table->timestamps();
        });

        // 11. Announcements table
        Schema::create('announcements', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('content');
            $table->string('audience')->default('all'); // 'all', 'students', 'teachers', 'parents'
            $table->string('created_by');
            $table->boolean('is_pinned')->default(false);
            $table->timestamps();
        });

        // 12. Gallery table
        Schema::create('galleries', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('category'); // 'campus', 'sports', 'events', 'academics'
            $table->string('image_url');
            $table->text('description')->nullable();
            $table->timestamps();
        });

        // 13. News table
        Schema::create('news', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('summary');
            $table->text('content');
            $table->string('image_url');
            $table->string('author');
            $table->string('category'); // 'academic', 'sports', 'announcement', 'event'
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });

        // 14. Contact Messages table
        Schema::create('contact_messages', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email');
            $table->string('subject');
            $table->text('message');
            $table->string('status')->default('unread'); // 'unread', 'read', 'replied'
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contact_messages');
        Schema::dropIfExists('news');
        Schema::dropIfExists('galleries');
        Schema::dropIfExists('announcements');
        Schema::dropIfExists('payments');
        Schema::dropIfExists('admissions');
        Schema::dropIfExists('attendances');
        Schema::dropIfExists('results');
        Schema::dropIfExists('subjects');
        Schema::dropIfExists('students');
        Schema::dropIfExists('school_classes');
        Schema::dropIfExists('teachers');
        Schema::dropIfExists('school_parents');
        Schema::dropIfExists('users');
    }
};
