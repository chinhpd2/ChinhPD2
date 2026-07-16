/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Athlete, Coach, Match } from '../types';
import { 
  Award, 
  Calendar, 
  CheckCircle2, 
  ChevronRight, 
  Clock, 
  ShieldAlert, 
  Sparkles, 
  Trophy, 
  Users, 
  Zap,
  Activity,
  Camera,
  Upload,
  Search,
  Check,
  AlertCircle,
  FileText,
  User,
  Trash2,
  Plus
} from 'lucide-react';

interface HomeDashboardProps {
  athletes: Athlete[];
  coaches: Coach[];
  matches: Match[];
  setActiveTab: (tab: number) => void;
  isAdmin: boolean;
  onUpdateAthlete?: (updatedAthlete: Athlete) => void;
}

export default function HomeDashboard({ athletes, coaches, matches, setActiveTab, isAdmin, onUpdateAthlete }: HomeDashboardProps) {
  const [countdown, setCountdown] = useState({ days: 3, hours: 14, minutes: 25, seconds: 40 });
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>('');
  const [athleteSearch, setAthleteSearch] = useState<string>('');
  const [newWeight, setNewWeight] = useState<string>('');
  const [weightNote, setWeightNote] = useState<string>('');
  const [showAvatarModal, setShowAvatarModal] = useState<boolean>(false);
  const [customAvatarUrl, setCustomAvatarUrl] = useState<string>('');
  const [weightError, setWeightError] = useState<string>('');
  const [weightSuccess, setWeightSuccess] = useState<string>('');

  const PRESET_AVATARS = [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  ];

  useEffect(() => {
    if (!selectedAthleteId && athletes.length > 0) {
      setSelectedAthleteId(athletes[0].id);
    }
  }, [athletes, selectedAthleteId]);

  const getWeightStatus = (weight: number, weightClass: string): { status: 'Hợp lệ' | 'Quá cân' | 'Thiếu cân'; color: string; bg: string; text: string } => {
    if (weightClass.includes('<50kg')) {
      if (weight <= 50) return { status: 'Hợp lệ', color: 'emerald', bg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400', text: 'text-emerald-400' };
      return { status: 'Quá cân', color: 'red', bg: 'bg-red-500/10 border-red-500/20 text-red-400', text: 'text-red-400' };
    } else if (weightClass.includes('>65kg')) {
      if (weight >= 65) return { status: 'Hợp lệ', color: 'emerald', bg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400', text: 'text-emerald-400' };
      return { status: 'Thiếu cân', color: 'yellow', bg: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400', text: 'text-yellow-400' };
    } else {
      const parts = weightClass.replace('kg', '').split('-');
      if (parts.length === 2) {
        const min = parseFloat(parts[0]);
        const max = parseFloat(parts[1]);
        if (weight < min) return { status: 'Thiếu cân', color: 'yellow', bg: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400', text: 'text-yellow-400' };
        if (weight > max) return { status: 'Quá cân', color: 'red', bg: 'bg-red-500/10 border-red-500/20 text-red-400', text: 'text-red-400' };
        return { status: 'Hợp lệ', color: 'emerald', bg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400', text: 'text-emerald-400' };
      }
    }
    return { status: 'Hợp lệ', color: 'emerald', bg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400', text: 'text-emerald-400' };
  };

  const getAthleteWithDefaults = (ath: Athlete): Athlete => {
    const updated = { ...ath };
    if (!updated.avatarUrl) {
      const index = Math.abs(ath.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % PRESET_AVATARS.length;
      updated.avatarUrl = PRESET_AVATARS[index];
    }
    
    if (!updated.currentWeight) {
      let defWeight = 57.5;
      if (updated.weightClass === '<50kg') defWeight = 48.2;
      else if (updated.weightClass === '50-55kg') defWeight = 53.4;
      else if (updated.weightClass === '55-60kg') defWeight = 58.1;
      else if (updated.weightClass === '60-65kg') defWeight = 63.2;
      else if (updated.weightClass === '>65kg') defWeight = 68.5;
      
      updated.currentWeight = defWeight;
      updated.weightHistory = [
        { date: '2026-06-15', weight: defWeight + 1.2, status: 'Quá cân', note: 'Lúc đăng ký hồ sơ' },
        { date: '2026-07-01', weight: defWeight + 0.5, status: 'Quá cân', note: 'Kiểm tra thể trạng giữa kỳ' },
        { date: '2026-07-15', weight: defWeight, status: 'Hợp lệ', note: 'Cân đo chính thức tại bàn thư ký' }
      ];
    }
    return updated;
  };

  const hydratedAthletes = athletes.map(getAthleteWithDefaults);
  
  const searchedAthletes = hydratedAthletes.filter(ath => 
    ath.name.toLowerCase().includes(athleteSearch.toLowerCase()) ||
    ath.studentId.toLowerCase().includes(athleteSearch.toLowerCase()) ||
    ath.club.toLowerCase().includes(athleteSearch.toLowerCase())
  );

  const selectedAthlete = hydratedAthletes.find(ath => ath.id === selectedAthleteId) || hydratedAthletes[0];

  const handleAddWeightLog = (e: React.FormEvent) => {
    e.preventDefault();
    setWeightError('');
    setWeightSuccess('');

    if (!selectedAthlete) return;

    const w = parseFloat(newWeight);
    if (isNaN(w) || w <= 0 || w > 200) {
      setWeightError('Trọng lượng nhập vào không hợp lệ (phải từ 1kg - 200kg)!');
      return;
    }

    const { status } = getWeightStatus(w, selectedAthlete.weightClass);
    
    const newEntry = {
      date: new Date().toISOString().split('T')[0],
      weight: w,
      status,
      note: weightNote.trim() || 'Cập nhật định kỳ'
    };

    const updatedHistory = [newEntry, ...(selectedAthlete.weightHistory || [])];
    
    const rawAth = athletes.find(a => a.id === selectedAthlete.id)!;
    const updatedAthlete: Athlete = {
      ...rawAth,
      currentWeight: w,
      weightHistory: updatedHistory,
      avatarUrl: selectedAthlete.avatarUrl
    };

    if (onUpdateAthlete) {
      onUpdateAthlete(updatedAthlete);
      setWeightSuccess(`Đã ghi nhận trọng lượng ${w}kg (${status}) thành công!`);
      setNewWeight('');
      setWeightNote('');
    } else {
      setWeightError('Chức năng cập nhật chưa được cấu hình.');
    }
  };

  const handleSelectPresetAvatar = (url: string) => {
    if (!selectedAthlete) return;
    const rawAth = athletes.find(a => a.id === selectedAthlete.id)!;
    const updatedAthlete: Athlete = {
      ...rawAth,
      avatarUrl: url,
      currentWeight: selectedAthlete.currentWeight,
      weightHistory: selectedAthlete.weightHistory
    };
    onUpdateAthlete?.(updatedAthlete);
    setShowAvatarModal(false);
  };

  const handleCustomAvatarUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAthlete || !customAvatarUrl.trim()) return;
    const rawAth = athletes.find(a => a.id === selectedAthlete.id)!;
    const updatedAthlete: Athlete = {
      ...rawAth,
      avatarUrl: customAvatarUrl.trim(),
      currentWeight: selectedAthlete.currentWeight,
      weightHistory: selectedAthlete.weightHistory
    };
    onUpdateAthlete?.(updatedAthlete);
    setCustomAvatarUrl('');
    setShowAvatarModal(false);
  };

  const handleLocalImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedAthlete) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const rawAth = athletes.find(a => a.id === selectedAthlete.id)!;
      const updatedAthlete: Athlete = {
        ...rawAth,
        avatarUrl: base64String,
        currentWeight: selectedAthlete.currentWeight,
        weightHistory: selectedAthlete.weightHistory
      };
      onUpdateAthlete?.(updatedAthlete);
      setShowAvatarModal(false);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const totalAthletes = athletes.length;
  const approvedAthletes = athletes.filter(a => a.status === 'Đã duyệt').length;
  const pendingAthletes = athletes.filter(a => a.status === 'Chờ duyệt').length;
  
  const finishedMatches = matches.filter(m => m.status === 'Đã kết thúc').length;
  const activeMatches = matches.filter(m => m.status === 'Đang thi đấu').length;
  const pendingMatches = matches.filter(m => m.status === 'Chưa diễn ra').length;

  return (
    <div className="space-y-6">
      {/* Hero Welcome Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-6 md:p-8 border border-blue-500/20 shadow-xl">
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-12 translate-y-12">
          <Trophy className="w-80 h-80 text-yellow-500" />
        </div>
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-xs font-semibold text-blue-300">
            <Zap className="w-3.5 h-3.5 text-yellow-400" />
            Đại Hội Thể Thao FPT University 2026
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight font-sans">
            GIẢI VÔ ĐỊCH VOVINAM TOÀN QUỐC 2026
          </h1>
          <p className="text-sm md:text-base text-slate-300">
            Chào mừng các võ sư, HLV và vận động viên về tham dự đại hội võ thuật cổ truyền đỉnh cao. Hệ thống số hóa hỗ trợ bốc thăm chia bảng tự động, lên lịch và xếp hạng trực tuyến.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => setActiveTab(2)} // Bốc thăm
              className="bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold px-4 py-2 rounded-lg text-sm transition-all shadow-md shadow-yellow-500/20"
            >
              Xem Cây Bốc Thăm 
            </button>
            <button
              onClick={() => setActiveTab(3)} // Lịch thi đấu
              className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-4 py-2 rounded-lg text-sm border border-slate-700 transition-all"
            >
              Lịch Trình Thi Đấu
            </button>
          </div>
        </div>
      </div>

      {/* Real-time Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center gap-4 shadow-sm">
          <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-slate-100">{totalAthletes}</div>
            <div className="text-xs text-slate-400 font-medium">Tổng số Vận động viên</div>
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center gap-4 shadow-sm">
          <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-slate-100">{approvedAthletes}</div>
            <div className="text-xs text-slate-400 font-medium">Hồ sơ đã duyệt hợp lệ</div>
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center gap-4 shadow-sm">
          <div className="p-3 rounded-lg bg-purple-500/10 text-purple-400">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-slate-100">{matches.length}</div>
            <div className="text-xs text-slate-400 font-medium">Tổng số trận đấu</div>
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center gap-4 shadow-sm">
          <div className="p-3 rounded-lg bg-yellow-500/10 text-yellow-400">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-slate-100">{coaches.length}</div>
            <div className="text-xs text-slate-400 font-medium font-sans">Tổng số HLV / Trọng tài</div>
          </div>
        </div>
      </div>

      {/* Secondary layout: Countdown & Live feeds */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Countdown Timer */}
        <div className="md:col-span-1 bg-gradient-to-b from-slate-950 to-slate-900 border border-slate-800 rounded-xl p-5 text-center shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-20">
            <Clock className="w-12 h-12 text-blue-500" />
          </div>
          <h3 className="text-xs font-bold text-blue-400 tracking-wider uppercase mb-3 font-sans">
            Đếm ngược đến Chung kết Đối kháng
          </h3>
          <div className="grid grid-cols-4 gap-2 mb-4">
            <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
              <div className="text-xl font-bold font-mono text-slate-100">{countdown.days}</div>
              <div className="text-[10px] text-slate-500 uppercase">Ngày</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
              <div className="text-xl font-bold font-mono text-slate-100">{countdown.hours}</div>
              <div className="text-[10px] text-slate-500 uppercase">Giờ</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
              <div className="text-xl font-bold font-mono text-slate-100">{countdown.minutes}</div>
              <div className="text-[10px] text-slate-500 uppercase">Phút</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
              <div className="text-xl font-bold font-mono text-slate-100">{countdown.seconds}</div>
              <div className="text-[10px] text-slate-500 uppercase">Giây</div>
            </div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-3 text-xs text-slate-400 text-left space-y-1.5">
            <div className="flex justify-between items-center text-slate-300">
              <span className="font-semibold">Địa điểm thi đấu:</span>
              <span>Nhà Thi Đấu FPTU</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <span className="font-semibold">Thời gian phát sóng:</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" /> Live FPT Play
              </span>
            </div>
          </div>
        </div>

        {/* Live Match Feed / News Alert */}
        <div className="md:col-span-2 bg-slate-950 border border-slate-800 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
            <h3 className="font-bold text-slate-200 text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              TÌNH HÌNH THI ĐẤU & THÔNG BÁO MỚI NHẤT
            </h3>
            <span className="text-[10px] bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded font-bold animate-pulse">
              TIN TRỰC TIẾP
            </span>
          </div>

          <div className="space-y-3.5 max-h-[190px] overflow-y-auto">
            {/* Feed 1 */}
            <div className="flex gap-3 border-l-2 border-cyan-500 pl-3">
              <div className="text-xs text-cyan-400 font-mono pt-0.5">14:20</div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-bold text-slate-200">Bốc thăm hoàn tất cho Hạng cân Nam 55-60kg</h4>
                <p className="text-[11px] text-slate-400">Đã cập nhật cây bốc thăm gồm 8 tuyển thủ thi đấu vòng Tứ kết. Lịch đấu diễn ra sáng mai tại Sân A.</p>
              </div>
            </div>

            {/* Feed 2 */}
            <div className="flex gap-3 border-l-2 border-emerald-500 pl-3">
              <div className="text-xs text-emerald-400 font-mono pt-0.5">Hôm qua</div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-bold text-slate-200">Hoàn thành kiểm tra y tế & cân nặng</h4>
                <p className="text-[11px] text-slate-400">Tất cả VĐV thuộc các câu lạc bộ FPTU đã được các bác sĩ kiểm tra tim mạch và cân nặng hợp lệ trước giờ đấu.</p>
              </div>
            </div>

            {/* Feed 3 */}
            <div className="flex gap-3 border-l-2 border-yellow-500 pl-3">
              <div className="text-xs text-yellow-400 font-mono pt-0.5">Hôm kia</div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-bold text-slate-200">Kỷ niệm 88 năm ngày thành lập Môn phái Vovinam</h4>
                <p className="text-[11px] text-slate-400">Các võ sinh thực hiện nghi thức dâng hương tưởng niệm Sáng tổ Nguyễn Lộc khai mạc giải đấu.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* SECTION: ATHLETE WEIGHT TRACKING & AVATAR MANAGER */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4" id="home-athlete-weight-avatar-manager">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="font-bold text-slate-200 text-sm">
                THEO DÕI THỂ TRẠNG VÀ AVATAR VẬN ĐỘNG VIÊN
              </h3>
              <p className="text-[11px] text-slate-400">Quản lý, cập nhật ảnh đại diện và theo dõi cân nặng thi đấu chính thức</p>
            </div>
          </div>
          <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-0.5 rounded font-medium">
            Phòng Cân Đo Thể Thao
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Athlete Selector Column */}
          <div className="md:col-span-1 space-y-3 flex flex-col h-[400px]">
            <div className="relative">
              <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-500" />
              <input
                type="text"
                placeholder="Tìm kiếm VĐV nhanh..."
                value={athleteSearch}
                onChange={(e) => setAthleteSearch(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-1.5 pl-8 pr-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
              {searchedAthletes.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-500">
                  Không tìm thấy VĐV nào!
                </div>
              ) : (
                searchedAthletes.map(ath => {
                  const isActive = ath.id === selectedAthlete.id;
                  const weightInfo = ath.currentWeight ? getWeightStatus(ath.currentWeight, ath.weightClass) : null;

                  return (
                    <button
                      key={ath.id}
                      onClick={() => {
                        setSelectedAthleteId(ath.id);
                        setWeightError('');
                        setWeightSuccess('');
                      }}
                      className={`w-full text-left p-2 rounded-lg border flex items-center gap-2.5 transition-all ${
                        isActive
                          ? 'bg-slate-900 border-blue-500/60 shadow-md shadow-blue-500/5'
                          : 'bg-slate-900/40 border-slate-900 hover:bg-slate-900/70 hover:border-slate-800'
                      }`}
                    >
                      <img
                        src={ath.avatarUrl}
                        alt={ath.name}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full object-cover border border-slate-700 bg-slate-800"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-slate-200 truncate">{ath.name}</div>
                        <div className="text-[10px] text-slate-400 truncate flex justify-between items-center">
                          <span>{ath.studentId} • {ath.club}</span>
                          {ath.currentWeight ? (
                            <span className={`font-mono font-bold ${weightInfo?.text}`}>
                              {ath.currentWeight}kg
                            </span>
                          ) : (
                            <span className="text-slate-600">Chưa đo</span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Athlete Details & Controls Column */}
          <div className="md:col-span-2 bg-slate-900/30 border border-slate-800/80 rounded-xl p-4 md:p-5 flex flex-col justify-between min-h-[400px]">
            {selectedAthlete ? (
              <div className="space-y-5 flex-1 flex flex-col justify-between">
                {/* Header Profile Info */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 pb-4 border-b border-slate-850">
                  {/* Large Avatar container with hover overlay */}
                  <div className="relative group cursor-pointer" onClick={() => setShowAvatarModal(true)}>
                    <img
                      src={selectedAthlete.avatarUrl}
                      alt={selectedAthlete.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-full object-cover border-2 border-blue-500/40 bg-slate-800 shadow-lg shadow-blue-500/10"
                    />
                    <div className="absolute inset-0 bg-black/60 rounded-full flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 border border-blue-400/30">
                      <Camera className="w-5 h-5 text-blue-400 mb-0.5 animate-bounce" />
                      <span className="text-[9px] text-slate-200 font-bold">Thay ảnh</span>
                    </div>
                  </div>

                  <div className="flex-1 text-center sm:text-left space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 justify-center sm:justify-start">
                      <h4 className="text-sm font-extrabold text-slate-100 tracking-tight">{selectedAthlete.name}</h4>
                      <span className="text-[10px] bg-slate-800 text-slate-300 font-mono px-2 py-0.5 rounded border border-slate-700/60 inline-block self-center">
                        {selectedAthlete.studentId}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">
                      Đơn vị: <span className="font-semibold text-slate-200">{selectedAthlete.club}</span> • Lớp Vovinam
                    </p>
                    <p className="text-xs text-slate-400">
                      Nội dung: <span className="text-blue-400 font-semibold">{selectedAthlete.content}</span>
                      {selectedAthlete.content === 'Đối kháng' && (
                        <>
                          {' '}• Hạng cân đăng ký:{' '}
                          <span className="text-yellow-400 font-bold bg-yellow-500/10 border border-yellow-500/20 px-1.5 py-0.5 rounded font-mono text-[10px]">
                            {selectedAthlete.weightClass}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                {/* Weights Grid (Current Weight + Tracker Advice) */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-5 bg-slate-900/60 border border-slate-850 rounded-xl p-4 text-center">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">
                      Cân Nặng Đo Mới Nhất
                    </span>
                    {selectedAthlete.currentWeight ? (
                      <div className="space-y-1">
                        <div className="text-3xl font-black font-mono text-slate-100 flex items-baseline justify-center gap-1">
                          {selectedAthlete.currentWeight}
                          <span className="text-xs font-semibold text-slate-500">kg</span>
                        </div>
                        {(() => {
                          const wInfo = getWeightStatus(selectedAthlete.currentWeight, selectedAthlete.weightClass);
                          return (
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold border ${wInfo.bg}`}>
                              {wInfo.status}
                            </span>
                          );
                        })()}
                      </div>
                    ) : (
                      <div className="text-slate-500 text-xs py-3 italic">
                        Chưa ghi nhận trọng lượng
                      </div>
                    )}
                  </div>

                  <div className="sm:col-span-7 bg-slate-900/40 border border-slate-850/60 rounded-xl p-4 space-y-1">
                    <span className="text-[10px] text-blue-400 font-extrabold uppercase tracking-wider block">
                      Phân tích & Chỉ dẫn thể trạng
                    </span>
                    {selectedAthlete.currentWeight ? (
                      (() => {
                        const wInfo = getWeightStatus(selectedAthlete.currentWeight, selectedAthlete.weightClass);
                        if (wInfo.status === 'Hợp lệ') {
                          return (
                            <p className="text-xs text-slate-300 leading-relaxed">
                              Trọng lượng vận động viên đạt chuẩn thi đấu hạng cân <span className="font-bold text-yellow-400">{selectedAthlete.weightClass}</span>. Tiếp tục duy trì chế độ tập luyện, nước muối điện giải và sẵn sàng thi đấu.
                            </p>
                          );
                        } else if (wInfo.status === 'Quá cân') {
                          return (
                            <p className="text-xs text-slate-300 leading-relaxed">
                              ⚠️ <span className="font-bold text-red-400">QUÁ CÂN ĐĂNG KÝ!</span> Đang vượt ngưỡng cho phép. Đề xuất: Giảm mỡ cấp tốc, hạn chế tinh bột, tăng cường bài tập ra mồ hôi ép cân để đạt mức đăng ký trước buổi kiểm tra đấu.
                            </p>
                          );
                        } else {
                          return (
                            <p className="text-xs text-slate-300 leading-relaxed">
                              ⚠️ <span className="font-bold text-yellow-400">THIẾU CÂN ĐĂNG KÝ!</span> Dưới giới hạn tối thiểu của hạng cân. Đề xuất: Tăng cường bổ sung dinh dưỡng chất đạm, uống bù nước trước giờ kiểm tra để tránh mất sức đề kháng.
                            </p>
                          );
                        }
                      })()
                    ) : (
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Vận động viên này chưa được đo trọng lượng chính thức. Vui lòng sử dụng biểu mẫu phía dưới để nhập cân nặng thực tế và ghi nhận lịch sử đo.
                      </p>
                    )}
                  </div>
                </div>

                {/* Add Weight Form and Timeline */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {/* Form */}
                  <form onSubmit={handleAddWeightLog} className="space-y-3 bg-slate-950/40 border border-slate-850/40 p-3 rounded-xl">
                    <div className="text-[11px] font-bold text-slate-300 border-b border-slate-850 pb-1.5 flex items-center justify-between">
                      <span>CẬP NHẬT CÂN NẶNG ĐO MỚI</span>
                      <span className="text-[9px] text-slate-500 font-mono">Date: Today</span>
                    </div>

                    {weightError && (
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-2 text-red-400 text-[10px] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{weightError}</span>
                      </div>
                    )}

                    {weightSuccess && (
                      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-2 text-emerald-400 text-[10px] flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>{weightSuccess}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-1 space-y-1">
                        <label className="text-[9px] font-bold text-slate-500 uppercase">Số cân (kg)</label>
                        <input
                          type="number"
                          step="0.1"
                          required
                          placeholder="58.5"
                          value={newWeight}
                          onChange={(e) => setNewWeight(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded py-1 px-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div className="col-span-2 space-y-1">
                        <label className="text-[9px] font-bold text-slate-500 uppercase">Ghi chú kiểm tra</label>
                        <input
                          type="text"
                          placeholder="Trước tập luyện, sáng sớm..."
                          value={weightNote}
                          onChange={(e) => setWeightNote(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded py-1 px-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-1.5 rounded-lg text-[10px] transition-colors shadow-lg flex items-center justify-center gap-1"
                    >
                      <Check className="w-3 h-3" />
                      Ghi Nhận & Lưu Thể Trạng VĐV
                    </button>
                  </form>

                  {/* Weight history timeline */}
                  <div className="bg-slate-950/20 border border-slate-850/40 p-3 rounded-xl space-y-2">
                    <span className="text-[11px] font-bold text-slate-300 block border-b border-slate-850 pb-1.5">
                      LỊCH SỬ CÂN ĐO THEO DÕI
                    </span>
                    <div className="overflow-y-auto max-h-[110px] space-y-2 pr-1 text-[10px]">
                      {!selectedAthlete.weightHistory || selectedAthlete.weightHistory.length === 0 ? (
                        <div className="text-center text-slate-600 py-4 italic">
                          Chưa có lịch sử đo lường.
                        </div>
                      ) : (
                        selectedAthlete.weightHistory.map((item, idx) => {
                          const wStatus = getWeightStatus(item.weight, selectedAthlete.weightClass);
                          const dotColors = {
                            'Hợp lệ': 'bg-emerald-500',
                            'Quá cân': 'bg-red-500',
                            'Thiếu cân': 'bg-yellow-500'
                          }[item.status];

                          return (
                            <div key={idx} className="flex gap-2.5 items-start pl-1 relative">
                              {idx < selectedAthlete.weightHistory.length - 1 && (
                                <div className="absolute left-[4px] top-[14px] bottom-[-10px] w-[1px] bg-slate-800" />
                              )}
                              <span className={`w-2.5 h-2.5 rounded-full ${dotColors} border border-slate-950 shrink-0 mt-1`} />
                              <div className="flex-1 space-y-0.5">
                                <div className="flex justify-between font-mono">
                                  <span className="font-bold text-slate-300">{item.weight} kg</span>
                                  <span className="text-slate-500 text-[9px]">{item.date}</span>
                                </div>
                                <div className="text-slate-400 text-[9px] flex justify-between items-center">
                                  <span>{item.note}</span>
                                  <span className={wStatus.text}>{item.status}</span>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-2 text-slate-500">
                <User className="w-10 h-10 text-slate-700" />
                <p className="text-xs">Không có dữ liệu vận động viên trong hệ thống!</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL: CHOOSE OR UPLOAD AVATAR */}
      {showAvatarModal && selectedAthlete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl animate-in fade-in duration-200 animate-out fade-out">
            <div className="px-5 py-4 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
              <div>
                <h4 className="font-extrabold text-slate-200 text-sm">CẬP NHẬT ẢNH ĐẠI DIỆN VĐV</h4>
                <p className="text-[10px] text-slate-400">Chọn từ thư viện ảnh Vovinam hoặc tải ảnh riêng của bạn</p>
              </div>
              <button
                onClick={() => setShowAvatarModal(false)}
                className="text-slate-500 hover:text-slate-300 transition-colors font-bold text-sm p-1"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Option 1: Preset Grid */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Chọn nhanh ảnh đại diện mẫu
                </span>
                <div className="grid grid-cols-4 gap-3">
                  {PRESET_AVATARS.map((url, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSelectPresetAvatar(url)}
                      className={`relative rounded-full overflow-hidden aspect-square border-2 transition-all hover:scale-105 active:scale-95 ${
                        selectedAthlete.avatarUrl === url ? 'border-blue-500 scale-105 shadow-md shadow-blue-500/20' : 'border-slate-800'
                      }`}
                    >
                      <img src={url} alt={`Preset ${i}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 2: Upload File (FileReader Base64) */}
              <div className="space-y-2 border-t border-slate-900 pt-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Tải ảnh thực tế từ thiết bị của bạn
                </span>
                <div className="flex items-center gap-3 bg-slate-900 border border-slate-800/80 rounded-lg p-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-slate-300">Tải lên file ảnh</div>
                    <div className="text-[9px] text-slate-500">Hỗ trợ PNG, JPG, WEBP</div>
                  </div>
                  <label className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] py-1.5 px-3 rounded-lg cursor-pointer transition-colors shadow-md">
                    Chọn File
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLocalImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Option 3: URL input */}
              <div className="space-y-2 border-t border-slate-900 pt-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Hoặc nhập liên kết ảnh trực tuyến (Image URL)
                </span>
                <form onSubmit={handleCustomAvatarUrlSubmit} className="flex gap-2">
                  <input
                    type="url"
                    required
                    placeholder="https://example.com/athlete.jpg"
                    value={customAvatarUrl}
                    onChange={(e) => setCustomAvatarUrl(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-lg py-1.5 px-3 text-xs text-slate-200 placeholder-slate-650 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] px-3 rounded-lg transition-colors"
                  >
                    Áp Dụng
                  </button>
                </form>
              </div>
            </div>

            <div className="px-5 py-3 bg-slate-900/60 border-t border-slate-900 flex justify-end">
              <button
                onClick={() => setShowAvatarModal(false)}
                className="bg-slate-900 hover:bg-slate-800 text-slate-400 font-semibold text-[10px] py-1.5 px-4 rounded-lg transition-colors"
              >
                Hủy bỏ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Medal Table and FPTU Class Standing */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 shadow-sm">
        <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
          <Award className="w-5 h-5 text-yellow-500" />
          BẢNG TỔNG SẮP HUY CHƯƠNG THEO ĐOÀN (BỘ MÔN VOVINAM FPTU)
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-900/50">
                <th className="py-2.5 px-3">Hạng</th>
                <th className="py-2.5 px-3">Tên Lớp / Đơn vị</th>
                <th className="py-2.5 px-3 text-center">VĐV Thi Đấu</th>
                <th className="py-2.5 px-3 text-center">🥇 Vàng</th>
                <th className="py-2.5 px-3 text-center">🥈 Bạc</th>
                <th className="py-2.5 px-3 text-center">🥉 Đồng</th>
                <th className="py-2.5 px-3 text-center font-bold text-slate-300">Tổng điểm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900">
              <tr className="hover:bg-slate-900/30 transition-colors">
                <td className="py-2.5 px-3 font-bold text-yellow-500">1</td>
                <td className="py-2.5 px-3 font-semibold text-slate-100">FPTU PC2112.H1 (GV AnhNTP)</td>
                <td className="py-2.5 px-3 text-center text-slate-400">26 VĐV</td>
                <td className="py-2.5 px-3 text-center text-yellow-400 font-bold">1</td>
                <td className="py-2.5 px-3 text-center text-slate-300 font-bold">1</td>
                <td className="py-2.5 px-3 text-center text-amber-600 font-bold">0</td>
                <td className="py-2.5 px-3 text-center font-bold text-cyan-400">5 điểm</td>
              </tr>
              <tr className="hover:bg-slate-900/30 transition-colors">
                <td className="py-2.5 px-3 font-bold text-slate-300">2</td>
                <td className="py-2.5 px-3 font-semibold text-slate-100">FPTU PC2110.H1 (GV QuanT2)</td>
                <td className="py-2.5 px-3 text-center text-slate-400">29 VĐV</td>
                <td className="py-2.5 px-3 text-center text-yellow-400 font-bold">0</td>
                <td className="py-2.5 px-3 text-center text-slate-300 font-bold">1</td>
                <td className="py-2.5 px-3 text-center text-amber-600 font-bold">0</td>
                <td className="py-2.5 px-3 text-center font-bold text-cyan-400">2 điểm</td>
              </tr>
              <tr className="hover:bg-slate-900/30 transition-colors">
                <td className="py-2.5 px-3 font-bold text-amber-600">3</td>
                <td className="py-2.5 px-3 font-semibold text-slate-100">FPTU PC2111.H1 (GV VuPT18)</td>
                <td className="py-2.5 px-3 text-center text-slate-400">30 VĐV</td>
                <td className="py-2.5 px-3 text-center text-yellow-400 font-bold">0</td>
                <td className="py-2.5 px-3 text-center text-slate-300 font-bold">0</td>
                <td className="py-2.5 px-3 text-center text-amber-600 font-bold">1</td>
                <td className="py-2.5 px-3 text-center font-bold text-cyan-400">1 điểm</td>
              </tr>
              <tr className="hover:bg-slate-900/30 transition-colors">
                <td className="py-2.5 px-3 font-bold text-slate-400">4</td>
                <td className="py-2.5 px-3 font-semibold text-slate-100">FPTU PC2104.H1 (GV YenNV3)</td>
                <td className="py-2.5 px-3 text-center text-slate-400">29 VĐV</td>
                <td className="py-2.5 px-3 text-center text-yellow-400 font-bold">0</td>
                <td className="py-2.5 px-3 text-center text-slate-300 font-bold">0</td>
                <td className="py-2.5 px-3 text-center text-amber-600 font-bold">0</td>
                <td className="py-2.5 px-3 text-center font-bold text-slate-400">0 điểm</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[10px] text-slate-500 mt-2 italic text-right">
          * Điểm tổng sắp quy đổi: Vàng: 3đ | Bạc: 2đ | Đồng: 1đ
        </p>
      </div>
    </div>
  );
}
