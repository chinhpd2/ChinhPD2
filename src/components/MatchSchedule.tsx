/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Match } from '../types';
import { Calendar, Clock, MapPin, Search, Tag, Filter } from 'lucide-react';

interface MatchScheduleProps {
  matches: Match[];
}

export default function MatchSchedule({ matches }: MatchScheduleProps) {
  const [filterRing, setFilterRing] = useState<string>('all');
  const [filterRound, setFilterRound] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredMatches = matches.filter(m => {
    const matchesRing = filterRing === 'all' || m.ring === filterRing;
    const matchesRound = filterRound === 'all' || m.round === filterRound;
    const matchesStatus = filterStatus === 'all' || m.status === filterStatus;
    return matchesRing && matchesRound && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-500" />
            LỊCH THÌ ĐẤU CHI TIẾT
          </h2>
          <p className="text-xs text-slate-400">Thời gian biểu các trận đấu đối kháng diễn ra trên các thảm đấu</p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap gap-2">
          {/* Ring */}
          <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-lg px-2 text-xs py-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={filterRing}
              onChange={(e) => setFilterRing(e.target.value)}
              className="bg-transparent border-none text-slate-300 focus:outline-none"
            >
              <option value="all">Tất cả Sân</option>
              <option value="Sân A">Sân A</option>
              <option value="Sân B">Sân B</option>
              <option value="Sân Trung Tâm">Sân Trung Tâm</option>
            </select>
          </div>

          {/* Round */}
          <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-lg px-2 text-xs py-1.5">
            <Tag className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={filterRound}
              onChange={(e) => setFilterRound(e.target.value)}
              className="bg-transparent border-none text-slate-300 focus:outline-none"
            >
              <option value="all">Tất cả Vòng</option>
              <option value="Tứ kết">Tứ kết (Vòng 1/8)</option>
              <option value="Bán kết">Bán kết</option>
              <option value="Chung kết">Chung kết</option>
            </select>
          </div>

          {/* Status */}
          <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-lg px-2 text-xs py-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-transparent border-none text-slate-300 focus:outline-none"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="Chưa diễn ra">Chưa diễn ra</option>
              <option value="Đang thi đấu">Đang thi đấu 🔴</option>
              <option value="Đã kết thúc">Đã kết thúc</option>
            </select>
          </div>
        </div>
      </div>

      {/* SCHEDULE CARD LIST */}
      {filteredMatches.length === 0 ? (
        <div className="bg-slate-950 border border-slate-850 p-12 text-center rounded-xl text-slate-500 text-xs">
          Chưa có trận đấu nào được lên lịch khớp với điều kiện lọc!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMatches.map((m) => {
            const statusLabelColors = {
              'Chưa diễn ra': 'bg-slate-900 text-slate-400 border border-slate-800',
              'Đang thi đấu': 'bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse',
              'Đã kết thúc': 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
            }[m.status];

            return (
              <div key={m.id} className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-3.5 flex flex-col justify-between hover:border-blue-500/20 transition-all shadow-sm">
                
                {/* Top Info row */}
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-blue-400 uppercase tracking-wide">
                    {m.gender} {m.weightClass} • {m.round}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusLabelColors}`}>
                    {m.status === 'Đang thi đấu' ? 'ĐANG ĐẤU 🔴' : m.status}
                  </span>
                </div>

                {/* Main Battle visualizer */}
                <div className="bg-slate-900/60 rounded-lg p-3 border border-slate-900 flex items-center justify-between gap-2">
                  {/* Athlete 1 */}
                  <div className="flex-1 min-w-0 text-left">
                    <div className="font-bold text-slate-100 truncate text-xs">
                      {m.athlete1 ? m.athlete1.name : 'Đang chờ phân định'}
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">
                      {m.athlete1 ? m.athlete1.club : '-'}
                    </div>
                  </div>

                  {/* VS Middle Circle */}
                  <div className="w-8 h-8 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center font-mono text-[10px] font-bold text-slate-500 shrink-0">
                    VS
                  </div>

                  {/* Athlete 2 */}
                  <div className="flex-1 min-w-0 text-right">
                    <div className="font-bold text-slate-100 truncate text-xs">
                      {m.athlete2 ? m.athlete2.name : 'Đang chờ phân định'}
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">
                      {m.athlete2 ? m.athlete2.club : '-'}
                    </div>
                  </div>
                </div>

                {/* Bottom scheduling details */}
                <div className="flex justify-between items-center border-t border-slate-900 pt-2 text-[11px] text-slate-400">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-500" />
                    <span>Giờ đấu: <b>{m.scheduledTime}</b></span>
                  </div>

                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    <span>Sân đấu: <b>{m.ring}</b></span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
