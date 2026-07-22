<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\AdmissionController;
use App\Http\Controllers\API\StudentController;
use App\Http\Controllers\API\TeacherController;
use App\Http\Controllers\API\ParentController;
use App\Http\Controllers\API\AdminController;
use App\Http\Controllers\API\PaymentController;
use App\Http\Controllers\API\PublicController;

/*
|--------------------------------------------------------------------------
| API Routes - Laravel 12 School Management API
|--------------------------------------------------------------------------
*/

// Public Website Endpoints
Route::get('/settings', [PublicController::class, 'getSettings']);
Route::get('/news', [PublicController::class, 'getNews']);
Route::get('/gallery', [PublicController::class, 'getGallery']);
Route::post('/contact', [PublicController::class, 'submitContactMessage']);
Route::post('/newsletter/subscribe', [PublicController::class, 'subscribeNewsletter']);

// Admissions System (Public multi-step submission & tracking)
Route::post('/admissions', [AdmissionController::class, 'submitApplication']);
Route::get('/admissions/track/{appNo}', [AdmissionController::class, 'trackApplication']);

// Authentication System
Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/auth/password-reset/send', [AuthController::class, 'sendResetLink']);
Route::post('/auth/password-reset/confirm', [AuthController::class, 'confirmReset']);

// Protected Authenticated Routes (Requires Laravel Sanctum)
Route::middleware('auth:sanctum')->group(function () {
    
    // Core Profile management
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::put('/auth/profile/update', [AuthController::class, 'updateProfile']);
    Route::post('/auth/2fa/verify', [AuthController::class, 'verifyTwoFactor']);

    // STUDENT PORTAL (Requires student role middleware)
    Route::middleware('role:student')->group(function () {
        Route::get('/student/dashboard', [StudentController::class, 'getDashboard']);
        Route::get('/student/results', [StudentController::class, 'getResults']);
        Route::get('/student/attendance', [StudentController::class, 'getAttendance']);
        Route::get('/student/timetable', [StudentController::class, 'getTimetable']);
        Route::get('/student/assignments', [StudentController::class, 'getAssignments']);
        Route::get('/student/payments', [StudentController::class, 'getPayments']);
        Route::post('/student/payments/{invoiceNo}/pay', [PaymentController::class, 'payInvoice']);
        Route::get('/student/materials', [StudentController::class, 'getCourseMaterials']);
    });

    // PARENT PORTAL (Requires parent role middleware)
    Route::middleware('role:parent')->group(function () {
        Route::get('/parent/dashboard', [ParentController::class, 'getDashboard']);
        Route::get('/parent/wards', [ParentController::class, 'getWards']);
        Route::get('/parent/wards/{studentId}/performance', [ParentController::class, 'getWardPerformance']);
        Route::get('/parent/wards/{studentId}/attendance', [ParentController::class, 'getWardAttendance']);
        Route::get('/parent/wards/{studentId}/payments', [ParentController::class, 'getWardPayments']);
        Route::post('/parent/wards/{studentId}/payments/{invoiceNo}/pay', [PaymentController::class, 'payInvoice']);
        Route::post('/parent/message/teacher', [ParentController::class, 'messageTeacher']);
    });

    // TEACHER PORTAL (Requires teacher role middleware)
    Route::middleware('role:teacher')->group(function () {
        Route::get('/teacher/dashboard', [TeacherController::class, 'getDashboard']);
        Route::get('/teacher/classes', [TeacherController::class, 'getClasses']);
        Route::get('/teacher/classes/{classId}/roster', [TeacherController::class, 'getClassRoster']);
        Route::post('/teacher/attendance/bulk', [TeacherController::class, 'submitBulkAttendance']);
        Route::post('/teacher/results/enter', [TeacherController::class, 'enterResultMark']);
        Route::post('/teacher/assignments/create', [TeacherController::class, 'createAssignment']);
        Route::get('/teacher/analytics', [TeacherController::class, 'getPerformanceAnalytics']);
    });

    // ADMIN PANEL (Requires admin role middleware)
    Route::middleware('role:admin')->group(function () {
        Route::get('/admin/analytics', [AdminController::class, 'getAnalyticsOverview']);
        Route::apiResource('/admin/users', AdminController::class . '\UserController');
        Route::apiResource('/admin/students', AdminController::class . '\StudentController');
        Route::apiResource('/admin/teachers', AdminController::class . '\TeacherController');
        Route::apiResource('/admin/parents', AdminController::class . '\ParentController');
        Route::apiResource('/admin/classes', AdminController::class . '\ClassController');
        Route::apiResource('/admin/subjects', AdminController::class . '\SubjectController');
        
        // Admission workflow management
        Route::get('/admin/admissions', [AdminController::class, 'getAdmissions']);
        Route::patch('/admin/admissions/{id}/status', [AdminController::class, 'updateAdmissionStatus']);
        Route::get('/admin/admissions/{id}/pdf', [AdminController::class, 'exportAdmissionPdf']);

        // CMS & News/Gallery management
        Route::post('/admin/news', [AdminController::class, 'createNewsItem']);
        Route::post('/admin/gallery', [AdminController::class, 'createGalleryItem']);
        Route::get('/admin/contact-messages', [AdminController::class, 'getContactMessages']);
        Route::patch('/admin/contact-messages/{id}', [AdminController::class, 'updateMessageStatus']);
        
        // General School settings
        Route::post('/admin/settings', [AdminController::class, 'updateSchoolSettings']);
    });
});
