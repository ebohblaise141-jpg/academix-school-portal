/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const FAQS = [
  {
    q: 'What are the school fees for the 2026/2027 academic session?',
    a: 'Tuition fees vary slightly by grade levels (Grade 9 to 12). On average, central tuition is $1,500 - $1,800 per term. This includes standard laboratories, textbook catalog access, and sports uniforms. Fully detailed invoices are released directly on student/parent portals after enrollment.'
  },
  {
    q: 'How do I apply for admissions at Academix?',
    a: 'We support online admissions! Click on the Online Application Form tab under Admissions, submit student demographic files, parent contact coordinates, and support documents (such as passport photo, previous transcripts). You can track status directly using your reference code.'
  },
  {
    q: 'Do you offer Advanced Placement (AP) courses?',
    a: 'Yes! Academix is an approved AP test center. We offer 15+ specialized subjects including AP Calculus BC, AP Physics C, AP Chemistry, AP Computer Science A, and AP English Literature.'
  },
  {
    q: 'What payment integrations are supported in the portal?',
    a: 'Students and parents can securely process school fees directly inside their web dashboards. We support real Stripe gateway integrations, as well as popular multi-currency payment platforms such as Paystack and Flutterwave.'
  }
];

export default function FAQPage() {
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<number | null>(null);

  const filteredFaqs = FAQS.filter(f => {
    return f.q.toLowerCase().includes(search.toLowerCase()) || 
           f.a.toLowerCase().includes(search.toLowerCase());
  });

  const toggleExpand = (idx: number) => {
    setExpanded(prev => (prev === idx ? null : idx));
  };

  return (
    <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen pt-28 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">General Help Desk</span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mt-4">Frequently Asked Questions</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-4 text-base">
            Quickly resolve inquiries regarding billing schedules, curricular choices, AP standards, and parent message tools.
          </p>

          <div className="relative w-full max-w-md mx-auto mt-8">
            <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search frequently asked questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl pl-11 pr-4 py-3.5 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* FAQs list */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, idx) => {
            const isExpanded = expanded === idx;
            return (
              <div 
                key={idx}
                className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleExpand(idx)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center cursor-pointer hover:bg-zinc-100/40 dark:hover:bg-zinc-900/40"
                >
                  <div className="flex items-center space-x-3 pr-4">
                    <HelpCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span className="font-semibold text-sm text-zinc-800 dark:text-zinc-200 leading-snug">{faq.q}</span>
                  </div>
                  <div>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6"
                    >
                      <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed pl-8 border-l border-emerald-500/30">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
