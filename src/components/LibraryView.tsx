/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LibraryItem } from '../types';
import { BookOpen, Search, Sparkles } from 'lucide-react';

interface LibraryViewProps {
  libraryItems: LibraryItem[];
}

export default function LibraryView({ libraryItems }: LibraryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);

  const categories = ['all', 'Lịch sử', 'Kỹ thuật cơ bản', 'Quyền pháp', 'Đòn chân tấn công', 'Tự vệ'];

  const filteredItems = libraryItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-500" />
            THƯ VIỆN ĐIỆN TỬ VIỆT VÕ ĐẠO
          </h2>
          <p className="text-xs text-slate-400">Giáo trình lý thuyết, hướng dẫn đòn thế chân tấn công và tự vệ nữ giới chuẩn môn phái</p>
        </div>

        {/* Categories Switches */}
        <div className="flex flex-wrap bg-slate-950 p-1 border border-slate-850 rounded-lg text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded transition-all ${
                selectedCategory === cat ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat === 'all' ? 'Tất cả' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Search and results size */}
      <div className="flex justify-between items-center gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Tìm tài liệu kỹ thuật, quyền pháp..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-500 focus:outline-none"
          />
        </div>
        <span className="text-[10px] text-slate-500 font-mono">Hiển thị {filteredItems.length} tài liệu chính thống</span>
      </div>

      {/* ITEMS LIST */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredItems.map(item => (
          <div 
            key={item.id} 
            className="bg-slate-950 border border-slate-850 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-blue-500/30 transition-all hover:-translate-y-0.5"
          >
            {/* Image banner */}
            <div className="relative h-40 bg-slate-900 overflow-hidden">
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-slate-950/80 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider font-mono">
                {item.category}
              </span>
            </div>

            {/* Info block */}
            <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
              <div className="space-y-1">
                <h3 className="font-bold text-slate-100 text-sm hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-900/60 flex justify-between items-center text-xs">
                <span className="text-[10px] text-slate-500 font-mono">Bởi Ban Nghiên Cứu Võ Học</span>
                <button
                  onClick={() => setSelectedItem(item)}
                  className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-0.5 hover:underline"
                >
                  Đọc tài liệu <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* DETAILED MODAL VIEWER */}
      {selectedItem && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl">
            {/* Header */}
            <div className="bg-slate-950 border-b border-slate-800 p-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{selectedItem.category}</span>
              </div>
              <button 
                onClick={() => setSelectedItem(null)}
                className="text-slate-400 hover:text-slate-100 bg-slate-900 hover:bg-slate-800 px-3 py-1 rounded text-xs font-semibold"
              >
                Đóng
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-4">
              <h2 className="text-xl font-extrabold text-slate-100 border-b border-slate-800 pb-2">
                {selectedItem.title}
              </h2>
              
              <div className="prose prose-invert prose-xs text-slate-300 max-w-none text-xs space-y-3 leading-relaxed whitespace-pre-line">
                {selectedItem.contentMarkdown}
              </div>
            </div>

            {/* Footer */}
            <div className="bg-slate-950 border-t border-slate-800 p-4 text-center shrink-0">
              <span className="text-[10px] text-slate-500 font-mono">© 2026 Liên Đoàn Vovinam FPTU Hà Nội. Nghiêm cấm sao chép trái phép.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ChevronRight icon component missing in imports, let's look:
const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
  </svg>
);
