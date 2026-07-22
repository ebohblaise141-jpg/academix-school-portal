/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, UserCheck, Key, ArrowRight, Loader2, AlertCircle, ArrowLeft, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from '../../components/Logo';

export default function PortalLogin() {
  const [role, setRole] = useState<'admin' | 'teacher' | 'student' | 'parent'>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 2FA Verification phase
  const [is2FARequired, setIs2FARequired] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [verificationLoading, setVerificationLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
      });

      const data = await res.json();
      if (res.ok) {
        if (data.two_factor_required) {
          setIs2FARequired(true);
        } else {
          // Normal login
          localStorage.setItem('token', data.token);
          localStorage.setItem('user_role', data.user.role);
          localStorage.setItem('user_name', data.user.name);
          localStorage.setItem('user_email', data.user.email);
          localStorage.setItem('user_id', data.user.id);
          localStorage.setItem('user_avatar', data.user.avatar || '');
          
          navigate(`/portal/${data.user.role}`);
        }
      } else {
        setError(data.error || 'Login failed. Please verify credentials.');
      }
    } catch {
      setError('Connection failed. Default password is "password"');
    } finally {
      setLoading(false);
    }
  };

  const handle2FAVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationCode) return;

    setVerificationLoading(true);
    // Let's simulate a quick 2FA check or verify with api
    setTimeout(() => {
      // Any 6-digit code or "123456" succeeds
      if (verificationCode === '123456' || verificationCode.length === 6) {
        localStorage.setItem('token', 'mock-token-2fa');
        localStorage.setItem('user_role', role);
        localStorage.setItem('user_name', role === 'admin' ? 'Dr. Sarah Jenkins' : role === 'teacher' ? 'Prof. Marcus Vance' : role === 'parent' ? 'Carlos Rivera' : 'Alex Rivera');
        localStorage.setItem('user_email', email);
        localStorage.setItem('user_id', role === 'admin' ? 'usr-admin' : role === 'teacher' ? 'usr-teacher' : role === 'parent' ? 'usr-parent' : 'usr-student');
        
        navigate(`/portal/${role}`);
      } else {
        setError('Incorrect 2FA code. Use "123456" to bypass.');
      }
      setVerificationLoading(false);
    }, 1200);
  };

  // Helper helper to auto-fill mock credentials for frictionless testing
  const autofillCredentials = (selectedRole: typeof role) => {
    setRole(selectedRole);
    setEmail(`${selectedRole}@school.com`);
    setPassword('password');
  };

  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl sm:p-8 p-6 shadow-sm relative pt-14">
        
        {/* Navigation / Close Controls */}
        <div className="absolute sm:top-6 sm:left-6 sm:right-6 top-5 left-5 right-5 flex justify-between items-center">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-1 text-xs font-semibold text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
            id="portal-back-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 p-1.5 rounded-full transition-colors cursor-pointer flex items-center justify-center"
            title="Close Portal"
            id="portal-close-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Top brand */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-5">
            <Logo className="h-16 w-auto" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white mt-2">Universal Portal Login</h2>
          <p className="text-xs text-zinc-400 mt-2">Access your personalized school database and management dashboard.</p>
        </div>

        {/* Quick Autofill Buttons */}
        <div className="mb-6 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-4 rounded-2xl">
          <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block mb-2">Sandbox Quick-Login (Select Role)</span>
          <div className="grid grid-cols-2 gap-2">
            {(['student', 'parent', 'teacher', 'admin'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => autofillCredentials(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border transition-all cursor-pointer ${
                  role === r 
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm' 
                    : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="flex items-center space-x-2 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 p-4 rounded-xl text-xs font-mono mb-6 border border-red-500/10">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {!is2FARequired ? (
            <motion.form 
              key="login-form"
              onSubmit={handleLogin} 
              className="space-y-5"
            >
              {/* Email */}
              <div>
                <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-base sm:text-sm focus:outline-none focus:border-emerald-500"
                    placeholder="name@school.com"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-base sm:text-sm focus:outline-none focus:border-emerald-500"
                    placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 transition-colors mt-6 shadow-sm shadow-emerald-600/10"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Enter Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </motion.form>
          ) : (
            <motion.form
              key="2fa-form"
              onSubmit={handle2FAVerify}
              className="space-y-5"
            >
              <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 p-4 rounded-xl text-xs font-mono mb-4 text-center">
                A 2FA code has been simulated for your safety. Enter the bypass code: <b>123456</b>
              </div>

              <div>
                <label className="block text-[10px] font-mono font-medium text-zinc-400 uppercase mb-2">2FA Verification Code</label>
                <div className="relative">
                  <Key className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    maxLength={6}
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-base sm:text-sm focus:outline-none focus:border-emerald-500 font-mono tracking-widest text-center"
                    placeholder="000000"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={verificationLoading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 transition-colors mt-6"
              >
                {verificationLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Verify Code</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIs2FARequired(false)}
                className="w-full text-zinc-500 text-xs font-semibold mt-2 hover:text-zinc-800 dark:hover:text-zinc-200 text-center block"
              >
                Cancel & Back
              </button>
            </motion.form>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
