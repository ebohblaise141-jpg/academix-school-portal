/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Compass, Heart, GraduationCap } from 'lucide-react';

const FACULTY = [
  {
    name: 'Dr. Sarah Jenkins',
    role: 'Principal / Dean of Administration',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    bio: 'Ph.D. in Educational Leadership from Oxford, with 15+ years managing international academies.'
  },
  {
    name: 'Prof. Marcus Vance',
    role: 'Head of Mathematics Faculty',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    bio: 'Renowned researcher and Ph.D. in Applied Physics, designing competitive AP mathematics course modules.'
  },
  {
    name: 'Dr. Arthur Pendelton',
    role: 'Director of Athletics & Sports Science',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    bio: 'Olympic athletics trainer specializing in sports nutrition, kinesiotherapy, and youth fitness programs.'
  }
];

export default function About() {
  return (
    <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">About Our School</span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mt-4">Nurturing Minds, Creating Leaders</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-4 text-base">
            Learn about the vision, history, and distinguished leadership steering the educational standards of Academix.
          </p>
        </div>

        {/* Vision & Mission Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Our Core Philosophy</h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
              Founded in 2012, Academix has served as a crucible for active discovery, creative problem solving, and rigorous academic study. We believe that learning is an exploratory loop rather than passive absorption of facts.
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
              Our campus design, structured timetable, peer tutoring circles, and global STEM labs are carefully calibrated to help students explore and actualize their full intellectual potentials.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-2 rounded-lg mt-1">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">State Accredited</h4>
                  <p className="text-xs text-zinc-400 mt-1">Fully certified curriculum</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-2 rounded-lg mt-1">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Global Focus</h4>
                  <p className="text-xs text-zinc-400 mt-1">Inclusive multicultural values</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600" 
              alt="Academix Campus life" 
              className="rounded-2xl shadow-md border border-zinc-100 dark:border-zinc-800 w-full h-[350px] object-cover"
            />
            {/* Ambient visual badge */}
            <div className="absolute -bottom-6 -right-6 bg-emerald-600 text-white p-6 rounded-2xl hidden sm:block max-w-[200px] shadow-lg">
              <GraduationCap className="w-8 h-8 mb-2" />
              <span className="block font-bold text-lg font-sans">14+ Years</span>
              <span className="text-xs text-emerald-100">of outstanding pedagogical excellence.</span>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <div className="border border-zinc-100 dark:border-zinc-800 p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-3">Our Mission</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
              To systematically design, construct, and provide state-of-the-art academic training environments that challenge students intellectually and foster global leadership ethics.
            </p>
          </div>
          <div className="border border-zinc-100 dark:border-zinc-800 p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-3">Our Vision</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
              To remain a globally recognized benchmark for secondary education, pioneering modern STEM integration, computational thought, and holistic artistic growth.
            </p>
          </div>
          <div className="border border-zinc-100 dark:border-zinc-800 p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-3">Our Values</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
              We stand firmly on Rigor, Transparency, Inclusive Collaboration, Creative Inquiry, and uncompromised Ethical Character across all levels of behavior.
            </p>
          </div>
        </div>

        {/* Faculty / Leadership List */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">Leadership Board</span>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mt-1">Our Distinguished Faculty</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FACULTY.map((member) => (
              <div 
                key={member.name}
                className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-2xl text-center flex flex-col items-center"
              >
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-emerald-500 shadow-sm"
                />
                <h4 className="font-bold text-base text-zinc-900 dark:text-white">{member.name}</h4>
                <span className="text-emerald-600 dark:text-emerald-400 text-xs font-medium font-mono block mt-1">{member.role}</span>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed mt-4">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
