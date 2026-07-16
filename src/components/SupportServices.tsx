/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SupportRequest, User } from '../types';
import { HelpCircle, HeartPulse, ShieldAlert, ShoppingBag, Truck, Hotel, Plus, Send, RefreshCw, X, Check } from 'lucide-react';

interface SupportServicesProps {
  requests: SupportRequest[];
  onAddRequest: (req: SupportRequest) => void;
  onUpdateRequestStatus: (id: string, status: any, reply?: string) => void;
  currentUser: User | null;
  isAdmin: boolean;
}

export default function SupportServices({
  requests,
  onAddRequest,
  onUpdateRequestStatus,
  currentUser,
  isAdmin
}: SupportServicesProps) {
  const [showForm, setShowForm] = useState(false);
  const [serviceType, setServiceType] = useState<'Y tế' | 'Dụng cụ' | 'Di chuyển' | 'Lưu trú' | 'Khác'>('Y tế');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // Admin processing state
  const [processingReqId, setProcessingReqId] = useState<string | null>(null);
  const [adminReply, setAdminReply] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) {
      alert('Vui lòng nhập tiêu đề và nội dung yêu cầu!');
      return;
    }

    const newRequest: SupportRequest = {
      id: `req-${Date.now()}`,
      userId: currentUser?.id || 'guest',
      userEmail: currentUser?.email || 'guest@vovinam.vn',
      serviceType,
      title,
      description,
      status: 'Mới tiếp nhận',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    onAddRequest(newRequest);
    alert('Yêu cầu hỗ trợ của bạn đã được gửi thành công! Ban Điều Hành đang kiểm tra.');
    
    // Reset Form
    setTitle('');
    setDescription('');
    setShowForm(false);
  };

  const handleAdminReplySubmit = (reqId: string) => {
    if (!adminReply.trim()) {
      alert('Vui lòng nhập nội dung phản hồi!');
      return;
    }
    onUpdateRequestStatus(reqId, 'Đã hoàn thành', adminReply);
    setAdminReply('');
    setProcessingReqId(null);
    alert('Đã gửi phản hồi và cập nhật trạng thái Hoàn Thành dịch vụ!');
  };

  const serviceIcons = {
    'Y tế': <HeartPulse className="w-5 h-5 text-red-500" />,
    'Dụng cụ': <ShoppingBag className="w-5 h-5 text-cyan-500" />,
    'Di chuyển': <Truck className="w-5 h-5 text-blue-500" />,
    'Lưu trú': <Hotel className="w-5 h-5 text-yellow-500" />,
    'Khác': <HelpCircle className="w-5 h-5 text-slate-500" />
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <HeartPulse className="w-6 h-6 text-red-500" />
            TRUNG TÂM DỊCH VỤ HỖ TRỢ ĐOÀN ĐẤU
          </h2>
          <p className="text-xs text-slate-400">Yêu cầu xe đưa đón, trợ giúp y tế khẩn cấp, mượn giáp mũ thi đấu hoặc đặt phòng lưu trú cho các đoàn tỉnh xa</p>
        </div>

        {currentUser && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2 px-3 rounded-lg flex items-center gap-1.5 transition-all shadow-md"
          >
            {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            Gửi yêu cầu dịch vụ
          </button>
        )}
      </div>

      {/* REQUEST FORM (Collapsible) */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-slate-950 border border-blue-500/20 p-5 rounded-xl space-y-4 shadow-xl">
          <div className="border-b border-slate-900 pb-2">
            <h3 className="text-sm font-bold text-slate-200">PHIẾU YÊU CẦU DỊCH VỤ HỖ TRỢ</h3>
            <p className="text-[11px] text-slate-400">Vui lòng mô tả chi tiết địa điểm và thời gian cần trợ giúp để Ban hậu cần điều phối kịp thời</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">Hạng mục cần hỗ trợ</label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value as any)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="Y tế">Y tế sơ cứu (Băng gạc, đá chườm, bác sĩ sân đấu)</option>
                <option value="Dụng cụ">Dụng cụ tập luyện (Mượn giáp mũ, kiếm gỗ, đao gỗ)</option>
                <option value="Di chuyển">Di chuyển (Đăng ký xe bus FPT đón đưa)</option>
                <option value="Lưu trú">Lưu trú (Đặt phòng ký túc xá FPTU Hòa Lạc)</option>
                <option value="Khác">Hạng mục khác (Sân bãi, nước uống, v.v.)</option>
              </select>
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-semibold text-slate-400">Tiêu đề yêu cầu ngắn gọn</label>
              <input
                type="text"
                required
                placeholder="Yêu cầu xe bus đưa đón đoàn Hà Tĩnh..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-400">Mô tả nội dung chi tiết</label>
            <textarea
              required
              rows={3}
              placeholder="Nêu rõ thời gian, địa điểm, số lượng võ sinh cần hỗ trợ..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-900">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs px-4 py-2 rounded-lg"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-2 rounded-lg shadow-lg"
            >
              Gửi Yêu Cầu
            </button>
          </div>
        </form>
      )}

      {/* RENDER LIST OF TICKETS */}
      <div className="space-y-4">
        {requests.length === 0 ? (
          <div className="bg-slate-950 border border-slate-850 p-12 text-center rounded-xl text-slate-500 text-xs italic">
            Chưa có phiếu yêu cầu hỗ trợ nào được khởi tạo trong phiên hiện tại!
          </div>
        ) : (
          requests.map((r) => {
            const statusColors = {
              'Mới tiếp nhận': 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20',
              'Đang xử lý': 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 animate-pulse',
              'Đã hoàn thành': 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
              'Bị từ chối': 'bg-red-500/10 text-red-400 border border-red-500/20'
            }[r.status];

            return (
              <div key={r.id} className="bg-slate-950 border border-slate-850 rounded-xl p-4 space-y-3.5 hover:border-slate-800 transition-all shadow-sm">
                
                {/* Title and stats bar */}
                <div className="flex flex-wrap justify-between items-start gap-2 border-b border-slate-900 pb-2.5">
                  <div className="flex items-center gap-2">
                    {serviceIcons[r.serviceType]}
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{r.serviceType}</span>
                    <span className="text-slate-600">•</span>
                    <h3 className="font-bold text-slate-200 text-sm">{r.title}</h3>
                  </div>

                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusColors}`}>
                    {r.status}
                  </span>
                </div>

                {/* Body details */}
                <div className="space-y-2 text-xs text-slate-300">
                  <p className="bg-slate-900/30 p-2.5 rounded border border-slate-900 italic text-slate-400 leading-relaxed">
                    "{r.description}"
                  </p>
                  <div className="text-[10px] text-slate-500 flex justify-between">
                    <span>Người yêu cầu: <b>{r.userEmail}</b></span>
                    <span>Khởi tạo lúc: {r.date}</span>
                  </div>
                </div>

                {/* Reply section */}
                {r.reply && (
                  <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-3 text-xs space-y-1">
                    <div className="font-bold text-emerald-400 flex items-center gap-1">
                      <Check className="w-4 h-4" /> Phản hồi từ Ban Hậu Cần Vovinam FPTU:
                    </div>
                    <p className="text-slate-300 font-sans italic">"{r.reply}"</p>
                  </div>
                )}

                {/* Admin handling Controls */}
                {isAdmin && !r.reply && (
                  <div className="border-t border-slate-900/60 pt-3 flex flex-col md:flex-row justify-end items-end gap-2 text-xs">
                    {processingReqId === r.id ? (
                      <div className="w-full space-y-2">
                        <textarea
                          rows={2}
                          placeholder="Nhập nội dung trả lời/ xử lý..."
                          value={adminReply}
                          onChange={(e) => setAdminReply(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg py-1.5 px-3 text-xs text-slate-200 focus:outline-none"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setProcessingReqId(null)}
                            className="bg-slate-800 text-slate-400 px-3 py-1 rounded"
                          >
                            Hủy
                          </button>
                          <button
                            onClick={() => handleAdminReplySubmit(r.id)}
                            className="bg-blue-600 text-white font-semibold px-4 py-1 rounded flex items-center gap-1"
                          >
                            <Send className="w-3.5 h-3.5" /> Gửi phản hồi
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            onUpdateRequestStatus(r.id, 'Đang xử lý');
                            alert('Đã cập nhật trạng thái yêu cầu sang: ĐANG XỬ LÝ!');
                          }}
                          className="bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 font-semibold px-3 py-1.5 rounded transition-colors"
                        >
                          Đang xử lý ↩
                        </button>
                        <button
                          onClick={() => setProcessingReqId(r.id)}
                          className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-3 py-1.5 rounded flex items-center gap-1 transition-colors"
                        >
                          <Send className="w-3.5 h-3.5" /> Phản hồi Hoàn thành
                        </button>
                      </div>
                    )}
                  </div>
                )}

              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
