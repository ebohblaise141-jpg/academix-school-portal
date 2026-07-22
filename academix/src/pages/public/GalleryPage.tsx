/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Camera, X, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GalleryItem } from '../../types.js';

export default function GalleryPage() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [zoomImage, setZoomImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    async function fetchGallery() {
      try {
        const res = await fetch('/api/gallery');
        const data = await res.json();
        setGallery(data);
      } catch {
        // Fallback
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, []);

  const filteredItems = gallery.filter(item => {
    return activeCategory === 'all' || item.category === activeCategory;
  });

  return (
    <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">Campus Vibe</span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mt-4">Our Digital Media Gallery</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-4 text-base">
            Take a visual tour around our campus buildings, advanced scientific research chambers, tournament highlights, and arts studios.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {['all', 'campus', 'sports', 'events', 'academics'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
                activeCategory === cat 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/15' 
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
              }`}
            >
              {cat === 'all' ? 'Entire Portfolio' : cat}
            </button>
          ))}
        </div>

        {/* Bento Grid */}
        {loading ? (
          <div className="text-center py-20 text-zinc-400">
            <span>Loading image library...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="relative group h-72 bg-zinc-800 rounded-2xl overflow-hidden shadow-sm cursor-pointer border border-zinc-100 dark:border-zinc-800"
                  onClick={() => setZoomImage(item)}
                >
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Hover visual details */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                    <Maximize2 className="w-5 h-5 text-white absolute top-4 right-4" />
                    <span className="text-emerald-400 font-mono text-[9px] uppercase tracking-wider block mb-1">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-sm text-white tracking-tight leading-snug">{item.title}</h4>
                    <p className="text-zinc-300 text-[11px] leading-relaxed mt-2 opacity-90 truncate">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Zoom Lightbox Modal */}
        <AnimatePresence>
          {zoomImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setZoomImage(null)}
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="relative max-w-4xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setZoomImage(null)}
                  className="absolute -top-12 right-0 text-white hover:text-zinc-300 flex items-center space-x-1.5 text-xs font-semibold font-mono cursor-pointer bg-zinc-900/50 px-3 py-1.5 rounded-full"
                >
                  <X className="w-4 h-4" />
                  <span>Close Lightbox</span>
                </button>

                <div className="bg-zinc-950 border border-zinc-900 rounded-3xl overflow-hidden">
                  <img 
                    src={zoomImage.imageUrl} 
                    alt={zoomImage.title} 
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[70vh] object-contain mx-auto"
                  />
                  <div className="p-6 bg-zinc-900 text-left border-t border-zinc-800">
                    <span className="text-emerald-400 text-[10px] font-mono uppercase tracking-widest block mb-1">
                      Category: {zoomImage.category}
                    </span>
                    <h3 className="text-lg font-bold text-white font-sans">{zoomImage.title}</h3>
                    <p className="text-zinc-400 text-xs leading-relaxed mt-2">{zoomImage.description}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
