/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Calendar, User, ArrowRight, X, Clock, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NewsItem } from '../../types.js';

export default function NewsEvents() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchNews() {
      try {
        const res = await fetch('/api/news');
        const data = await res.json();
        setNews(data);
      } catch {
        // Fallback or errors
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  const filteredNews = news.filter(item => {
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">Campus News</span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mt-4">Bulletins & Calendar Events</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-4 text-base">
            Stay up to date with curricular achievements, tournament scores, and administrative changes at Academix.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-zinc-100 dark:border-zinc-900">
          <div className="flex flex-wrap gap-2">
            {['all', 'academic', 'sports', 'event'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                  categoryFilter === cat 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                }`}
              >
                {cat === 'all' ? 'All Bulletins' : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search newsletters..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* News Grid */}
        {loading ? (
          <div className="text-center py-20 text-zinc-400">
            <span>Loading campus logs...</span>
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="text-center py-20 text-zinc-400">
            <span>No bulletins match your search criteria.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((item) => (
              <div 
                key={item.id}
                className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between group transition-transform hover:-translate-y-1"
              >
                <div>
                  <div className="relative h-48 bg-zinc-800 overflow-hidden">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                    <span className="absolute top-4 left-4 bg-emerald-600 text-white text-[10px] font-bold font-mono px-3 py-1 rounded-full uppercase">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-[10px] font-mono text-zinc-400 mb-3">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <User className="w-3.5 h-3.5" />
                        <span>{item.author}</span>
                      </span>
                    </div>

                    <h3 className="font-bold text-lg text-zinc-900 dark:text-white leading-snug group-hover:text-emerald-500 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-3 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => setSelectedNews(item)}
                    className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 font-semibold text-xs transition-colors cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Dynamic Detail Modal */}
        <AnimatePresence>
          {selectedNews && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl overflow-hidden max-w-2xl w-full max-h-[85vh] overflow-y-auto"
              >
                <div className="relative h-64 bg-zinc-800">
                  <img 
                    src={selectedNews.imageUrl} 
                    alt={selectedNews.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <button
                    onClick={() => setSelectedNews(null)}
                    className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="bg-emerald-600 text-white text-[9px] font-bold font-mono px-3 py-1 rounded-full uppercase tracking-wider block w-fit mb-2">
                      {selectedNews.category}
                    </span>
                    <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-tight">
                      {selectedNews.title}
                    </h2>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center space-x-4 text-xs font-mono text-zinc-400 mb-6 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                    <span className="flex items-center space-x-1.5">
                      <Clock className="w-4 h-4 text-emerald-500" />
                      <span>{new Date(selectedNews.publishedAt).toLocaleDateString()}</span>
                    </span>
                    <span>&middot;</span>
                    <span>By {selectedNews.author}</span>
                  </div>

                  <div className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed space-y-4 whitespace-pre-wrap">
                    {selectedNews.content}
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
