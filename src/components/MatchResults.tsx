/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Match } from '../types';
import { Award, Medal, Search, Trophy, Filter } from 'lucide-react';

interface MatchResultsProps {
  matches: Match[];
}

export default function MatchResults({ matches }: MatchResultsProps) {
  const [filterWeight, setFilterWeight] = useState<string>('all');
  const [filterGender, setFilterGender] = useState<string>('all');

  // Filter completed matches
  const completedMatches = matches.filter(m => {
    if (m.status !== 'Đã kết thúc') return false;
    const matchesWeight = filterWeight === 'all' || m.weightClass === filterWeight;
    const matchesGender = filterGender === 'all' || m.gender === filterGender;
    return matchesWeight && matchesGender;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            KẾT QUẢ THI ĐẤU & BẢNG XẾP HẠNG
          </h2>
          <p className="text-xs text-slate-400">Bảng vàng thành tích các võ sĩ đạt huy chương và kết quả trận đấu chung cuộc</p>
        </div>

        {/* Filter bar */}
        <div className="flex gap-2">
          <select
            value={filterGender}
            onChange={(e) => setFilterGender(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-3 text-xs text-slate-200 focus:outline-none"
          >
            <option value="all">Tất cả Giới tính</option>
            <option value="Nam">Nam</option>
            <option value="Nữ">Nữ</option>
          </select>

          <select
            value={filterWeight}
            onChange={(e) => setFilterWeight(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-3 text-xs text-slate-200 focus:outline-none"
          >
            <option value="all">Tất cả Hạng Cân</option>
            <option value="<50kg">Dưới 50kg</option>
            <option value="50-55kg">50-55kg</option>
            <option value="55-60kg">55-60kg</option>
            <option value="60-65kg">60-65kg</option>
            <option value=">65kg">Trên 65kg</option>
          </select>
        </div>
      </div>

      {/* TOP BRACKET CHAMPIONS ANNOUNCEMENTS (GOLDMEDALISTS) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Champ 1 */}
        <div className="bg-gradient-to-br from-slate-950 to-slate-900 border border-yellow-500/20 p-4 rounded-xl flex items-center gap-3.5 shadow-md relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-5">
            <Medal className="w-24 h-24 text-yellow-400" />
          </div>
          <div className="w-10 h-10 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-500 shrink-0">
            <Medal className="w-6 h-6 animate-spin" style={{ animationDuration: '8s' }} />
          </div>
          <div className="space-y-0.5">
            <div className="text-[10px] text-yellow-400 font-bold uppercase tracking-wider">HCV • Nam {'>'}65kg</div>
            <h4 className="text-sm font-bold text-slate-100">Bạch Long Vỹ</h4>
            <p className="text-[10px] text-slate-400">Đơn vị: FPTU PC2112.H1</p>
          </div>
        </div>

        {/* Champ 2 */}
        <div className="bg-gradient-to-br from-slate-950 to-slate-900 border border-yellow-500/20 p-4 rounded-xl flex items-center gap-3.5 shadow-md relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-5">
            <Medal className="w-24 h-24 text-yellow-400" />
          </div>
          <div className="w-10 h-10 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-500 shrink-0">
            <Medal className="w-6 h-6" />
          </div>
          <div className="space-y-0.5">
            <div className="text-[10px] text-yellow-400 font-bold uppercase tracking-wider">HCV • Quyền Quyền Hội diễn</div>
            <h4 className="text-sm font-bold text-slate-100">Dương Hà Đông</h4>
            <p className="text-[10px] text-slate-400">Đơn vị: FPTU PC2110.H1</p>
          </div>
        </div>

        {/* Champ 3 */}
        <div className="bg-gradient-to-br from-slate-950 to-slate-900 border border-yellow-500/20 p-4 rounded-xl flex items-center gap-3.5 shadow-md relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-5">
            <Medal className="w-24 h-24 text-yellow-400" />
          </div>
          <div className="w-10 h-10 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-500 shrink-0">
            <Medal className="w-6 h-6" />
          </div>
          <div className="space-y-0.5">
            <div className="text-[10px] text-yellow-400 font-bold uppercase tracking-wider">HCV • Nam 55-60kg (Dự kiến)</div>
            <h4 className="text-sm font-bold text-slate-100">Chờ Chung Kết</h4>
            <p className="text-[10px] text-slate-400">Đấu chung kết vào sáng mai</p>
          </div>
        </div>
      </div>

      {/* COMPLETED MATCH LIST */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="px-4 py-3 bg-slate-900/50 border-b border-slate-800 flex justify-between items-center text-xs">
          <span className="font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
            <Award className="w-4.5 h-4.5 text-yellow-500" />
            Biên bản kết quả các trận đấu kết thúc ({completedMatches.length})
          </span>
          <span className="text-[10px] text-slate-500">Mã hóa kết quả lưu trữ điện tử</span>
        </div>

        <div className="divide-y divide-slate-900">
          {completedMatches.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs italic">
              Chưa có trận đấu nào trong bộ lọc hoàn thành! Hãy chuyển sang tab "Bốc thăm" để giả lập kết quả.
            </div>
          ) : (
            completedMatches.map((m) => {
              const p1Won = m.winnerId === m.athlete1?.id;
              const p2Won = m.winnerId === m.athlete2?.id;

              return (
                <div key={m.id} className="p-4 hover:bg-slate-900/20 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs">
                  
                  {/* Left block - Info */}
                  <div className="space-y-1">
                    <span className="bg-slate-900 text-cyan-400 border border-slate-800 px-2 py-0.5 rounded font-bold uppercase text-[9px]">
                      {m.gender} {m.weightClass} • {m.round}
                    </span>
                    <div className="text-[10px] text-slate-500">
                      Sân đấu: <b>{m.ring}</b> • Giờ đấu: {m.scheduledTime}
                    </div>
                  </div>

                  {/* Middle block - Match Score display */}
                  <div className="flex items-center gap-4 bg-slate-900/40 p-2.5 rounded-lg border border-slate-900/80 min-w-[320px] justify-between">
                    
                    {/* Player 1 */}
                    <div className={`flex-1 text-left ${p1Won ? 'text-yellow-400 font-bold' : 'text-slate-400'}`}>
                      <div className="truncate font-sans font-semibold">{m.athlete1?.name}</div>
                      <span className="text-[9px] text-slate-500">{m.athlete1?.club.split(' ').pop()}</span>
                    </div>

                    {/* SCORE */}
                    <div className="flex items-center gap-2 bg-slate-950 px-3 py-1 rounded font-mono text-sm font-bold border border-slate-800">
                      <span className={p1Won ? 'text-yellow-400' : 'text-slate-500'}>{m.score1}</span>
                      <span className="text-slate-600">:</span>
                      <span className={p2Won ? 'text-yellow-400' : 'text-slate-500'}>{m.score2}</span>
                    </div>

                    {/* Player 2 */}
                    <div className={`flex-1 text-right ${p2Won ? 'text-yellow-400 font-bold' : 'text-slate-400'}`}>
                      <div className="truncate font-sans font-semibold">{m.athlete2?.name}</div>
                      <span className="text-[9px] text-slate-500">{m.athlete2?.club.split(' ').pop()}</span>
                    </div>

                  </div>

                  {/* Right block - Winner Badge */}
                  <div className="flex items-center gap-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 font-bold px-3 py-1 rounded-full text-[10px]">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>Thắng cuộc: {p1Won ? m.athlete1?.name : m.athlete2?.name}</span>
                  </div>

                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
