<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * User Login API
     */
    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required',
            'role' => 'required|in:admin,teacher,student,parent'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['error' => 'Invalid credentials provided.'], 401);
        }

        if ($user->role !== $request->role) {
            return response()->json(['error' => 'Unauthorized. User is not registered with this role.'], 403);
        }

        // Two factor check (Simulated / Configurable)
        if ($user->is_two_factor_enabled) {
            $code = rand(100000, 999999);
            $user->update([
                'two_factor_code' => Hash::make($code),
                'two_factor_expires_at' => now()->addMinutes(10),
            ]);

            // In real app, dispatch mail/SMS here

            return response()->json([
                'two_factor_required' => true,
                'email' => $user->email,
                'message' => 'A verification code has been dispatched to your email.'
            ]);
        }

        $token = $user->createToken('school-api-token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatar' => $user->avatar,
            ]
        ]);
    }

    /**
     * 2FA Verification
     */
    public function verifyTwoFactor(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'code' => 'required|string',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !$user->two_factor_expires_at || $user->two_factor_expires_at->isPast()) {
            return response()->json(['error' => 'Verification code expired or invalid.'], 422);
        }

        if (!Hash::check($request->code, $user->two_factor_code)) {
            return response()->json(['error' => 'Incorrect verification code.'], 422);
        }

        // Clear code
        $user->update([
            'two_factor_code' => null,
            'two_factor_expires_at' => null,
        ]);

        $token = $user->createToken('school-api-token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'avatar' => $user->avatar,
            ]
        ]);
    }

    /**
     * Get Current Authenticated User Info
     */
    public function me(Request $request)
    {
        $user = $request->user();
        
        // Include matching profile properties
        $profile = null;
        if ($user->role === 'student') {
            $profile = $user->student()->with('schoolClass')->first();
        } elseif ($user->role === 'teacher') {
            $profile = $user->teacher()->first();
        } elseif ($user->role === 'parent') {
            $profile = $user->parentProfile()->with('students')->first();
        }

        return response()->json([
            'user' => $user,
            'profile' => $profile
        ]);
    }

    /**
     * Update Profile API
     */
    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'name' => 'sometimes|string|max:255',
            'phone' => 'sometimes|string|max:20',
            'address' => 'sometimes|string',
            'avatar' => 'sometimes|string|url', // Or handles actual file upload
        ]);

        $user->update($request->only(['name', 'phone', 'address', 'avatar']));

        return response()->json([
            'message' => 'Profile updated successfully.',
            'user' => $user
        ]);
    }
}
