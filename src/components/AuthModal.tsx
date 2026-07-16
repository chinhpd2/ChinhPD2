/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Mail, Lock, User as UserIcon, Shield, Sparkles, Check, Key, Eye, EyeOff, Camera, AlertCircle } from 'lucide-react';
import FaceIdScanner from './FaceIdScanner';

interface AuthModalProps {
  currentUser: User | null;
  onLogin: (user: User) => void;
  onLogout: () => void;
  onClose?: () => void;
}

// Initial default users
const DEFAULT_USERS: User[] = [
  {
    id: 'user-admin',
    email: 'admin@vovinam.vn',
    name: 'Ban Tổ Chức Vovinam',
    role: 'admin',
    registeredAt: '2026-07-01'
  },
  {
    id: 'user-normal',
    email: 'user@vovinam.vn',
    name: 'Võ sinh FPTU',
    role: 'user',
    registeredAt: '2026-07-10'
  }
];

// Custom local storage passwords mapping
const DEFAULT_PASSWORDS: Record<string, string> = {
  'admin@vovinam.vn': 'admin123',
  'user@vovinam.vn': 'user123'
};

export default function AuthModal({ currentUser, onLogin, onLogout, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot' | 'otp' | 'newpass'>('login');
  
  // Form fields
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setPasswordConfirm] = useState('');
  const [role, setRole] = useState<UserRole>('user');
  
  // Forgot Password state
  const [resetEmail, setResetEmail] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  // Simulated email delivery popup
  const [simulatedEmailPopup, setSimulatedEmailPopup] = useState<{
    subject: string;
    body: string;
    code: string;
  } | null>(null);

  // Error/Success alerts
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Face ID state
  const [showFaceIdScanner, setShowFaceIdScanner] = useState(false);
  const [faceIdScannerMode, setFaceIdScannerMode] = useState<'enroll' | 'verify'>('verify');

  // Load and save helper
  const getUsers = (): User[] => {
    const stored = localStorage.getItem('vovinam_users');
    if (!stored) {
      localStorage.setItem('vovinam_users', JSON.stringify(DEFAULT_USERS));
      localStorage.setItem('vovinam_passwords', JSON.stringify(DEFAULT_PASSWORDS));
      return DEFAULT_USERS;
    }
    return JSON.parse(stored);
  };

  const saveUser = (user: User, pass: string) => {
    const users = getUsers();
    users.push(user);
    localStorage.setItem('vovinam_users', JSON.stringify(users));

    const passwords = JSON.parse(localStorage.getItem('vovinam_passwords') || '{}');
    passwords[user.email] = pass;
    localStorage.setItem('vovinam_passwords', JSON.stringify(passwords));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const users = getUsers();
    const passwords = JSON.parse(localStorage.getItem('vovinam_passwords') || '{}');

    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!foundUser || passwords[foundUser.email] !== password) {
      setErrorMsg('Địa chỉ email hoặc mật khẩu không chính xác!');
      return;
    }

    onLogin(foundUser);
    setSuccessMsg(`Chào mừng ${foundUser.name} quay trở lại!`);
    if (onClose) setTimeout(onClose, 1000);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!name.trim()) {
      setErrorMsg('Vui lòng điền họ và tên!');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Địa chỉ email không hợp lệ!');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Mật khẩu phải chứa ít nhất 6 ký tự!');
      return;
    }

    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      setErrorMsg('Địa chỉ email này đã được đăng ký trước đó!');
      return;
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      email: email.trim(),
      name: name.trim(),
      role: role,
      registeredAt: new Date().toISOString().split('T')[0]
    };

    saveUser(newUser, password);
    setSuccessMsg('Đăng ký tài khoản thành công! Đang đăng nhập...');
    
    setTimeout(() => {
      onLogin(newUser);
      if (onClose) onClose();
    }, 1200);
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const users = getUsers();
    const foundUser = users.find(u => u.email.toLowerCase() === resetEmail.toLowerCase());

    if (!foundUser) {
      setErrorMsg('Địa chỉ email chưa được đăng ký trong hệ thống!');
      return;
    }

    // Generate random 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otp);

    // Trigger simulation popup
    setSimulatedEmailPopup({
      subject: 'Mã OTP đặt lại mật khẩu - Vovinam Championship',
      body: `Chào ${foundUser.name},\n\nHệ thống nhận được yêu cầu khôi phục mật khẩu từ bạn. Mã xác nhận OTP khôi phục mật khẩu là:`,
      code: otp
    });

    setSuccessMsg('Mã OTP xác nhận khôi phục mật khẩu đã được gửi về hòm thư!');
    setMode('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (enteredOtp !== generatedOtp) {
      setErrorMsg('Mã xác thực OTP không chính xác. Vui lòng kiểm tra lại!');
      return;
    }

    setSuccessMsg('Mã OTP chính xác! Vui lòng thiết lập mật khẩu mới.');
    setSimulatedEmailPopup(null);
    setMode('newpass');
  };

  const handleSetNewPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (newPassword.length < 6) {
      setErrorMsg('Mật khẩu mới phải có tối thiểu 6 ký tự!');
      return;
    }

    // Update password in localStorage
    const passwords = JSON.parse(localStorage.getItem('vovinam_passwords') || '{}');
    passwords[resetEmail] = newPassword;
    localStorage.setItem('vovinam_passwords', JSON.stringify(passwords));

    setSuccessMsg('Đổi mật khẩu thành công! Hãy đăng nhập bằng mật khẩu mới.');
    setTimeout(() => {
      setMode('login');
      setEmail(resetEmail);
      setPassword('');
      setNewPassword('');
    }, 1500);
  };

  // Face ID action
  const triggerFaceIdVerify = () => {
    setFaceIdScannerMode('verify');
    setShowFaceIdScanner(true);
  };

  const handleFaceIdComplete = (success: boolean) => {
    setShowFaceIdScanner(false);
    if (success) {
      // Log in with Admin default for quick review
      const users = getUsers();
      // Look for current admin, default to admin
      const adminUser = users.find(u => u.role === 'admin') || users[0];
      onLogin(adminUser);
      setSuccessMsg(`Quét Face ID thành công! Xin chào ${adminUser.name}`);
      if (onClose) {
        setTimeout(onClose, 1000);
      }
    }
  };

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl shadow-xl overflow-hidden max-w-md w-full border border-slate-800">
      {/* Header section */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-900 p-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,white_0%,transparent_100%)] animate-pulse" />
        <h2 className="text-xl font-bold tracking-tight text-white flex items-center justify-center gap-2">
          <Shield className="w-6 h-6 text-yellow-400" />
          HỆ THỐNG CỔNG THÔNG TIN VOVINAM
        </h2>
        <p className="text-xs text-blue-200 mt-1">Đăng nhập để điều hành & tra cứu hồ sơ giải đấu</p>
      </div>

      <div className="p-6 space-y-4">
        {/* Messages */}
        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3 text-emerald-400 text-xs flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* --- LOGIN MODE --- */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Địa chỉ Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  placeholder="nhapmail@fpt.edu.vn"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-400">Mật khẩu</label>
                <button
                  type="button"
                  onClick={() => setMode('forgot')}
                  className="text-xs text-blue-400 hover:text-blue-300 hover:underline"
                >
                  Quên mật khẩu?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-10 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 rounded-lg text-sm transition-colors shadow-lg shadow-blue-500/20"
            >
              Đăng Nhập
            </button>

            {/* Quick credentials Helper */}
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-[11px] text-slate-400 space-y-1">
              <span className="font-semibold block text-slate-300">💡 Tài khoản dùng thử nhanh:</span>
              <div className="flex justify-between">
                <span>Trưởng BTC (Admin):</span>
                <code className="text-cyan-400">admin@vovinam.vn / admin123</code>
              </div>
              <div className="flex justify-between">
                <span>Võ sinh (User):</span>
                <code className="text-cyan-400">user@vovinam.vn / user123</code>
              </div>
            </div>

            {/* Face ID Login Trigger */}
            <button
              type="button"
              onClick={triggerFaceIdVerify}
              className="w-full bg-slate-950 hover:bg-slate-800 border border-cyan-500/30 text-cyan-400 hover:text-cyan-300 font-semibold py-2 px-4 rounded-lg text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Camera className="w-4 h-4" />
              ĐĂNG NHẬP CHANH CHÓNG BẰNG FACE ID
            </button>

            <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-800">
              Chưa có tài khoản thành viên?{' '}
              <button
                type="button"
                onClick={() => setMode('register')}
                className="text-blue-400 hover:underline font-semibold"
              >
                Đăng ký ngay
              </button>
            </div>
          </form>
        )}

        {/* --- REGISTER MODE --- */}
        {mode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Họ và Tên</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="Nguyễn Văn A"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Địa chỉ Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400">Mật khẩu</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400 font-sans">Chọn vai trò</label>
                <div className="relative">
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-100 focus:outline-none focus:border-blue-500 transition-colors"
                  >
                    <option value="user">Thành viên (User)</option>
                    <option value="admin">Ban điều hành (Admin)</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 rounded-lg text-sm transition-colors shadow-lg shadow-blue-500/20"
            >
              Đăng Ký Thành Viên
            </button>

            <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-800">
              Đã có tài khoản?{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-blue-400 hover:underline font-semibold"
              >
                Đăng nhập
              </button>
            </div>
          </form>
        )}

        {/* --- FORGOT PASSWORD MODE --- */}
        {mode === 'forgot' && (
          <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
            <div className="text-xs text-slate-400">
              Nhập email đăng ký của bạn. Hệ thống sẽ gửi một mã xác nhận OTP (gồm 6 chữ số) đến hộp thư mô phỏng ngay trên màn hình để bạn khôi phục lại mật khẩu.
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Nhập địa chỉ Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  placeholder="dangky@vovinam.vn"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 rounded-lg text-sm transition-colors shadow-lg"
            >
              Gửi Mã Xác Nhận OTP
            </button>

            <button
              type="button"
              onClick={() => setMode('login')}
              className="w-full text-xs text-slate-400 hover:text-slate-200"
            >
              Quay về Đăng nhập
            </button>
          </form>
        )}

        {/* --- OTP VERIFY MODE --- */}
        {mode === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="text-xs text-slate-400">
              Một mã OTP gồm 6 chữ số đã được sinh ra. Vui lòng kiểm tra "Hòm thư mô phỏng" bên dưới và nhập vào đây:
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Mã Xác Thực OTP</label>
              <div className="relative">
                <Key className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="123456"
                  value={enteredOtp}
                  onChange={(e) => setEnteredOtp(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm font-mono tracking-widest text-center text-cyan-400 placeholder-slate-700 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 rounded-lg text-sm transition-colors shadow-lg"
            >
              Xác Nhận OTP
            </button>

            <div className="flex justify-between text-xs">
              <button type="button" onClick={() => setMode('forgot')} className="text-slate-400 hover:underline">
                Gửi lại mã khác
              </button>
              <button type="button" onClick={() => setMode('login')} className="text-slate-400 hover:underline">
                Hủy bỏ
              </button>
            </div>
          </form>
        )}

        {/* --- NEW PASSWORD MODE --- */}
        {mode === 'newpass' && (
          <form onSubmit={handleSetNewPassword} className="space-y-4">
            <div className="text-xs text-slate-400">
              Nhập mật khẩu mới cho tài khoản của bạn <span className="text-cyan-400">{resetEmail}</span>:
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Mật khẩu mới</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  required
                  placeholder="Tối thiểu 6 ký tự"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-700 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 rounded-lg text-sm transition-colors shadow-lg"
            >
              Lưu Mật Khẩu Mới
            </button>
          </form>
        )}
      </div>

      {/* Simulated Email Delivery Pop-up (for OTP password recovery) */}
      {simulatedEmailPopup && (
        <div className="bg-slate-950 border-t border-blue-500/30 p-4 font-sans text-xs">
          <div className="flex items-center gap-2 mb-2 text-blue-400 font-bold border-b border-slate-800 pb-1.5">
            <Mail className="w-4 h-4" />
            <span>HỘP THƯ EMAIL ĐẾN (GIẢ LẬP BAN TỔ CHỨC)</span>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded p-2.5 space-y-1">
            <div className="text-[10px] text-slate-400">Người gửi: system@vovinam.vn</div>
            <div className="text-[10px] text-slate-400">Người nhận: {resetEmail}</div>
            <div className="text-slate-200 font-semibold mt-1">Tiêu đề: {simulatedEmailPopup.subject}</div>
            <p className="text-slate-300 mt-1 whitespace-pre-wrap">{simulatedEmailPopup.body}</p>
            <div className="text-center py-2">
              <span className="inline-block bg-slate-950 text-cyan-400 font-mono text-xl tracking-widest font-extrabold border border-cyan-500/30 px-4 py-1.5 rounded animate-bounce">
                {simulatedEmailPopup.code}
              </span>
            </div>
            <div className="text-[9px] text-slate-500 text-center">Mã OTP này được sinh ra ngẫu nhiên bảo mật an toàn cho phiên thử nghiệm hiện tại.</div>
          </div>
        </div>
      )}

      {/* Embedded Face ID Bio Scanner modal */}
      {showFaceIdScanner && (
        <FaceIdScanner
          mode={faceIdScannerMode}
          onScanComplete={handleFaceIdComplete}
          onClose={() => setShowFaceIdScanner(false)}
        />
      )}
    </div>
  );
}
