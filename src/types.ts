/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  password?: string;
  avatarUrl?: string;
  registeredAt: string;
}

export interface Athlete {
  id: string;
  studentId: string; // MSSV
  name: string;
  gender: 'Nam' | 'Nữ';
  birthYear: number;
  weightClass: string; // e.g. <50kg, 50-55kg, 55-60kg, 60-65kg, >65kg
  club: string; // Lớp / Đơn vị (e.g., PC2104.H1)
  content: 'Đối kháng' | 'Hội diễn (Quyền)';
  coachName: string; // HLV dạy (e.g., YenNV3)
  status: 'Chờ duyệt' | 'Đã duyệt' | 'Bị từ chối';
  registeredDate: string;
  goldCount?: number;
  silverCount?: number;
  bronzeCount?: number;
  avatarUrl?: string;
  currentWeight?: number;
  weightHistory?: { date: string; weight: number; status: 'Hợp lệ' | 'Quá cân' | 'Thiếu cân'; note?: string }[];
}

export interface Coach {
  id: string;
  name: string;
  code: string; // HLV code (e.g., YenNV3)
  gender: 'Nam' | 'Nữ';
  beltLevel: string; // Cấp đai: Hoàng đai, Chuẩn hồng đai, Hồng đai, v.v.
  unit: string; // Đơn vị: FPTU Hà Nội
  email: string;
  phone: string;
  specialty: string; // Chuyên môn: Quyền pháp, Đối kháng
}

export interface Match {
  id: string;
  weightClass: string;
  gender: 'Nam' | 'Nữ';
  round: string; // e.g. Vòng 1/8, Tứ kết, Bán kết, Chung kết
  athlete1: Athlete | null; // null if bye/TBA
  athlete2: Athlete | null;
  score1?: number;
  score2?: number;
  winnerId?: string;
  status: 'Chưa diễn ra' | 'Đang thi đấu' | 'Đã kết thúc';
  scheduledTime: string;
  ring: string; // Sân thi đấu: Sân A, Sân B
  notes?: string;
}

export interface BracketNode {
  id: string;
  roundName: string;
  match: Match;
  nextMatchId?: string;
}

export interface RewardDiscipline {
  id: string;
  type: 'Khen thưởng' | 'Kỷ luật';
  targetName: string; // Tên cá nhân/tập thể nhận
  targetRole: 'VĐV' | 'HLV' | 'Trọng tài' | 'Đoàn thi đấu';
  title: string; // Tiêu đề quyết định
  reason: string; // Lý do
  decisionNumber: string; // Số quyết định: e.g. QĐ-124/BTC
  issuedBy: string; // Người/Đơn vị ban hành
  date: string;
}

export interface LibraryItem {
  id: string;
  title: string;
  category: 'Kỹ thuật cơ bản' | 'Quyền pháp' | 'Đòn chân tấn công' | 'Tự vệ' | 'Lịch sử';
  description: string;
  imageUrl?: string;
  videoUrl?: string;
  contentMarkdown: string;
}

export interface SupportRequest {
  id: string;
  userId: string;
  userEmail: string;
  serviceType: 'Y tế' | 'Dụng cụ' | 'Di chuyển' | 'Lưu trú' | 'Khác';
  title: string;
  description: string;
  status: 'Mới tiếp nhận' | 'Đang xử lý' | 'Đã hoàn thành' | 'Bị từ chối';
  date: string;
  reply?: string;
}

export interface ContactFeedback {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  isRead: boolean;
}
