/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

interface BarData {
  name: string;
  count: number;
}

interface LineData {
  date: string;
  attendanceRate: number;
}

export function CustomBarChart({ data }: { data: BarData[] }) {
  const maxVal = Math.max(...data.map(d => d.count)) || 100;
  
  return (
    <div className="w-full bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl p-5 shadow-sm">
      <h4 className="text-zinc-500 text-xs font-mono mb-6 uppercase tracking-wider">Student Enrolled Class Distribution</h4>
      <div className="flex justify-between items-end h-48 px-2">
        {data.map((item, index) => {
          const percent = (item.count / maxVal) * 100;
          return (
            <div key={item.name} className="flex flex-col items-center flex-1 mx-2">
              <div className="relative w-full flex justify-center items-end group h-36">
                {/* Score hover tooltip */}
                <div className="absolute bottom-full mb-2 bg-zinc-950 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none font-mono">
                  {item.count} std
                </div>
                {/* Bar */}
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${percent}%` }}
                  transition={{ delay: index * 0.1, duration: 0.8, ease: 'easeOut' }}
                  className="w-8 sm:w-12 bg-emerald-600 dark:bg-emerald-500 rounded-t-md hover:bg-emerald-700 dark:hover:bg-emerald-400 transition-colors cursor-pointer"
                />
              </div>
              <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mt-3 truncate w-full text-center">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CustomLineChart({ data }: { data: LineData[] }) {
  const maxRate = 100;
  const minRate = 80; // focus on the 80%-100% resolution for beautiful variation
  const height = 150;
  const width = 450;

  // Generate coordinates for SVG path
  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * (width - 40) + 20;
    // Map rate from 80-100 to height 10-140 (inverted for SVG coords)
    const rate = Math.max(minRate, Math.min(maxRate, item.attendanceRate));
    const y = height - (((rate - minRate) / (maxRate - minRate)) * (height - 30) + 15);
    return { x, y, item };
  });

  const pathD = points.length > 0 
    ? `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ') 
    : '';

  const areaD = points.length > 0
    ? `${pathD} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`
    : '';

  return (
    <div className="w-full bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl p-5 shadow-sm">
      <h4 className="text-zinc-500 text-xs font-mono mb-4 uppercase tracking-wider">Weekly Attendance Trend (%)</h4>
      
      <div className="relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
          {/* Grid lines */}
          <line x1="10" y1={height / 2} x2={width - 10} y2={height / 2} stroke="#3f3f46" strokeWidth="0.5" strokeDasharray="4 4" className="stroke-zinc-200 dark:stroke-zinc-800" />
          <line x1="10" y1="15" x2={width - 10} y2="15" stroke="#3f3f46" strokeWidth="0.5" strokeDasharray="4 4" className="stroke-zinc-200 dark:stroke-zinc-800" />
          
          {/* Fill under the curve */}
          {areaD && (
            <path
              d={areaD}
              fill="url(#grad)"
              opacity="0.15"
            />
          )}

          {/* Gradients */}
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Core line */}
          <motion.path
            d={pathD}
            fill="none"
            stroke="#10b981"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          />

          {/* Circles at nodes */}
          {points.map((p, i) => (
            <g key={i} className="group cursor-pointer">
              <circle
                cx={p.x}
                cy={p.y}
                r="4"
                fill="#10b981"
                className="hover:r-6 transition-all duration-150"
              />
              <circle
                cx={p.x}
                cy={p.y}
                r="8"
                fill="none"
                stroke="#10b981"
                strokeWidth="1.5"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <text
                x={p.x}
                y={p.y - 10}
                textAnchor="middle"
                fontSize="10"
                className="fill-zinc-800 dark:fill-zinc-300 font-mono opacity-0 group-hover:opacity-100 transition-opacity font-bold"
              >
                {p.item.attendanceRate}%
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="flex justify-between px-4 mt-3">
        {data.map(item => (
          <span key={item.date} className="text-xs font-medium font-mono text-zinc-500">
            {item.date}
          </span>
        ))}
      </div>
    </div>
  );
}

export function CustomRadialGauge({ collected, pending }: { collected: number, pending: number }) {
  const total = collected + pending;
  const collectedPercent = total > 0 ? (collected / total) * 100 : 0;
  
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (collectedPercent / 100) * circumference;

  return (
    <div className="w-full bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl p-5 shadow-sm flex flex-col items-center">
      <h4 className="text-zinc-500 text-xs font-mono mb-4 uppercase tracking-wider self-start">Fees Collection Rate</h4>
      
      <div className="relative flex items-center justify-center w-40 h-40">
        <svg className="w-full h-full transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="10"
            className="text-zinc-100 dark:text-zinc-800"
          />
          {/* Foreground meter */}
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            fill="transparent"
            stroke="#10b981"
            strokeWidth="10"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute text-center">
          <span className="text-2xl font-bold font-sans text-zinc-800 dark:text-white">
            {collectedPercent.toFixed(1)}%
          </span>
          <p className="text-[10px] uppercase font-mono text-zinc-400 mt-1">Collected</p>
        </div>
      </div>

      <div className="flex w-full justify-between mt-4 text-xs font-medium border-t border-zinc-100 dark:border-zinc-800 pt-4 px-2">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-emerald-500 rounded-full" />
          <span className="text-zinc-500">Paid: <b className="text-zinc-800 dark:text-zinc-200 font-mono">${collected.toLocaleString()}</b></span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-zinc-200 dark:bg-zinc-700 rounded-full" />
          <span className="text-zinc-500">Unpaid: <b className="text-zinc-800 dark:text-zinc-200 font-mono">${pending.toLocaleString()}</b></span>
        </div>
      </div>
    </div>
  );
}
