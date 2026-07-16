/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Athlete, Match } from '../types';
import { Award, ChevronRight, Play, Shuffle, Trophy, Users, ShieldAlert } from 'lucide-react';

interface BracketDrawProps {
  athletes: Athlete[];
  matches: Match[];
  onGenerateMatches: (categoryWeight: string, categoryGender: 'Nam' | 'Nữ', drawnMatches: Match[]) => void;
  onUpdateMatchResult: (matchId: string, score1: number, score2: number, winnerId: string) => void;
  isAdmin: boolean;
}

export default function BracketDraw({
  athletes,
  matches,
  onGenerateMatches,
  onUpdateMatchResult,
  isAdmin
}: BracketDrawProps) {
  const [selectedWeight, setSelectedWeight] = useState('55-60kg');
  const [selectedGender, setSelectedGender] = useState<'Nam' | 'Nữ'>('Nam');

  // Filter approved athletes for this weight/gender
  const categoryApprovedAthletes = athletes.filter(
    a => a.status === 'Đã duyệt' && 
         a.weightClass === selectedWeight && 
         a.gender === selectedGender &&
         a.content === 'Đối kháng'
  );

  // Filter existing matches for this category
  const categoryMatches = matches.filter(
    m => m.weightClass === selectedWeight && m.gender === selectedGender
  );

  // Quick state for editing score in modal/popup
  const [editingMatch, setEditingMatch] = useState<Match | null>(null);
  const [score1, setScore1] = useState(0);
  const [score2, setScore2] = useState(0);

  // Group matches by round for bracket visual rendering
  const qfMatches = categoryMatches.filter(m => m.round === 'Tứ kết');
  const sfMatches = categoryMatches.filter(m => m.round === 'Bán kết');
  const fMatches = categoryMatches.filter(m => m.round === 'Chung kết');

  const handleRunDraw = () => {
    if (categoryApprovedAthletes.length < 4) {
      alert(`Cần tối thiểu 4 vận động viên đã phê duyệt để tiến hành bốc thăm! Hiện có: ${categoryApprovedAthletes.length}`);
      return;
    }

    // Shuffle athletes
    const shuffled = [...categoryApprovedAthletes].sort(() => Math.random() - 0.5);

    // Prepare 8 athletes list. If less, pad with null (byes)
    const list = [...shuffled];
    while (list.length < 8) {
      list.push(null as any); // Pad for 8 bracket
    }

    // Generate Quarterfinals matches (4 matches)
    const newQFMatches: Match[] = [];
    const dateStr = new Date().toISOString().split('T')[0];

    for (let i = 0; i < 4; i++) {
      const ath1 = list[i * 2];
      const ath2 = list[i * 2 + 1];

      newQFMatches.push({
        id: `match-qf-${selectedGender}-${selectedWeight}-${i + 1}-${Date.now()}`,
        weightClass: selectedWeight,
        gender: selectedGender,
        round: 'Tứ kết',
        athlete1: ath1 || null,
        athlete2: ath2 || null,
        status: ath1 && ath2 ? 'Chưa diễn ra' : 'Đã kết thúc', // If one is null, it is an auto-bye
        winnerId: ath1 && !ath2 ? ath1.id : (!ath1 && ath2 ? ath2.id : undefined),
        score1: ath1 && !ath2 ? 1 : undefined,
        score2: !ath1 && ath2 ? 1 : undefined,
        scheduledTime: `08:${30 + i * 30}`,
        ring: 'Sân A'
      });
    }

    // Generate 2 Blank Semifinals matches (waiting for winners of QF)
    const newSFMatches: Match[] = [];
    for (let i = 0; i < 2; i++) {
      newSFMatches.push({
        id: `match-sf-${selectedGender}-${selectedWeight}-${i + 1}-${Date.now()}`,
        weightClass: selectedWeight,
        gender: selectedGender,
        round: 'Bán kết',
        athlete1: null,
        athlete2: null,
        status: 'Chưa diễn ra',
        scheduledTime: `14:${30 + i * 45}`,
        ring: 'Sân A'
      });
    }

    // Generate 1 Blank Finals match (waiting for winners of SF)
    const newFinalMatch: Match = {
      id: `match-f-${selectedGender}-${selectedWeight}-1-${Date.now()}`,
      weightClass: selectedWeight,
      gender: selectedGender,
      round: 'Chung kết',
      athlete1: null,
      athlete2: null,
      status: 'Chưa diễn ra',
      scheduledTime: `16:30`,
      ring: 'Sân Trung Tâm'
    };

    const allCategoryMatches = [...newQFMatches, ...newSFMatches, newFinalMatch];
    onGenerateMatches(selectedWeight, selectedGender, allCategoryMatches);
  };

  // Quick advance of tournament state for testing and demonstrability!
  const openEditScore = (match: Match) => {
    if (!isAdmin) return;
    if (!match.athlete1 || !match.athlete2) {
      alert('Đang chờ đối thủ phân định từ vòng trước!');
      return;
    }
    setEditingMatch(match);
    setScore1(match.score1 || 0);
    setScore2(match.score2 || 0);
  };

  const saveQuickScore = () => {
    if (!editingMatch || !editingMatch.athlete1 || !editingMatch.athlete2) return;
    
    if (score1 === score2) {
      alert('Vui lòng phân định thắng bại (không thể hòa trong đối kháng Vovinam)!');
      return;
    }

    const winnerId = score1 > score2 ? editingMatch.athlete1.id : editingMatch.athlete2.id;
    onUpdateMatchResult(editingMatch.id, score1, score2, winnerId);
    setEditingMatch(null);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Shuffle className="w-6 h-6 text-yellow-500" />
            HỆ THỐNG BỐC THĂM CHIA BẢNG TỰ ĐỘNG
          </h2>
          <p className="text-xs text-slate-400">Tự động xốc hạt giống, chia nhánh đơn loại trực tiếp chuẩn đấu trường Quốc tế</p>
        </div>

        {/* Config selectors */}
        <div className="flex gap-2">
          <select
            value={selectedGender}
            onChange={(e) => setSelectedGender(e.target.value as 'Nam' | 'Nữ')}
            className="bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-3 text-xs text-slate-200 focus:outline-none"
          >
            <option value="Nam">VĐV Nam</option>
            <option value="Nữ">VĐV Nữ</option>
          </select>

          <select
            value={selectedWeight}
            onChange={(e) => setSelectedWeight(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-3 text-xs text-slate-200 focus:outline-none"
          >
            <option value="<50kg">Dưới 50kg</option>
            <option value="50-55kg">50-55kg</option>
            <option value="55-60kg">55-60kg</option>
            <option value="60-65kg">60-65kg</option>
            <option value=">65kg">Trên 65kg</option>
          </select>
        </div>
      </div>

      {/* Roster & Draw actions */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left side list */}
        <div className="lg:col-span-1 bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-4">
          <div className="border-b border-slate-900 pb-2">
            <h3 className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-blue-400" />
              DANH SÁCH VĐV HỢP LỆ ({categoryApprovedAthletes.length})
            </h3>
            <p className="text-[10px] text-slate-500">Thuộc hạng cân {selectedGender} {selectedWeight}</p>
          </div>

          <div className="space-y-1.5 max-h-[220px] overflow-y-auto text-xs">
            {categoryApprovedAthletes.length === 0 ? (
              <div className="text-slate-500 italic py-4">Chưa có VĐV nào được phê duyệt cho hạng cân này.</div>
            ) : (
              categoryApprovedAthletes.map(a => (
                <div key={a.id} className="flex justify-between items-center bg-slate-900/60 p-2 rounded border border-slate-800">
                  <span className="font-semibold text-slate-200">{a.name}</span>
                  <span className="font-mono text-[10px] text-cyan-400">{a.club.split(' ').pop()}</span>
                </div>
              ))
            )}
          </div>

          {/* Draw Button */}
          {categoryMatches.length === 0 ? (
            <button
              onClick={handleRunDraw}
              disabled={categoryApprovedAthletes.length < 4}
              className="w-full bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold py-2.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-yellow-500/10 disabled:opacity-40"
            >
              <Shuffle className="w-4 h-4" />
              TIẾN HÀNH BỐC THĂM
            </button>
          ) : (
            <div className="text-center p-3 bg-slate-900/50 rounded-lg border border-slate-800 text-[11px] text-slate-400">
              Nhánh đấu đã được khóa.
              {isAdmin && (
                <button
                  onClick={handleRunDraw}
                  className="block w-full text-blue-400 hover:underline mt-1 font-semibold text-xs text-center"
                >
                  Xáo trộn & bốc thăm lại ↩
                </button>
              )}
            </div>
          )}
        </div>

        {/* BRACKET VISUALIZER (Right side) */}
        <div className="lg:col-span-3 bg-slate-950 border border-slate-850 p-5 rounded-xl flex flex-col justify-center min-h-[400px]">
          {categoryMatches.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Trophy className="w-16 h-16 text-slate-600 mx-auto animate-bounce" />
              <h4 className="font-bold text-slate-400 text-sm">Chưa tiến hành bốc thăm phân nhánh</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Bấm nút "Tiến hành bốc thăm" để lấy danh sách VĐV, xốc hạt ngẫu nhiên và vẽ sơ đồ thi đấu đối kháng trực tiếp.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2 border-b border-slate-900 pb-1.5">
                <span>Nhánh thi đấu: {selectedGender} {selectedWeight}</span>
                {isAdmin && <span className="text-cyan-400">💡 Click vào trận đấu để nhập tỉ số nhanh (Simulate)</span>}
              </div>

              {/* Responsive Layout Bracket Grid */}
              <div className="grid grid-cols-3 gap-4 items-center">
                {/* 1. QUARTERFINALS COLUMN */}
                <div className="space-y-6">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Tứ kết (Vòng 1/8)</div>
                  {qfMatches.map((m, idx) => (
                    <div 
                      key={m.id} 
                      onClick={() => openEditScore(m)}
                      className={`bg-slate-900 border ${m.winnerId ? 'border-slate-800' : 'border-blue-500/30'} p-2 rounded-lg text-xs space-y-1 relative group ${isAdmin && m.athlete1 && m.athlete2 ? 'cursor-pointer hover:bg-slate-850 hover:border-cyan-400' : ''}`}
                    >
                      <div className="absolute -left-3 top-1/2 transform -translate-y-1/2 bg-slate-950 border border-slate-800 rounded px-1 text-[8px] font-bold text-slate-500">
                        T{idx+1}
                      </div>
                      
                      {/* Player 1 */}
                      <div className={`flex justify-between items-center ${m.winnerId === m.athlete1?.id ? 'text-yellow-400 font-bold' : m.winnerId ? 'text-slate-500' : 'text-slate-200'}`}>
                        <span className="truncate max-w-[90px]">{m.athlete1?.name || 'Vắng mặt'}</span>
                        <span className="font-mono text-[10px]">{m.score1 !== undefined ? m.score1 : '-'}</span>
                      </div>
                      
                      {/* Player 2 */}
                      <div className={`flex justify-between items-center border-t border-slate-800 pt-1 ${m.winnerId === m.athlete2?.id ? 'text-yellow-400 font-bold' : m.winnerId ? 'text-slate-500' : 'text-slate-200'}`}>
                        <span className="truncate max-w-[90px]">{m.athlete2?.name || 'Vắng mặt'}</span>
                        <span className="font-mono text-[10px]">{m.score2 !== undefined ? m.score2 : '-'}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 2. SEMIFINALS COLUMN */}
                <div className="space-y-16">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Bán kết</div>
                  {sfMatches.map((m, idx) => (
                    <div 
                      key={m.id}
                      onClick={() => openEditScore(m)}
                      className={`bg-slate-900 border ${m.winnerId ? 'border-slate-800' : 'border-blue-500/30'} p-2 rounded-lg text-xs space-y-1 relative ${isAdmin && m.athlete1 && m.athlete2 ? 'cursor-pointer hover:bg-slate-850 hover:border-cyan-400' : ''}`}
                    >
                      <div className="absolute -left-3 top-1/2 transform -translate-y-1/2 bg-slate-950 border border-slate-800 rounded px-1 text-[8px] font-bold text-slate-500">
                        BK{idx+1}
                      </div>

                      {/* Player 1 */}
                      <div className={`flex justify-between items-center ${m.winnerId === m.athlete1?.id ? 'text-yellow-400 font-bold' : m.winnerId ? 'text-slate-500' : 'text-slate-200'}`}>
                        <span className="truncate max-w-[90px]">{m.athlete1?.name || 'Chờ Tứ kết...'}</span>
                        <span className="font-mono text-[10px]">{m.score1 !== undefined ? m.score1 : '-'}</span>
                      </div>

                      {/* Player 2 */}
                      <div className={`flex justify-between items-center border-t border-slate-800 pt-1 ${m.winnerId === m.athlete2?.id ? 'text-yellow-400 font-bold' : m.winnerId ? 'text-slate-500' : 'text-slate-200'}`}>
                        <span className="truncate max-w-[90px]">{m.athlete2?.name || 'Chờ Tứ kết...'}</span>
                        <span className="font-mono text-[10px]">{m.score2 !== undefined ? m.score2 : '-'}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 3. FINAL COLUMN */}
                <div className="space-y-36">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Chung kết</div>
                  {fMatches.map((m) => (
                    <div 
                      key={m.id}
                      onClick={() => openEditScore(m)}
                      className={`bg-slate-900 border-2 ${m.winnerId ? 'border-yellow-500' : 'border-yellow-500/30'} p-3 rounded-xl text-xs space-y-1 relative shadow-md shadow-yellow-500/5 ${isAdmin && m.athlete1 && m.athlete2 ? 'cursor-pointer hover:bg-slate-850 hover:border-yellow-400' : ''}`}
                    >
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-slate-950 px-2 py-0.5 rounded-full text-[8px] font-bold tracking-widest uppercase">
                        CHUNG KẾT
                      </div>

                      {/* Player 1 */}
                      <div className={`flex justify-between items-center ${m.winnerId === m.athlete1?.id ? 'text-yellow-400 font-bold' : m.winnerId ? 'text-slate-500' : 'text-slate-200'}`}>
                        <span className="truncate max-w-[90px]">{m.athlete1?.name || 'Chờ Bán kết...'}</span>
                        <span className="font-mono text-[10px] font-bold">{m.score1 !== undefined ? m.score1 : '-'}</span>
                      </div>

                      {/* Player 2 */}
                      <div className={`flex justify-between items-center border-t border-slate-800 pt-1.5 ${m.winnerId === m.athlete2?.id ? 'text-yellow-400 font-bold' : m.winnerId ? 'text-slate-500' : 'text-slate-200'}`}>
                        <span className="truncate max-w-[90px]">{m.athlete2?.name || 'Chờ Bán kết...'}</span>
                        <span className="font-mono text-[10px] font-bold">{m.score2 !== undefined ? m.score2 : '-'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Medal award announcement */}
              {fMatches[0]?.winnerId && (
                <div className="mt-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-center space-y-2">
                  <Trophy className="w-10 h-10 text-yellow-500 mx-auto animate-bounce" />
                  <h4 className="font-bold text-yellow-400 text-sm">Hạng cân đã hoàn thành thi đấu!</h4>
                  <p className="text-xs text-slate-300">
                    Vận động viên đạt HCV danh giá:{' '}
                    <span className="font-bold text-white text-sm">
                      {fMatches[0].score1! > fMatches[0].score2! ? fMatches[0].athlete1?.name : fMatches[0].athlete2?.name}
                    </span>
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

      </div>

      {/* QUICK MATCH EDIT MODAL */}
      {editingMatch && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 w-full max-w-sm space-y-4">
            <h3 className="font-bold text-slate-100 text-sm border-b border-slate-800 pb-2 text-center uppercase tracking-wide">
              Cập Nhật Kết Quả Trận Đấu ({editingMatch.round})
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center gap-4">
                <span className="font-semibold text-xs text-slate-300 truncate max-w-[150px]">{editingMatch.athlete1?.name}</span>
                <input
                  type="number"
                  min={0}
                  value={score1}
                  onChange={(e) => setScore1(parseInt(e.target.value) || 0)}
                  className="bg-slate-950 border border-slate-800 rounded p-1.5 w-16 text-center font-bold text-cyan-400"
                />
              </div>

              <div className="flex justify-between items-center gap-4">
                <span className="font-semibold text-xs text-slate-300 truncate max-w-[150px]">{editingMatch.athlete2?.name}</span>
                <input
                  type="number"
                  min={0}
                  value={score2}
                  onChange={(e) => setScore2(parseInt(e.target.value) || 0)}
                  className="bg-slate-950 border border-slate-800 rounded p-1.5 w-16 text-center font-bold text-cyan-400"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setEditingMatch(null)}
                className="bg-slate-800 text-slate-400 text-xs px-3 py-1.5 rounded"
              >
                Hủy
              </button>
              <button
                onClick={saveQuickScore}
                className="bg-blue-600 text-white text-xs font-semibold px-4 py-1.5 rounded"
              >
                Lưu kết quả
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
