/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Athlete, Coach } from '../types';
import { Check, Edit, Plus, Search, Trash2, UserPlus, X, Filter, AlertTriangle } from 'lucide-react';

interface RegistrationManagerProps {
  athletes: Athlete[];
  coaches: Coach[];
  onAddAthlete: (athlete: Athlete) => void;
  onUpdateAthleteStatus: (id: string, status: 'Đã duyệt' | 'Bị từ chối') => void;
  onDeleteAthlete: (id: string) => void;
  isAdmin: boolean;
}

export default function RegistrationManager({
  athletes,
  coaches,
  onAddAthlete,
  onUpdateAthleteStatus,
  onDeleteAthlete,
  isAdmin
}: RegistrationManagerProps) {
  // Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterWeight, setFilterWeight] = useState<string>('all');
  const [filterContent, setFilterContent] = useState<string>('all');

  // Form states (For Registration)
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [gender, setGender] = useState<'Nam' | 'Nữ'>('Nam');
  const [birthYear, setBirthYear] = useState(2005);
  const [weightClass, setWeightClass] = useState('55-60kg');
  const [club, setClub] = useState('');
  const [content, setContent] = useState<'Đối kháng' | 'Hội diễn (Quyền)'>('Đối kháng');
  const [coachName, setCoachName] = useState(coaches[0]?.code || 'YenNV3');

  const [formSuccess, setFormSuccess] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!name.trim()) {
      setFormError('Vui lòng nhập họ và tên VĐV!');
      return;
    }
    if (!studentId.trim()) {
      setFormError('Vui lòng nhập Mã số sinh viên (MSSV)!');
      return;
    }
    if (!club.trim()) {
      setFormError('Vui lòng nhập tên Lớp / Đơn vị!');
      return;
    }

    const newAthlete: Athlete = {
      id: `vdv-${Date.now()}`,
      studentId: studentId.trim().toUpperCase(),
      name: name.trim(),
      gender,
      birthYear,
      weightClass,
      club: club.trim(),
      content,
      coachName,
      status: isAdmin ? 'Đã duyệt' : 'Chờ duyệt', // Admins get auto-approved
      registeredDate: new Date().toISOString().split('T')[0]
    };

    onAddAthlete(newAthlete);
    setFormSuccess(
      isAdmin 
        ? 'Ban Tổ Chức đã thêm và phê duyệt hồ sơ VĐV thành công!' 
        : 'Đăng ký thành công! Hồ sơ của bạn đã được gửi tới Ban Tổ Chức chờ phê duyệt.'
    );

    // Reset fields
    setName('');
    setStudentId('');
    setClub('');
    
    setTimeout(() => {
      setShowForm(false);
      setFormSuccess('');
    }, 2000);
  };

  // Filter athletes logic
  const filteredAthletes = athletes.filter(ath => {
    const matchesSearch = ath.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ath.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          ath.club.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || ath.status === filterStatus;
    const matchesWeight = filterWeight === 'all' || ath.weightClass === filterWeight;
    const matchesContent = filterContent === 'all' || ath.content === filterContent;

    return matchesSearch && matchesStatus && matchesWeight && matchesContent;
  });

  return (
    <div className="space-y-6">
      {/* Title section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <UserPlus className="w-6 h-6 text-blue-500" />
            QUẢN LÝ ĐĂNG KÝ HỒ SƠ THI ĐẤU
          </h2>
          <p className="text-xs text-slate-400">Đăng ký tham gia giải đấu và phê duyệt hồ sơ tham gia của các CLB</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2.5 px-4 rounded-lg flex items-center gap-1.5 transition-colors shadow-lg shadow-blue-500/10"
        >
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showForm ? 'Đóng form đăng ký' : 'Đăng ký thi đấu mới'}
        </button>
      </div>

      {/* REGISTRATION FORM (Collapsible) */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-slate-950 border border-blue-500/20 p-5 rounded-xl space-y-4 shadow-xl">
          <div className="border-b border-slate-900 pb-2">
            <h3 className="text-sm font-bold text-slate-200">
              {isAdmin ? 'MẪU THÊM VẬN ĐỘNG VIÊN - BAN TỔ CHỨC' : 'ĐƠN ĐĂNG KÝ THAM GIA ĐẠI HỘI VOVINAM'}
            </h3>
            <p className="text-[11px] text-slate-400">Vui lòng khai báo trung thực thông tin sinh trắc học và đơn vị học tập</p>
          </div>

          {formError && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-xs flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              <span>{formError}</span>
            </div>
          )}

          {formSuccess && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3 text-emerald-400 text-xs flex items-center gap-1.5">
              <Check className="w-4 h-4" />
              <span>{formSuccess}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Họ và Tên VĐV</label>
              <input
                type="text"
                required
                placeholder="Nguyễn Văn A"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Mã Số Sinh Viên (MSSV)</label>
              <input
                type="text"
                required
                placeholder="HE170123"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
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

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400">Năm sinh</label>
                <input
                  type="number"
                  min={1990}
                  max={2012}
                  required
                  value={birthYear}
                  onChange={(e) => setBirthYear(parseInt(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Lớp / Đơn vị (Club)</label>
              <input
                type="text"
                required
                placeholder="PC2104.H1"
                value={club}
                onChange={(e) => setClub(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Nội dung thi đấu</label>
              <select
                value={content}
                onChange={(e) => setContent(e.target.value as 'Đối kháng' | 'Hội diễn (Quyền)')}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="Đối kháng">Đối kháng (Tự do)</option>
                <option value="Hội diễn (Quyền)">Hội diễn (Quyền thuật)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Hạng cân thi đấu</label>
              <select
                value={weightClass}
                onChange={(e) => setWeightClass(e.target.value)}
                disabled={content === 'Hội diễn (Quyền)'}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500 disabled:opacity-40"
              >
                <option value="<50kg">Dưới 50kg (Hạng nhẹ)</option>
                <option value="50-55kg">Từ 50kg đến 55kg</option>
                <option value="55-60kg">Từ 55kg đến 60kg</option>
                <option value="60-65kg">Từ 60kg đến 65kg</option>
                <option value=">65kg">Trên 65kg (Hạng nặng)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Huấn luyện viên phụ trách</label>
              <select
                value={coachName}
                onChange={(e) => setCoachName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                {coaches.map(c => (
                  <option key={c.id} value={c.code}>{c.name} ({c.code})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-900">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs px-4 py-2 rounded-lg transition-colors"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-2 rounded-lg transition-colors shadow-lg"
            >
              Xác Nhận Đăng Ký
            </button>
          </div>
        </form>
      )}

      {/* FILTER & SEARCH UTILITIES */}
      <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-3 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Tìm theo Tên, MSSV, Lớp..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-transparent border-none text-slate-300 w-full focus:outline-none"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="Đã duyệt">Đã duyệt hợp lệ</option>
              <option value="Chờ duyệt">Chờ ban tổ chức duyệt</option>
              <option value="Bị từ chối">Đã bị từ chối</option>
            </select>
          </div>

          {/* Weight filter */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={filterWeight}
              onChange={(e) => setFilterWeight(e.target.value)}
              className="bg-transparent border-none text-slate-300 w-full focus:outline-none"
            >
              <option value="all">Tất cả Hạng Cân</option>
              <option value="<50kg">Dưới 50kg</option>
              <option value="50-55kg">50-55kg</option>
              <option value="55-60kg">55-60kg</option>
              <option value="60-65kg">60-65kg</option>
              <option value=">65kg">Trên 65kg</option>
            </select>
          </div>

          {/* Content filter */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={filterContent}
              onChange={(e) => setFilterContent(e.target.value)}
              className="bg-transparent border-none text-slate-300 w-full focus:outline-none"
            >
              <option value="all">Tất cả Nội dung</option>
              <option value="Đối kháng">Đấu Đối kháng</option>
              <option value="Hội diễn (Quyền)">Hội diễn Quyền pháp</option>
            </select>
          </div>
        </div>
      </div>

      {/* REGISTRY TABLE */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="px-4 py-3 bg-slate-900/50 border-b border-slate-800 flex justify-between items-center">
          <span className="text-xs font-bold text-slate-300">DANH SÁCH ĐĂNG KÝ ({filteredAthletes.length} vận động viên)</span>
          <span className="text-[10px] text-slate-500 italic">Dữ liệu đồng bộ thời gian thực với phòng thi đấu</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-900/20">
                <th className="py-2.5 px-3">MSSV</th>
                <th className="py-2.5 px-3">Họ và Tên VĐV</th>
                <th className="py-2.5 px-3">Lớp / Đơn vị</th>
                <th className="py-2.5 px-3">Giới tính</th>
                <th className="py-2.5 px-3">Nội dung</th>
                <th className="py-2.5 px-3">Hạng Cân</th>
                <th className="py-2.5 px-3">Trạng thái</th>
                <th className="py-2.5 px-3 text-center">Thao tác điều hành</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900">
              {filteredAthletes.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500 text-xs">
                    Không tìm thấy dữ liệu vận động viên khớp với điều kiện lọc!
                  </td>
                </tr>
              ) : (
                filteredAthletes.map(ath => {
                  const statusColors = {
                    'Đã duyệt': 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
                    'Chờ duyệt': 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 animate-pulse',
                    'Bị từ chối': 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }[ath.status];

                  return (
                    <tr key={ath.id} className="hover:bg-slate-900/30 transition-colors text-slate-300">
                      <td className="py-2.5 px-3 font-mono font-bold text-cyan-400">{ath.studentId}</td>
                      <td className="py-2.5 px-3 font-semibold text-slate-100">{ath.name}</td>
                      <td className="py-2.5 px-3">{ath.club}</td>
                      <td className="py-2.5 px-3">{ath.gender}</td>
                      <td className="py-2.5 px-3">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                          ath.content === 'Đối kháng' 
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                            : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                        }`}>
                          {ath.content}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono">{ath.content === 'Đối kháng' ? ath.weightClass : '-'}</td>
                      <td className="py-2.5 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusColors}`}>
                          {ath.status}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          {isAdmin && ath.status === 'Chờ duyệt' && (
                            <>
                              <button
                                onClick={() => onUpdateAthleteStatus(ath.id, 'Đã duyệt')}
                                title="Phê duyệt hồ sơ"
                                className="bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white p-1 rounded transition-colors"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => onUpdateAthleteStatus(ath.id, 'Bị từ chối')}
                                title="Từ chối phê duyệt"
                                className="bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white p-1 rounded transition-colors"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                          
                          {isAdmin ? (
                            <button
                              onClick={() => onDeleteAthlete(ath.id)}
                              title="Xóa hồ sơ VĐV"
                              className="bg-slate-900 hover:bg-red-600 text-slate-400 hover:text-white p-1 rounded transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <span className="text-[10px] text-slate-500">Xem chi tiết</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
