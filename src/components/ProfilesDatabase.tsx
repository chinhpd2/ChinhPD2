/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Athlete, Coach } from '../types';
import { Award, Briefcase, Mail, Phone, Search, ShieldCheck, UserCheck, Users, Plus, X } from 'lucide-react';

interface ProfilesDatabaseProps {
  athletes: Athlete[];
  coaches: Coach[];
  onAddCoach: (coach: Coach) => void;
  isAdmin: boolean;
}

export default function ProfilesDatabase({ athletes, coaches, onAddCoach, isAdmin }: ProfilesDatabaseProps) {
  const [subTab, setSubTab] = useState<'hlv' | 'vdv'>('hlv');
  const [searchQuery, setSearchQuery] = useState('');

  // Form state for adding coach
  const [showForm, setShowForm] = useState(false);
  const [coachName, setCoachName] = useState('');
  const [coachCode, setCoachCode] = useState('');
  const [gender, setGender] = useState<'Nam' | 'Nữ'>('Nam');
  const [beltLevel, setBeltLevel] = useState('Hoàng đai Nhị cấp');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialty, setSpecialty] = useState('');

  const handleAddCoachSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coachName || !coachCode || !email) {
      alert('Vui lòng nhập đầy đủ thông tin bắt buộc!');
      return;
    }

    const newCoach: Coach = {
      id: `hlv-${Date.now()}`,
      name: coachName,
      code: coachCode.trim(),
      gender,
      beltLevel,
      unit: 'Bộ môn Giáo dục thể chất - FPTU Hà Nội',
      email,
      phone,
      specialty
    };

    onAddCoach(newCoach);
    alert('Thêm hồ sơ Huấn luyện viên thành công!');
    
    // Reset Form
    setCoachName('');
    setCoachCode('');
    setEmail('');
    setPhone('');
    setSpecialty('');
    setShowForm(false);
  };

  // Filter HLV
  const filteredCoaches = coaches.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter VĐV
  const filteredAthletes = athletes.filter(a => 
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.club.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-500" />
            CƠ SỞ DỮ LIỆU BAN HUẤN LUYỆN & VĐV
          </h2>
          <p className="text-xs text-slate-400">Tra cứu thông tin chính thức, chứng chỉ đai đẳng, trình độ chuyên môn</p>
        </div>

        {/* Switch Subtabs */}
        <div className="flex bg-slate-950 p-1 border border-slate-850 rounded-lg">
          <button
            onClick={() => { setSubTab('hlv'); setSearchQuery(''); }}
            className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all ${
              subTab === 'hlv' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Hồ sơ HLV ({coaches.length})
          </button>
          <button
            onClick={() => { setSubTab('vdv'); setSearchQuery(''); }}
            className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all ${
              subTab === 'vdv' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Hồ sơ VĐV ({athletes.length})
          </button>
        </div>
      </div>

      {/* Control bar */}
      <div className="flex justify-between items-center gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder={subTab === 'hlv' ? "Tìm HLV theo tên, mã viết tắt..." : "Tìm VĐV theo tên, MSSV, lớp..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {isAdmin && subTab === 'hlv' && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-all"
          >
            {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            Thêm HLV Mới
          </button>
        )}
      </div>

      {/* ADD HLV FORM (Collapsible) */}
      {showForm && subTab === 'hlv' && (
        <form onSubmit={handleAddCoachSubmit} className="bg-slate-950 border border-blue-500/20 p-5 rounded-xl space-y-4 shadow-xl">
          <div className="border-b border-slate-900 pb-2">
            <h3 className="text-sm font-bold text-slate-200">THÊM HỒ SƠ HUẤN LUYỆN VIÊN MỚI</h3>
            <p className="text-[11px] text-slate-400">Chỉ dành cho Ban Tổ Chức cập nhật học vị và đẳng cấp đai</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Họ và Tên HLV</label>
              <input
                type="text"
                required
                placeholder="Nguyễn Văn Yên"
                value={coachName}
                onChange={(e) => setCoachName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Mã định danh (e.g. YenNV3)</label>
              <input
                type="text"
                required
                placeholder="YenNV3"
                value={coachCode}
                onChange={(e) => setCoachCode(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Đẳng cấp Đai</label>
              <select
                value={beltLevel}
                onChange={(e) => setBeltLevel(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="Hồng đai Nhị cấp">Hồng đai Nhị cấp (Hạng cao)</option>
                <option value="Hồng đai Nhất cấp">Hồng đai Nhất cấp</option>
                <option value="Hoàng đai Tam cấp">Hoàng đai Tam cấp</option>
                <option value="Hoàng đai Nhị cấp">Hoàng đai Nhị cấp</option>
                <option value="Hoàng đai Nhất cấp">Hoàng đai Nhất cấp</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Giới tính</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as 'Nam' | 'Nữ')}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Email liên hệ</label>
              <input
                type="email"
                required
                placeholder="hlv@fpt.edu.vn"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Số điện thoại</label>
              <input
                type="text"
                placeholder="098..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Phụ trách Chuyên môn</label>
              <input
                type="text"
                placeholder="Đối kháng tự do / Quyền thuật"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-900 pt-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs px-4 py-1.5 rounded-lg transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-1.5 rounded-lg transition-colors"
            >
              Lưu Hồ Sơ
            </button>
          </div>
        </form>
      )}

      {/* RENDER LISTS */}
      {subTab === 'hlv' ? (
        /* HLV VIEW GRID */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCoaches.map(c => (
            <div key={c.id} className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-4 hover:border-blue-500/20 transition-all shadow-sm">
              <div className="flex items-start justify-between border-b border-slate-900 pb-2.5">
                <div className="space-y-0.5">
                  <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider font-mono">
                    {c.code}
                  </span>
                  <h3 className="font-bold text-slate-100 text-sm">{c.name}</h3>
                </div>
                <div className="bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-2.5 py-1 rounded text-[10px] font-bold">
                  {c.beltLevel}
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>Chuyên môn: <b>{c.specialty}</b></span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="truncate">{c.email}</span>
                </div>
                {c.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>SĐT: {c.phone}</span>
                  </div>
                )}
              </div>

              <div className="bg-slate-900/40 border border-slate-900 p-2 rounded text-[10px] text-slate-500">
                Đơn vị: {c.unit}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* VĐV VIEW GRID/TABLE */
        <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-900/30">
                  <th className="py-2.5 px-3">MSSV</th>
                  <th className="py-2.5 px-3">Họ và tên</th>
                  <th className="py-2.5 px-3">Giới tính</th>
                  <th className="py-2.5 px-3">Đơn vị</th>
                  <th className="py-2.5 px-3 text-center">Nội dung</th>
                  <th className="py-2.5 px-3">Hạng Cân</th>
                  <th className="py-2.5 px-3">HLV Giảng dạy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900">
                {filteredAthletes.map(a => (
                  <tr key={a.id} className="hover:bg-slate-900/20 transition-colors text-slate-300">
                    <td className="py-2.5 px-3 font-mono font-bold text-cyan-400">{a.studentId}</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-100">{a.name}</td>
                    <td className="py-2.5 px-3">{a.gender}</td>
                    <td className="py-2.5 px-3">{a.club}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded text-[10px]">
                        {a.content}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono">{a.content === 'Đối kháng' ? a.weightClass : '-'}</td>
                    <td className="py-2.5 px-3 font-mono text-blue-400 font-semibold">{a.coachName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
