/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Briefcase, Send, CheckCircle, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const VACANCIES = [
  {
    title: 'Assistant Professor of Computer Science',
    dept: 'STEM / Physical Sciences',
    type: 'Full-Time',
    desc: 'Seeking candidates with an M.Sc/Ph.D. in Computer Engineering or Mathematics to design interactive robotics and database courses.'
  },
  {
    title: 'Senior English Literature Instructor',
    dept: 'Arts & Humanities',
    type: 'Full-Time',
    desc: 'Responsible for leading advanced placement AP English Literature seminars and heading the student creative composition club.'
  }
];

export default function Careers() {
  const [applied, setApplied] = useState<string | null>(null);

  const handleApply = (title: string) => {
    setApplied(title);
    setTimeout(() => setApplied(null), 5000);
  };

  return (
    <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">Join Our Faculty</span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mt-4">Careers at Academix</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-4 text-base">
            Join a collaborative academic ecosystem focused on pedagogic research, advanced course design, and holistic character development.
          </p>
        </div>

        {/* Vacancy list */}
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center space-x-2 text-zinc-500 font-mono text-xs uppercase mb-4 tracking-wider">
            <Briefcase className="w-4 h-4" />
            <span>Open Vacancies ({VACANCIES.length})</span>
          </div>

          <div className="space-y-6">
            {VACANCIES.map((v) => (
              <div 
                key={v.title}
                className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 p-8 rounded-3xl flex flex-col md:flex-row justify-between md:items-center gap-6"
              >
                <div className="space-y-2 max-w-xl">
                  <span className="text-[10px] font-mono uppercase bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full font-bold">
                    {v.dept}
                  </span>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white pt-1">{v.title}</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed pt-2">
                    {v.desc}
                  </p>
                </div>
                <div className="shrink-0 flex items-center">
                  <button
                    onClick={() => handleApply(v.title)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <AnimatePresence>
            {applied && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 p-4 rounded-xl text-xs font-mono font-medium justify-center mt-6 border border-emerald-500/10"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Simulation: Application for "{applied}" submitted successfully! Resume processing...</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
