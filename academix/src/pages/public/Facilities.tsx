/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Cpu, Library, Eye, Dumbbell, Music } from 'lucide-react';

const FACILITIES = [
  {
    title: 'Research Library & Media Center',
    desc: 'Houses over 50,000 reference volumes, state-of-the-art cataloging computers, and dynamic group study pods.',
    img: 'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=600',
    icon: Library
  },
  {
    title: 'Advanced Science & Chem Lab',
    desc: 'Fully loaded with analytical scales, double-fume extraction systems, digital telescopes, and diagnostic setups.',
    img: '/src/assets/images/science_chem_lab_1783174105200.jpg',
    icon: Eye
  },
  {
    title: 'Inter-Varsity Athletic Field & Gym',
    desc: 'Includes synthetic professional sprinting paths, Olympic swimming pools, and standard weights training blocks.',
    img: '/src/assets/images/varsity_athletics_1783173227509.jpg',
    icon: Dumbbell
  },
  {
    title: 'Robotics Design Hub',
    desc: 'Equipped with multiple desktop 3D-printers, digital oscilloscopes, CNC mills, and soldering benches.',
    img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600',
    icon: Cpu
  },
  {
    title: 'Creative Arts & Music Hall',
    desc: 'Acoustically optimized chambers containing upright acoustic pianos, professional string layouts, and oil painting canvases.',
    img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600',
    icon: Music
  }
];

export default function Facilities() {
  return (
    <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">Campus Resources</span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mt-4">Our Campus Infrastructure</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-4 text-base">
            Take a look at the outstanding facilities built to provide actual physical, scientific, and athletic growth for our delegates.
          </p>
        </div>

        {/* Facilities list */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {FACILITIES.map((fac, idx) => {
            const Icon = fac.icon;
            return (
              <div 
                key={idx}
                className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm flex flex-col sm:flex-row group transition-all hover:border-emerald-500/10"
              >
                <div className="sm:w-1/2 h-56 sm:h-auto bg-zinc-800 overflow-hidden shrink-0">
                  <img 
                    src={fac.img} 
                    alt={fac.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                </div>
                <div className="p-8 sm:w-1/2 flex flex-col justify-between">
                  <div>
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-2 rounded-xl w-fit mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-zinc-900 dark:text-white mb-2 leading-snug">{fac.title}</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">{fac.desc}</p>
                  </div>
                  <div className="flex items-center space-x-1 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 mt-4 font-bold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>State-Certified Facility</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
