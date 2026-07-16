/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Athlete, Coach, Match, RewardDiscipline, LibraryItem, SupportRequest, ContactFeedback } from './types';
import { 
  initialAthletes, 
  initialCoaches, 
  initialRewardsDisciplines, 
  initialLibrary, 
  initialSupportRequests, 
  initialFeedbacks 
} from './data';

// Import subcomponents
import HomeDashboard from './components/HomeDashboard';
import RegistrationManager from './components/RegistrationManager';
import BracketDraw from './components/BracketDraw';
import MatchSchedule from './components/MatchSchedule';
import MatchResults from './components/MatchResults';
import ProfilesDatabase from './components/ProfilesDatabase';
import RewardsManager from './components/RewardsManager';
import LibraryView from './components/LibraryView';
import SupportServices from './components/SupportServices';
import ContactView from './components/ContactView';
import AuthModal from './components/AuthModal';

// Lucide Icons
import { 
  Trophy, 
  Users, 
  Calendar, 
  ShieldAlert, 
  HeartPulse, 
  Mail, 
  BookOpen, 
  Home, 
  Shield, 
  LogIn, 
  LogOut, 
  Clock, 
  Lock, 
  UserCheck, 
  ShieldX,
  Award,
  ChevronRight,
  UserPlus
} from 'lucide-react';

export default function App() {
  // --- STATE PERSISTENCE ---
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [activeTab, setActiveTab] = useState<number>(1);

  // Database States
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [decisions, setDecisions] = useState<RewardDiscipline[]>([]);
  const [supportRequests, setSupportRequests] = useState<SupportRequest[]>([]);
  const [feedbacks, setFeedbacks] = useState<ContactFeedback[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [systemUsers, setSystemUsers] = useState<User[]>([]);

  // Initialize DB from LocalStorage or seed data
  useEffect(() => {
    // Current user
    const savedUser = localStorage.getItem('vovinam_current_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));

    // Athletes
    const savedAthletes = localStorage.getItem('vovinam_athletes');
    if (savedAthletes) {
      setAthletes(JSON.parse(savedAthletes));
    } else {
      localStorage.setItem('vovinam_athletes', JSON.stringify(initialAthletes));
      setAthletes(initialAthletes);
    }

    // Coaches
    const savedCoaches = localStorage.getItem('vovinam_coaches');
    if (savedCoaches) {
      setCoaches(JSON.parse(savedCoaches));
    } else {
      localStorage.setItem('vovinam_coaches', JSON.stringify(initialCoaches));
      setCoaches(initialCoaches);
    }

    // Decisions
    const savedDecisions = localStorage.getItem('vovinam_decisions');
    if (savedDecisions) {
      setDecisions(JSON.parse(savedDecisions));
    } else {
      localStorage.setItem('vovinam_decisions', JSON.stringify(initialRewardsDisciplines));
      setDecisions(initialRewardsDisciplines);
    }

    // Support Requests
    const savedReqs = localStorage.getItem('vovinam_support_requests');
    if (savedReqs) {
      setSupportRequests(JSON.parse(savedReqs));
    } else {
      localStorage.setItem('vovinam_support_requests', JSON.stringify(initialSupportRequests));
      setSupportRequests(initialSupportRequests);
    }

    // Feedbacks
    const savedFeedbacks = localStorage.getItem('vovinam_feedbacks');
    if (savedFeedbacks) {
      setFeedbacks(JSON.parse(savedFeedbacks));
    } else {
      localStorage.setItem('vovinam_feedbacks', JSON.stringify(initialFeedbacks));
      setFeedbacks(initialFeedbacks);
    }

    // Matches
    const savedMatches = localStorage.getItem('vovinam_matches');
    if (savedMatches) {
      setMatches(JSON.parse(savedMatches));
    } else {
      localStorage.setItem('vovinam_matches', JSON.stringify([]));
      setMatches([]);
    }

    // System Users (Admin User Management)
    const savedUsers = localStorage.getItem('vovinam_users');
    if (savedUsers) {
      setSystemUsers(JSON.parse(savedUsers));
    } else {
      const defaultUsers: User[] = [
        { id: 'user-admin', email: 'admin@vovinam.vn', name: 'Ban Tổ Chức Vovinam', role: 'admin', registeredAt: '2026-07-01' },
        { id: 'user-normal', email: 'user@vovinam.vn', name: 'Võ sinh FPTU', role: 'user', registeredAt: '2026-07-10' }
      ];
      localStorage.setItem('vovinam_users', JSON.stringify(defaultUsers));
      setSystemUsers(defaultUsers);
    }
  }, []);

  // --- ACTIONS HANDLERS ---
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('vovinam_current_user', JSON.stringify(user));
    setShowAuthModal(false);

    // Refresh user list
    const users = JSON.parse(localStorage.getItem('vovinam_users') || '[]');
    setSystemUsers(users);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('vovinam_current_user');
  };

  const handleAddAthlete = (ath: Athlete) => {
    const updated = [ath, ...athletes];
    setAthletes(updated);
    localStorage.setItem('vovinam_athletes', JSON.stringify(updated));
  };

  const handleUpdateAthleteStatus = (id: string, status: 'Đã duyệt' | 'Bị từ chối') => {
    const updated = athletes.map(a => a.id === id ? { ...a, status } : a);
    setAthletes(updated);
    localStorage.setItem('vovinam_athletes', JSON.stringify(updated));
  };

  const handleUpdateAthlete = (updatedAth: Athlete) => {
    const updated = athletes.map(a => a.id === updatedAth.id ? updatedAth : a);
    setAthletes(updated);
    localStorage.setItem('vovinam_athletes', JSON.stringify(updated));
  };

  const handleDeleteAthlete = (id: string) => {
    const updated = athletes.filter(a => a.id !== id);
    setAthletes(updated);
    localStorage.setItem('vovinam_athletes', JSON.stringify(updated));
  };

  const handleAddCoach = (coach: Coach) => {
    const updated = [coach, ...coaches];
    setCoaches(updated);
    localStorage.setItem('vovinam_coaches', JSON.stringify(updated));
  };

  const handleAddDecision = (dec: RewardDiscipline) => {
    const updated = [dec, ...decisions];
    setDecisions(updated);
    localStorage.setItem('vovinam_decisions', JSON.stringify(updated));
  };

  const handleDeleteDecision = (id: string) => {
    const updated = decisions.filter(d => d.id !== id);
    setDecisions(updated);
    localStorage.setItem('vovinam_decisions', JSON.stringify(updated));
  };

  const handleAddSupportRequest = (req: SupportRequest) => {
    const updated = [req, ...supportRequests];
    setSupportRequests(updated);
    localStorage.setItem('vovinam_support_requests', JSON.stringify(updated));
  };

  const handleUpdateRequestStatus = (id: string, status: any, reply?: string) => {
    const updated = supportRequests.map(r => 
      r.id === id ? { ...r, status, reply: reply || r.reply } : r
    );
    setSupportRequests(updated);
    localStorage.setItem('vovinam_support_requests', JSON.stringify(updated));
  };

  const handleAddFeedback = (fb: ContactFeedback) => {
    const updated = [fb, ...feedbacks];
    setFeedbacks(updated);
    localStorage.setItem('vovinam_feedbacks', JSON.stringify(updated));
  };

  const handleGenerateMatches = (weight: string, gender: 'Nam' | 'Nữ', drawnMatches: Match[]) => {
    // Keep other weight classes' matches, replace only this weight/gender
    const otherMatches = matches.filter(m => m.weightClass !== weight || m.gender !== gender);
    const updated = [...otherMatches, ...drawnMatches];
    setMatches(updated);
    localStorage.setItem('vovinam_matches', JSON.stringify(updated));
  };

  const handleUpdateMatchResult = (matchId: string, score1: number, score2: number, winnerId: string) => {
    const updatedMatches = matches.map(m => {
      if (m.id === matchId) {
        return {
          ...m,
          score1,
          score2,
          winnerId,
          status: 'Đã kết thúc' as const
        };
      }
      return m;
    });

    // --- TOURNAMENT BRACKET PROGRESSION ADVANCEMENT ---
    // If a match is Quarterfinals (Tứ kết) or Semifinals (Bán kết), we must promote the winner to the next round slot!
    const finishedMatch = updatedMatches.find(m => m.id === matchId);
    if (finishedMatch) {
      const { weightClass, gender, round } = finishedMatch;
      const categoryMatches = updatedMatches.filter(m => m.weightClass === weightClass && m.gender === gender);
      
      const winnerAthlete = finishedMatch.athlete1?.id === winnerId ? finishedMatch.athlete1 : finishedMatch.athlete2;

      if (round === 'Tứ kết') {
        // Quarterfinals matches have indexes in their IDs or relative list order
        const qfIndex = categoryMatches.filter(m => m.round === 'Tứ kết').findIndex(m => m.id === matchId);
        const sfMatches = categoryMatches.filter(m => m.round === 'Bán kết');

        if (sfMatches.length >= 2) {
          // QF 1 and QF 2 winners go to SF 1
          // QF 3 and QF 4 winners go to SF 2
          const targetSfMatch = sfMatches[Math.floor(qfIndex / 2)];
          const isAthlete1Slot = qfIndex % 2 === 0;

          if (targetSfMatch) {
            updatedMatches.forEach(m => {
              if (m.id === targetSfMatch.id) {
                if (isAthlete1Slot) {
                  m.athlete1 = winnerAthlete;
                } else {
                  m.athlete2 = winnerAthlete;
                }
              }
            });
          }
        }
      } else if (round === 'Bán kết') {
        const sfIndex = categoryMatches.filter(m => m.round === 'Bán kết').findIndex(m => m.id === matchId);
        const fMatch = categoryMatches.find(m => m.round === 'Chung kết');

        if (fMatch) {
          updatedMatches.forEach(m => {
            if (m.id === fMatch.id) {
              if (sfIndex === 0) {
                m.athlete1 = winnerAthlete;
              } else {
                m.athlete2 = winnerAthlete;
              }
            }
          });
        }
      }
    }

    setMatches(updatedMatches);
    localStorage.setItem('vovinam_matches', JSON.stringify(updatedMatches));
  };

  // --- USER MANAGEMENT (Admin controls) ---
  const handleToggleUserRole = (userId: string) => {
    const updatedUsers = systemUsers.map(u => {
      if (u.id === userId) {
        const nextRole = u.role === 'admin' ? 'user' : 'admin';
        // If we are toggling current user, update session as well
        if (currentUser && currentUser.id === u.id) {
          const updatedSelf = { ...currentUser, role: nextRole };
          setCurrentUser(updatedSelf);
          localStorage.setItem('vovinam_current_user', JSON.stringify(updatedSelf));
        }
        return { ...u, role: nextRole };
      }
      return u;
    });

    setSystemUsers(updatedUsers);
    localStorage.setItem('vovinam_users', JSON.stringify(updatedUsers));
    alert('Đã thay đổi phân quyền người dùng thành công!');
  };

  const handleAdminDeleteUser = (userId: string) => {
    if (currentUser?.id === userId) {
      alert('Không thể tự xóa tài khoản của chính mình!');
      return;
    }
    const updatedUsers = systemUsers.filter(u => u.id !== userId);
    setSystemUsers(updatedUsers);
    localStorage.setItem('vovinam_users', JSON.stringify(updatedUsers));
    alert('Đã gỡ bỏ tài khoản thành viên thành công!');
  };

  const isAdmin = currentUser?.role === 'admin';

  // --- 10 TAGS ROUTING ---
  const renderTabContent = () => {
    switch (activeTab) {
      case 1:
        return (
          <HomeDashboard 
            athletes={athletes} 
            coaches={coaches} 
            matches={matches} 
            setActiveTab={setActiveTab}
            isAdmin={isAdmin}
            onUpdateAthlete={handleUpdateAthlete}
          />
        );
      case 2:
        return (
          <RegistrationManager 
            athletes={athletes} 
            coaches={coaches} 
            onAddAthlete={handleAddAthlete} 
            onUpdateAthleteStatus={handleUpdateAthleteStatus}
            onDeleteAthlete={handleDeleteAthlete}
            isAdmin={isAdmin}
          />
        );
      case 3:
        return (
          <BracketDraw 
            athletes={athletes} 
            matches={matches} 
            onGenerateMatches={handleGenerateMatches}
            onUpdateMatchResult={handleUpdateMatchResult}
            isAdmin={isAdmin}
          />
        );
      case 4:
        return <MatchSchedule matches={matches} />;
      case 5:
        return <MatchResults matches={matches} />;
      case 6:
        return (
          <ProfilesDatabase 
            athletes={athletes} 
            coaches={coaches} 
            onAddCoach={handleAddCoach}
            isAdmin={isAdmin}
          />
        );
      case 7:
        return (
          <RewardsManager 
            decisions={decisions} 
            onAddDecision={handleAddDecision} 
            onDeleteDecision={handleDeleteDecision}
            isAdmin={isAdmin}
          />
        );
      case 8:
        return <LibraryView libraryItems={initialLibrary} />;
      case 9:
        return (
          <SupportServices 
            requests={supportRequests} 
            onAddRequest={handleAddSupportRequest} 
            onUpdateRequestStatus={handleUpdateRequestStatus}
            currentUser={currentUser}
            isAdmin={isAdmin}
          />
        );
      case 10:
        return (
          <ContactView 
            feedbacks={feedbacks} 
            onAddFeedback={handleAddFeedback} 
            isAdmin={isAdmin}
          />
        );
      default:
        return <div>Tab không hợp lệ</div>;
    }
  };

  const tabs = [
    { id: 1, name: 'Trang chủ', icon: <Home className="w-4 h-4" /> },
    { id: 2, name: 'Hồ sơ thi đấu', icon: <UserPlus className="w-4 h-4" /> },
    { id: 3, name: 'Bốc thăm', icon: <Trophy className="w-4 h-4" /> },
    { id: 4, name: 'Lịch thi đấu', icon: <Calendar className="w-4 h-4" /> },
    { id: 5, name: 'Kết quả', icon: <Award className="w-4 h-4" /> },
    { id: 6, name: 'HLV & VĐV', icon: <Users className="w-4 h-4" /> },
    { id: 7, name: 'Khen thưởng - Kỷ luật', icon: <ShieldAlert className="w-4 h-4" /> },
    { id: 8, name: 'Thư viện', icon: <BookOpen className="w-4 h-4" /> },
    { id: 9, name: 'Dịch vụ hỗ trợ', icon: <HeartPulse className="w-4 h-4" /> },
    { id: 10, name: 'Liên hệ', icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      
      {/* HEADER STATUS BAR */}
      <header className="bg-slate-950 border-b border-slate-800 px-4 py-3 shrink-0 flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-extrabold text-white text-sm shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            V
          </div>
          <div>
            <span className="font-mono text-[9px] text-blue-400 font-bold block leading-none">VOVINAM CHAMPIONSHIP</span>
            <span className="font-extrabold text-slate-100 text-sm tracking-tight font-sans">FPTU HÀ NỘI 2026</span>
          </div>
        </div>

        {/* Auth details & Simulated Admin Quick-toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-400 font-mono">
            <Clock className="w-4 h-4 text-slate-500" />
            <span>Hanoi Local Time: <b>2026-07-16 13:21:28</b></span>
          </div>

          {currentUser ? (
            <div className="flex items-center gap-2">
              <div className="text-right">
                <span className="text-xs font-semibold text-slate-200 block">{currentUser.name}</span>
                <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  currentUser.role === 'admin' 
                    ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                    : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                }`}>
                  <Shield className="w-3 h-3" />
                  {currentUser.role === 'admin' ? 'Trưởng Ban Tổ Chức (Admin)' : 'Thành viên (User)'}
                </span>
              </div>
              <button 
                onClick={handleLogout}
                className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-slate-100 text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors font-semibold"
              >
                <LogOut className="w-3.5 h-3.5" /> Thoát
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setShowAuthModal(true)}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all shadow-md shadow-blue-500/20"
            >
              <LogIn className="w-4 h-4" /> Đăng nhập / Đăng ký
            </button>
          )}
        </div>
      </header>

      {/* DYNAMIC TAB CONTROLS (NAVIGATION MENU) */}
      <nav className="bg-slate-950/80 border-b border-slate-900 px-4 overflow-x-auto whitespace-nowrap shrink-0 scrollbar-thin">
        <div className="flex gap-1.5 py-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === t.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/15' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
              }`}
            >
              {t.icon}
              <span>{t.name}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* MAIN CONTAINER BODY */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6 max-w-7xl w-full mx-auto space-y-6">
        
        {/* Dynamic Route Content */}
        <div className="bg-slate-900/40 rounded-2xl">
          {renderTabContent()}
        </div>

        {/* --- DEDICATED USER MANAGEMENT PANEL (Admin Only, placed elegantly at the bottom of the platform) --- */}
        {isAdmin && (
          <div className="bg-slate-950 border border-red-500/10 rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="border-b border-slate-900 pb-2.5 flex justify-between items-center">
              <div className="space-y-0.5">
                <h3 className="text-sm font-bold text-slate-200 flex items-center gap-1.5">
                  <Shield className="w-4.5 h-4.5 text-red-400 animate-pulse" />
                  PHÂN QUYỀN & QUẢN LÝ THÀNH VIÊN ({systemUsers.length})
                </h3>
                <p className="text-[11px] text-slate-500">Khu vực điều hành đặc quyền cho phép nâng quyền Admin hoặc gỡ bỏ người dùng hệ thống</p>
              </div>
              <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded text-[10px] font-bold">
                ADMIN CONSOLE
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {systemUsers.map(u => (
                <div key={u.id} className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-3 flex flex-col justify-between hover:border-slate-700 transition-colors">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-100 text-xs truncate max-w-[150px]">{u.name}</h4>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        u.role === 'admin' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'
                      }`}>
                        {u.role.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono truncate">{u.email}</div>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-slate-950 text-xs">
                    <button
                      onClick={() => handleToggleUserRole(u.id)}
                      className="flex-1 bg-slate-950 hover:bg-slate-800 text-slate-300 font-semibold py-1 rounded transition-colors text-[10px]"
                    >
                      {u.role === 'admin' ? 'Hạ cấp xuống User' : 'Nâng cấp lên Admin'}
                    </button>
                    <button
                      onClick={() => handleAdminDeleteUser(u.id)}
                      className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-2 py-1 rounded transition-colors text-[10px]"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 py-4 px-6 text-center text-xs text-slate-500 shrink-0">
        <p className="font-sans">Hệ thống điều hành sự kiện phát triển chuyên trách môn phái Vovinam - Việt Võ Đạo FPTU Hà Nội</p>
        <p className="text-[10px] text-slate-600 mt-1 font-mono">Build 2026.07.16 • Powered by Google AI Studio Code Agent</p>
      </footer>

      {/* AUTH POPUP MODAL */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-md">
            <button 
              onClick={() => setShowAuthModal(false)}
              className="absolute right-4 top-4 text-white hover:text-slate-300 z-55 bg-slate-950/50 hover:bg-slate-950/90 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg"
            >
              ✕
            </button>
            <AuthModal
              currentUser={currentUser}
              onLogin={handleLogin}
              onLogout={handleLogout}
              onClose={() => setShowAuthModal(false)}
            />
          </div>
        </div>
      )}

    </div>
  );
}
