/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { RewardDiscipline } from '../types';
import { Award, FileText, Plus, ShieldAlert, ShieldCheck, Trash2, X } from 'lucide-react';

interface RewardsManagerProps {
  decisions: RewardDiscipline[];
  onAddDecision: (decision: RewardDiscipline) => void;
  onDeleteDecision: (id: string) => void;
  isAdmin: boolean;
}

export default function RewardsManager({ decisions, onAddDecision, onDeleteDecision, isAdmin }: RewardsManagerProps) {
  const [filterType, setFilterType] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [type, setType] = useState<'Khen thưởng' | 'Kỷ luật'>('Khen thưởng');
  const [targetName, setTargetName] = useState('');
  const [targetRole, setTargetRole] = useState<'VĐV' | 'HLV' | 'Trọng tài' | 'Đoàn thi đấu'>('VĐV');
  const [title, setTitle] = useState('');
  const [reason, setReason] = useState('');
  const [decisionNumber, setDecisionNumber] = useState('');
  const [issuedBy, setIssuedBy] = useState('Hội đồng Trọng tài và Kỷ luật');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetName || !title || !decisionNumber) {
      alert('Vui lòng nhập đầy đủ thông tin bắt buộc!');
      return;
    }

    const newDecision: RewardDiscipline = {
      id: `decision-${Date.now()}`,
      type,
      targetName,
      targetRole,
      title,
      reason,
      decisionNumber: decisionNumber.trim().toUpperCase(),
      issuedBy,
      date: new Date().toISOString().split('T')[0]
    };

    onAddDecision(newDecision);
    alert('Thêm quyết định khen thưởng / kỷ luật thành công!');
    
    // Reset Form
    setTargetName('');
    setTitle('');
    setReason('');
    setDecisionNumber('');
    setShowForm(false);
  };

  const filteredDecisions = decisions.filter(d => 
    filterType === 'all' || d.type === filterType
  );

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-red-500" />
            KHEN THƯỞNG & KỶ LUẬT SỰ KIỆN
          </h2>
          <p className="text-xs text-slate-400">Các quyết định tôn vinh tinh thần võ đạo cao thượng hoặc cảnh cáo xử lý vi phạm điều lệ giải</p>
        </div>

        <div className="flex gap-2">
          {/* Filter switches */}
          <div className="flex bg-slate-950 p-1 border border-slate-850 rounded-lg text-xs">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1 rounded ${filterType === 'all' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400'}`}
            >
              Tất cả
            </button>
            <button
              onClick={() => setFilterType('Khen thưởng')}
              className={`px-3 py-1 rounded ${filterType === 'Khen thưởng' ? 'bg-emerald-600/20 text-emerald-400 font-bold' : 'text-slate-400'}`}
            >
              Khen thưởng
            </button>
            <button
              onClick={() => setFilterType('Kỷ luật')}
              className={`px-3 py-1 rounded ${filterType === 'Kỷ luật' ? 'bg-red-600/20 text-red-400 font-bold' : 'text-slate-400'}`}
            >
              Kỷ luật
            </button>
          </div>

          {isAdmin && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2 px-3 rounded-lg flex items-center gap-1.5 transition-all"
            >
              {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              Ban hành quyết định
            </button>
          )}
        </div>
      </div>

      {/* BAN HANH FORM */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-slate-950 border border-blue-500/20 p-5 rounded-xl space-y-4 shadow-xl">
          <div className="border-b border-slate-900 pb-2">
            <h3 className="text-sm font-bold text-slate-200">BAN HÀNH QUYẾT ĐỊNH MỚI</h3>
            <p className="text-[11px] text-slate-400">Vui lòng điền mã số và nội dung theo chuẩn biên bản thi đấu</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Loại quyết định</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as 'Khen thưởng' | 'Kỷ luật')}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="Khen thưởng">Khen thưởng (Cờ / Huy chương / Biểu dương)</option>
                <option value="Kỷ luật">Kỷ luật (Cảnh cáo / Đình chỉ đấu / Tước quyền)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Đối tượng nhận quyết định</label>
              <input
                type="text"
                required
                placeholder="Tên cá nhân / tập thể"
                value={targetName}
                onChange={(e) => setTargetName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Vai trò đối tượng</label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value as any)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="VĐV">Vận động viên (VĐV)</option>
                <option value="HLV">Huấn luyện viên (HLV)</option>
                <option value="Trọng tài">Trọng tài</option>
                <option value="Đoàn thi đấu">Đoàn thi đấu / Lớp học</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Số quyết định (e.g. QĐ-12/BTC)</label>
              <input
                type="text"
                required
                placeholder="QĐ-124/BTC-HL"
                value={decisionNumber}
                onChange={(e) => setDecisionNumber(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Tiêu đề quyết định</label>
              <input
                type="text"
                required
                placeholder="Huy chương Vàng đối kháng hạng cân >65kg"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Người / Đơn vị ban hành</label>
              <input
                type="text"
                required
                placeholder="Ban Tổ Chức giải FPTU"
                value={issuedBy}
                onChange={(e) => setIssuedBy(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-400">Chi tiết lý do / Nội dung quyết định</label>
            <textarea
              required
              rows={2}
              placeholder="Đạt thành tích xuất sắc nhất trong loạt trận..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-900">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs px-4 py-2 rounded-lg transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-2 rounded-lg transition-colors"
            >
              Lưu & Ban Hành
            </button>
          </div>
        </form>
      )}

      {/* RENDER LIST OF DECISIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDecisions.map((d) => {
          const isReward = d.type === 'Khen thưởng';

          return (
            <div key={d.id} className={`bg-slate-950 border ${isReward ? 'border-emerald-500/20' : 'border-red-500/20'} p-4 rounded-xl space-y-4 hover:shadow-md transition-all shadow-sm flex flex-col justify-between`}>
              
              <div className="space-y-2">
                {/* Header row */}
                <div className="flex justify-between items-start">
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                    isReward 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}>
                    {d.type} • {d.targetRole}
                  </span>
                  
                  <span className="font-mono text-[10px] text-slate-500">
                    Số: {d.decisionNumber}
                  </span>
                </div>

                {/* Content block */}
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-100 text-sm">
                    {d.targetName}
                  </h3>
                  <div className="text-xs font-semibold text-slate-300">
                    {d.title}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed italic bg-slate-900/40 p-2 rounded border border-slate-900">
                    "{d.reason}"
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center border-t border-slate-900 pt-2.5 text-[10px] text-slate-500">
                <span>Ban hành: <b>{d.issuedBy}</b></span>
                <div className="flex items-center gap-2">
                  <span>Ngày: {d.date}</span>
                  {isAdmin && (
                    <button
                      onClick={() => onDeleteDecision(d.id)}
                      className="text-red-400 hover:text-red-300 bg-red-500/10 p-1 rounded"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
