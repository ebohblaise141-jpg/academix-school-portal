/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { BookOpen, Lightbulb, Users, Calendar, Award } from 'lucide-react';

const DEPARTMENTS = [
  {
    name: 'STEM & Applied Sciences',
    description: 'Focuses on critical analytical frameworks, algorithm design, physical experimentation, and organic chemistry logic.',
    courses: ['Quantum Mechanics Basics', 'Organic Chemistry Lab', 'Introduction to Python & AI', 'Astronomy & Astrophysics'],
    color: 'emerald'
  },
  {
    name: 'Advanced Mathematics',
    description: 'Analytical proofs, advanced calculus, linear algebra, and data modeling designed to challenge senior Olympiad delegates.',
    courses: ['AP Calculus BC', 'Linear Algebra Proofs', 'Probability & Statistics', 'Discrete Mathematics'],
    color: 'blue'
  },
  {
    name: 'Arts, Design & Humanities',
    description: 'Explores cultural histories, structural literature, composition, classical theater performance, and fine arts.',
    courses: ['English Literature Analysis', 'Western Art History', 'Contemporary Theatre', 'Advanced Oil Painting'],
    color: 'amber'
  }
];

export default function Academics() {
  return (
    <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">Academic Rigor</span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mt-4">World-Class Curriculums</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-4 text-base">
            Our instructional design provides systematic pathways in math, physical sciences, literature, and digital engineering.
          </p>
        </div>

        {/* Academic Calendar teaser */}
        <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-8 mb-20 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 max-w-lg">
            <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 mb-2">
              <Calendar className="w-5 h-5" />
              <span className="font-semibold text-sm uppercase font-mono tracking-wider">Current Term Timeline</span>
            </div>
            <h3 className="text-xl font-bold">First Term Academic Session (2026/2027)</h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Classes commence on September 1st, 2026. Review our quarterly examinations, midterm syllabus validations, and student project showcases.
            </p>
          </div>
          <div className="flex space-x-4 shrink-0">
            <Link 
              to="/admissions" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl text-sm font-medium transition-colors"
            >
              Admissions Steps
            </Link>
            <a 
              href="#curriculum"
              className="border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 px-5 py-3 rounded-xl text-sm font-medium transition-colors"
            >
              Explore Departments
            </a>
          </div>
        </div>

        {/* Departments Grid */}
        <div id="curriculum" className="space-y-16">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Our Pedagogical Departments</h2>
            <p className="text-zinc-400 text-sm mt-2">Specialized tracks designed for comprehensive intellectual mastery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DEPARTMENTS.map((dept) => (
              <div 
                key={dept.name}
                className="bg-white dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 p-8 rounded-2xl shadow-sm flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-bold text-xl text-zinc-900 dark:text-white mb-3 flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                    <span>{dept.name}</span>
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed mb-6">
                    {dept.description}
                  </p>
                </div>

                <div className="border-t border-zinc-100 dark:border-zinc-800 pt-6">
                  <span className="text-zinc-400 text-[10px] uppercase font-mono tracking-widest font-semibold block mb-3">Core Course List</span>
                  <ul className="space-y-2">
                    {dept.courses.map((course) => (
                      <li key={course} className="text-sm flex items-center space-x-2 text-zinc-600 dark:text-zinc-300">
                        <BookOpen className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="font-medium">{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Grading Philosophy */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 p-10 rounded-2xl">
          <div>
            <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">Quality Assurance</span>
            <h3 className="text-2xl font-bold mt-2">Instructional Standards & Grading Policy</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mt-4 mb-6">
              Evaluation at Academix is designed to support growth, and measure deep conceptual comprehension rather than standard rote memorization. Grading matrices combine continuous assessments, digital lab results, creative presentation models, and terminal examinations.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-sm">
                <Award className="text-emerald-500 w-5 h-5 shrink-0" />
                <span className="font-medium text-zinc-700 dark:text-zinc-300">Double Blind Examination Assessments</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Lightbulb className="text-emerald-500 w-5 h-5 shrink-0" />
                <span className="font-medium text-zinc-700 dark:text-zinc-300">Continuous STEM Laboratory Project Reviews</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Users className="text-emerald-500 w-5 h-5 shrink-0" />
                <span className="font-medium text-zinc-700 dark:text-zinc-300">Interactive Parent-Teacher Evaluation Syncs</span>
              </div>
            </div>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600" 
              alt="Advanced Science Discussion" 
              className="rounded-xl shadow-sm border border-zinc-100 dark:border-zinc-800 w-full h-[280px] object-cover"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
