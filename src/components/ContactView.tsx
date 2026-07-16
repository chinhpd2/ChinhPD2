/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ContactFeedback } from '../types';
import { Mail, Phone, MapPin, Send, HelpCircle, User, Award, Check } from 'lucide-react';

interface ContactViewProps {
  feedbacks: ContactFeedback[];
  onAddFeedback: (fb: ContactFeedback) => void;
  isAdmin: boolean;
}

export default function ContactView({ feedbacks, onAddFeedback, isAdmin }: ContactViewProps) {
  // Form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Đóng góp ý kiến điều lệ giải');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !message) {
      alert('Vui lòng nhập đầy đủ các trường thông tin bắt buộc!');
      return;
    }

    const newFeedback: ContactFeedback = {
      id: `fb-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject,
      message: message.trim(),
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      isRead: false
    };

    onAddFeedback(newFeedback);
    setSuccess(true);
    
    // Reset Form
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Mail className="w-6 h-6 text-blue-500" />
          THÔNG TIN LIÊN HỆ & BAN TỔ CHỨC
        </h2>
        <p className="text-xs text-slate-400 font-sans">Liên lạc trực tiếp bộ phận hỗ trợ kỹ thuật, y tế hoặc gửi phản hồi góp ý về khâu tổ chức</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* BTC CONTACT DIRECTORY CARD */}
        <div className="md:col-span-1 bg-slate-950 border border-slate-850 p-5 rounded-xl space-y-5 shadow-sm">
          <h3 className="font-bold text-slate-200 text-sm border-b border-slate-900 pb-2 flex items-center gap-1.5">
            <Award className="w-4.5 h-4.5 text-yellow-500" />
            ĐƯỜNG DÂY NÓNG BAN TỔ CHỨC
          </h3>

          <div className="space-y-4 text-xs text-slate-300">
            {/* Phone contact */}
            <div className="space-y-1.5">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Tổng đài Sự kiện</div>
              <div className="flex items-center gap-2 text-slate-100 font-semibold">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>024.7300.5588</span>
              </div>
            </div>

            {/* Email contact */}
            <div className="space-y-1.5">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Thư điện tử Văn phòng</div>
              <div className="flex items-center gap-2 text-slate-100 font-semibold">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>vovinam.hl@fpt.edu.vn</span>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Địa điểm thi đấu</div>
              <div className="flex items-start gap-2 text-slate-100 font-semibold">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Nhà Thi Đấu Thể Thao FPTU Hà Nội,<br />
                  Km29 Đại lộ Thăng Long, Thạch Thất, Hà Nội.
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-900 text-[11px] text-slate-500 space-y-1 leading-relaxed">
            <span className="font-bold text-slate-400 block mb-0.5">⚠️ Số Điện thoại Khẩn cấp:</span>
            <div>• Trạm sơ cấp cứu Sân A: <b>Phòng 102 - Nhà Thể Thao</b></div>
            <div>• Hotline Y tế dã chiến: <b>0981.234.567 (Dr. Thắng)</b></div>
          </div>
        </div>

        {/* FEEDBACK SEND FORM (OR VIEW LIST FOR ADMIN) */}
        <div className="md:col-span-2 bg-slate-950 border border-slate-850 p-5 rounded-xl shadow-sm">
          
          {isAdmin ? (
            /* ADMIN VIEW FEEDBACKS LIST */
            <div className="space-y-4">
              <div className="border-b border-slate-900 pb-2">
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wide">
                  Hòm thư góp ý gửi về ban tổ chức ({feedbacks.length})
                </h3>
                <p className="text-[11px] text-slate-400">Các tin nhắn đóng góp ý kiến trực tiếp của người sử dụng và võ sinh</p>
              </div>

              <div className="space-y-3 max-h-[300px] overflow-y-auto">
                {feedbacks.length === 0 ? (
                  <div className="text-slate-500 py-8 text-center italic">Không có tin nhắn góp ý nào.</div>
                ) : (
                  feedbacks.map(f => (
                    <div key={f.id} className="bg-slate-900/60 border border-slate-900 p-3 rounded-lg space-y-2 text-xs">
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-slate-200 flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-blue-400" />
                          {f.fullName} <code className="text-[10px] text-slate-500">({f.email})</code>
                        </span>
                        <span className="text-[10px] text-slate-500">{f.date}</span>
                      </div>
                      <div className="text-cyan-400 font-semibold text-[11px]">Chủ đề: {f.subject}</div>
                      <p className="text-slate-350 italic">"{f.message}"</p>
                      {f.phone && <div className="text-[10px] text-slate-500">SĐT liên hệ lại: <b>{f.phone}</b></div>}
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : (
            /* USER VIEW SEND FEEDBACK FORM */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="border-b border-slate-900 pb-2">
                <h3 className="text-sm font-bold text-slate-200">GỬI PHẢN HỒI / ĐÓNG GÓP Ý KIẾN</h3>
                <p className="text-[11px] text-slate-400">Phản hồi của bạn giúp chúng tôi nâng cao chất lượng vận hành và công tâm trong giải đấu</p>
              </div>

              {success && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3 text-emerald-400 text-xs flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  <span>Gửi góp ý thành công! Xin cảm ơn sự đóng góp của bạn. Ban tổ chức sẽ ghi nhận.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400">Họ và Tên <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="Nguyễn Văn A"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400">Địa chỉ Email <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    required
                    placeholder="dangky@fpt.edu.vn"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400">Số điện thoại</label>
                  <input
                    type="text"
                    placeholder="09..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400">Chủ đề góp ý</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Đóng góp ý kiến điều lệ giải">Đóng góp ý kiến điều lệ giải</option>
                    <option value="Góp ý trọng tài & giám định">Góp ý trọng tài & giám định</option>
                    <option value="Hỗ trợ kỹ thuật phần mềm">Hỗ trợ kỹ thuật phần mềm</option>
                    <option value="Liên hệ hợp tác tài trợ">Liên hệ hợp tác tài trợ</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400">Nội dung tin nhắn <span className="text-red-500">*</span></label>
                <textarea
                  required
                  rows={3}
                  placeholder="Nhập ý kiến đóng góp của bạn về điều lệ, trọng tài hoặc cách thức tổ chức..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2 px-5 rounded-lg flex items-center gap-1 transition-colors shadow-lg"
              >
                <Send className="w-3.5 h-3.5" /> Gửi góp ý ban tổ chức
              </button>
            </form>
          )}

        </div>

      </div>
    </div>
  );
}
