<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Admission;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class AdmissionController extends Controller
{
    /**
     * Submit an Admission Application
     */
    public function submitApplication(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'student_first_name' => 'required|string|max:100',
            'student_last_name' => 'required|string|max:100',
            'dob' => 'required|date',
            'gender' => 'required|string|in:Male,Female,Other',
            'class_applied' => 'required|string',
            'parent_name' => 'required|string|max:200',
            'parent_email' => 'required|email',
            'parent_phone' => 'required|string|max:20',
            'address' => 'required|string',
            'passport_photo' => 'sometimes|file|mimes:jpeg,png,jpg|max:2048',
            'birth_certificate' => 'sometimes|file|mimes:pdf,jpeg,png,jpg|max:5120',
            'previous_report_card' => 'sometimes|file|mimes:pdf|max:5120',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // Generate application tracking number
        $appNo = 'APP-' . now()->year . '-' . strtoupper(Str::random(5));

        // Handle File Uploads (Laravel storage)
        $passportPath = null;
        $birthCertPath = null;
        $reportCardPath = null;

        if ($request->hasFile('passport_photo')) {
            $passportPath = $request->file('passport_photo')->store('admissions/passports', 'public');
        }
        if ($request->hasFile('birth_certificate')) {
            $birthCertPath = $request->file('birth_certificate')->store('admissions/birth_certs', 'public');
        }
        if ($request->hasFile('previous_report_card')) {
            $reportCardPath = $request->file('previous_report_card')->store('admissions/report_cards', 'public');
        }

        // Create application
        $admission = Admission::create([
            'application_no' => $appNo,
            'student_first_name' => $request->student_first_name,
            'student_last_name' => $request->student_last_name,
            'dob' => $request->dob,
            'gender' => $request->gender,
            'class_applied' => $request->class_applied,
            'parent_name' => $request->parent_name,
            'parent_email' => $request->parent_email,
            'parent_phone' => $request->parent_phone,
            'address' => $request->address,
            'passport_photo' => $passportPath,
            'birth_certificate' => $birthCertPath,
            'previous_report_card' => $reportCardPath,
            'status' => 'pending',
        ]);

        // Simulated: Send email notification to parent with application tracking number
        // Mail::to($admission->parent_email)->send(new AdmissionSubmittedMail($admission));

        return response()->json([
            'message' => 'Your admission application has been submitted successfully.',
            'application_no' => $appNo,
            'application' => $admission
        ], 201);
    }

    /**
     * Track application status
     */
    public function trackApplication($appNo)
    {
        $admission = Admission::where('application_no', strtoupper($appNo))->first();

        if (!$admission) {
            return response()->json(['error' => 'No admission application found with tracking code: ' . $appNo], 404);
        }

        return response()->json([
            'application_no' => $admission->application_no,
            'student_name' => $admission->student_first_name . ' ' . $admission->student_last_name,
            'class_applied' => $admission->class_applied,
            'status' => $admission->status, // 'pending', 'reviewing', 'approved', 'rejected'
            'admin_remarks' => $admission->admin_remarks,
            'submitted_at' => $admission->created_at->toIso8601String(),
        ]);
    }
}
