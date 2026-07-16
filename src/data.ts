/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Athlete, Coach, RewardDiscipline, LibraryItem, SupportRequest, ContactFeedback } from './types';

// Seed Athletes (based on the provided FPT Vovinam class roster)
export const initialAthletes: Athlete[] = [
  // Class Nam 55-60kg - Đối kháng
  {
    id: 'vdv-1',
    studentId: 'HE210041',
    name: 'Phạm Lê Đức Anh',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '55-60kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-10'
  },
  {
    id: 'vdv-2',
    studentId: 'HE210142',
    name: 'Nguyễn Phan Gia Phú',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '55-60kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-11'
  },
  {
    id: 'vdv-3',
    studentId: 'HE210231',
    name: 'Nguyễn Đình Tuấn',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '55-60kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-12'
  },
  {
    id: 'vdv-4',
    studentId: 'HE210453',
    name: 'Lưu Nam Khánh',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '55-60kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-12'
  },
  {
    id: 'vdv-5',
    studentId: 'HE210537',
    name: 'Vũ Thành Lâm',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '55-60kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-13'
  },
  {
    id: 'vdv-6',
    studentId: 'HE210640',
    name: 'Lưu Quế Thành Đạt',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '55-60kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-13'
  },
  {
    id: 'vdv-7',
    studentId: 'HE210679',
    name: 'Vương Quốc An',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '55-60kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-14'
  },
  {
    id: 'vdv-8',
    studentId: 'HE210713',
    name: 'Nguyễn Nhật Nguyên',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '55-60kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-15'
  },

  // Class Nữ <50kg - Đối kháng
  {
    id: 'vdv-9',
    studentId: 'HA210097',
    name: 'Trần Hà My',
    gender: 'Nữ',
    birthYear: 2005,
    weightClass: '<50kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-10'
  },
  {
    id: 'vdv-10',
    studentId: 'HA210121',
    name: 'Cao Thùy Linh',
    gender: 'Nữ',
    birthYear: 2005,
    weightClass: '<50kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-10'
  },
  {
    id: 'vdv-11',
    studentId: 'HA210171',
    name: 'Phạm Thu Huyền',
    gender: 'Nữ',
    birthYear: 2005,
    weightClass: '<50kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-11'
  },
  {
    id: 'vdv-12',
    studentId: 'HS210996',
    name: 'Lê Thị Quỳnh Anh',
    gender: 'Nữ',
    birthYear: 2005,
    weightClass: '<50kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-11'
  },
  {
    id: 'vdv-13',
    studentId: 'HS211083',
    name: 'Hoàng Hà Linh',
    gender: 'Nữ',
    birthYear: 2005,
    weightClass: '<50kg',
    club: 'FPTU PC2104.H1',
    content: 'Đối kháng',
    coachName: 'YenNV3',
    status: 'Đã duyệt',
    registeredDate: '2026-06-12'
  },
  {
    id: 'vdv-14',
    studentId: 'HA210056',
    name: 'Lương Nguyễn Như Quỳnh',
    gender: 'Nữ',
    birthYear: 2005,
    weightClass: '<50kg',
    club: 'FPTU PC2108.H1',
    content: 'Đối kháng',
    coachName: 'AnhNTP',
    status: 'Đã duyệt',
    registeredDate: '2026-06-12'
  },
  {
    id: 'vdv-15',
    studentId: 'HE211101',
    name: 'Nguyễn Thị Thúy Dương',
    gender: 'Nữ',
    birthYear: 2005,
    weightClass: '<50kg',
    club: 'FPTU PC2108.H1',
    content: 'Đối kháng',
    coachName: 'AnhNTP',
    status: 'Đã duyệt',
    registeredDate: '2026-06-13'
  },
  {
    id: 'vdv-16',
    studentId: 'HA210118',
    name: 'Kiều Thị Hồng',
    gender: 'Nữ',
    birthYear: 2005,
    weightClass: '<50kg',
    club: 'FPTU PC2109.H1',
    content: 'Đối kháng',
    coachName: 'NamDH26',
    status: 'Đã duyệt',
    registeredDate: '2026-06-14'
  },

  // Other Weight Classes and categories (Hội diễn)
  {
    id: 'vdv-17',
    studentId: 'HE210330',
    name: 'Nguyễn Tùng Dương',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '50-55kg',
    club: 'FPTU PC2109.H1',
    content: 'Đối kháng',
    coachName: 'NamDH26',
    status: 'Chờ duyệt',
    registeredDate: '2026-06-14'
  },
  {
    id: 'vdv-18',
    studentId: 'HE210384',
    name: 'Vũ Quốc Việt',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '50-55kg',
    club: 'FPTU PC2109.H1',
    content: 'Đối kháng',
    coachName: 'NamDH26',
    status: 'Chờ duyệt',
    registeredDate: '2026-06-15'
  },
  {
    id: 'vdv-19',
    studentId: 'HE211300',
    name: 'Dương Hà Đông',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '60-65kg',
    club: 'FPTU PC2110.H1',
    content: 'Hội diễn (Quyền)',
    coachName: 'QuanT2',
    status: 'Đã duyệt',
    registeredDate: '2026-06-15',
    goldCount: 1
  },
  {
    id: 'vdv-20',
    studentId: 'HS210209',
    name: 'Nguyễn Thị Thảo Trang',
    gender: 'Nữ',
    birthYear: 2005,
    weightClass: '50-55kg',
    club: 'FPTU PC2110.H1',
    content: 'Hội diễn (Quyền)',
    coachName: 'QuanT2',
    status: 'Đã duyệt',
    registeredDate: '2026-06-16',
    silverCount: 1
  },
  {
    id: 'vdv-21',
    studentId: 'HA210096',
    name: 'Nguyễn Thị Ngọc Yến',
    gender: 'Nữ',
    birthYear: 2005,
    weightClass: '50-55kg',
    club: 'FPTU PC2111.H1',
    content: 'Hội diễn (Quyền)',
    coachName: 'VuPT18',
    status: 'Đã duyệt',
    registeredDate: '2026-06-16',
    bronzeCount: 1
  },
  {
    id: 'vdv-22',
    studentId: 'HE210022',
    name: 'Bạch Long Vỹ',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '>65kg',
    club: 'FPTU PC2112.H1',
    content: 'Đối kháng',
    coachName: 'AnhNTP',
    status: 'Đã duyệt',
    registeredDate: '2026-06-17',
    goldCount: 1
  },
  {
    id: 'vdv-23',
    studentId: 'HE210143',
    name: 'Lê Bách Hoàng Lâm',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '>65kg',
    club: 'FPTU PC2112.H1',
    content: 'Đối kháng',
    coachName: 'AnhNTP',
    status: 'Đã duyệt',
    registeredDate: '2026-06-17',
    silverCount: 1
  },
  {
    id: 'vdv-24',
    studentId: 'HE210021',
    name: 'Nguyễn Tiến Trung',
    gender: 'Nam',
    birthYear: 2005,
    weightClass: '>65kg',
    club: 'FPTU PC2111.H1',
    content: 'Đối kháng',
    coachName: 'VuPT18',
    status: 'Đã duyệt',
    registeredDate: '2026-06-18',
    bronzeCount: 1
  },
  {
    id: 'vdv-25',
    studentId: 'HS211344',
    name: 'Nguyễn Yến Nhi',
    gender: 'Nữ',
    birthYear: 2005,
    weightClass: '50-55kg',
    club: 'FPTU PC2134.H1',
    content: 'Đối kháng',
    coachName: 'AnhNTP',
    status: 'Bị từ chối',
    registeredDate: '2026-06-18'
  }
];

// Seed Coaches (HLV)
export const initialCoaches: Coach[] = [
  {
    id: 'hlv-1',
    name: 'Nguyễn Văn Yên',
    code: 'YenNV3',
    gender: 'Nam',
    beltLevel: 'Hồng đai Nhị cấp',
    unit: 'Bộ môn Giáo dục thể chất - FPTU Hà Nội',
    email: 'yennv3@fpt.edu.vn',
    phone: '0987654321',
    specialty: 'Đối kháng & Võ thuật tự vệ'
  },
  {
    id: 'hlv-2',
    name: 'Nguyễn Thị Phương Anh',
    code: 'AnhNTP',
    gender: 'Nữ',
    beltLevel: 'Hồng đai Nhất cấp',
    unit: 'Bộ môn Giáo dục thể chất - FPTU Hà Nội',
    email: 'anhntp@fpt.edu.vn',
    phone: '0912345678',
    specialty: 'Hội diễn Quyền pháp & Song luyện'
  },
  {
    id: 'hlv-3',
    name: 'Dương Hoài Nam',
    code: 'NamDH26',
    gender: 'Nam',
    beltLevel: 'Hoàng đai Tam cấp',
    unit: 'Bộ môn Giáo dục thể chất - FPTU Hà Nội',
    email: 'namdh26@fpt.edu.vn',
    phone: '0903334445',
    specialty: 'Đối kháng & Trọng tài Quốc gia'
  },
  {
    id: 'hlv-4',
    name: 'Tạ Văn Quân',
    code: 'QuanT2',
    gender: 'Nam',
    beltLevel: 'Hoàng đai Tam cấp',
    unit: 'Bộ môn Giáo dục thể chất - FPTU Hà Nội',
    email: 'quant2@fpt.edu.vn',
    phone: '0966777888',
    specialty: 'Nhập môn quyền & Đao pháp'
  },
  {
    id: 'hlv-5',
    name: 'Phan Thanh Vũ',
    code: 'VuPT18',
    gender: 'Nam',
    beltLevel: 'Hoàng đai Nhị cấp',
    unit: 'Bộ môn Giáo dục thể chất - FPTU Hà Nội',
    email: 'vupt18@fpt.edu.vn',
    phone: '0944555666',
    specialty: 'Thể lực chung & Tự vệ nữ'
  },
  {
    id: 'hlv-6',
    name: 'Phạm Duy Chinh',
    code: 'ChinhPD2',
    gender: 'Nam',
    beltLevel: 'Hồng đai Nhất cấp',
    unit: 'Bộ môn Giáo dục thể chất - FPTU Hà Nội',
    email: 'chinhpd2@fpt.edu.vn',
    phone: '0919223344',
    specialty: 'Nghiên cứu võ học & Hội diễn Quốc tế'
  },
  {
    id: 'hlv-7',
    name: 'Phan Thanh Lập',
    code: 'LapPT',
    gender: 'Nam',
    beltLevel: 'Hoàng đai Nhị cấp',
    unit: 'Bộ môn Giáo dục thể chất - FPTU Hà Nội',
    email: 'lappt@fpt.edu.vn',
    phone: '0988999111',
    specialty: 'Đòn chân tấn công & Khóa gỡ'
  }
];

// Seed Rewards & Disciplines (Khen thưởng kỷ luật)
export const initialRewardsDisciplines: RewardDiscipline[] = [
  {
    id: 'kd-1',
    type: 'Khen thưởng',
    targetName: 'Bạch Long Vỹ',
    targetRole: 'VĐV',
    title: 'Huy chương Vàng đối kháng hạng cân >65kg',
    reason: 'Đạt thành tích xuất sắc nhất trong loạt trận chung kết hạng cân trên 65kg',
    decisionNumber: 'QĐ-88/BTC-HL',
    issuedBy: 'Ban Tổ chức giải FPTU',
    date: '2026-07-14'
  },
  {
    id: 'kd-2',
    type: 'Khen thưởng',
    targetName: 'HLV Nguyễn Thị Phương Anh',
    targetRole: 'HLV',
    title: 'HLV Xuất sắc nhất giải đấu Vovinam 2026',
    reason: 'Dẫn dắt các VĐV đạt tổng cộng 5 Huy chương Vàng, 3 Huy chương Bạc',
    decisionNumber: 'QĐ-89/BTC-HL',
    issuedBy: 'Ban Tổ chức giải FPTU',
    date: '2026-07-15'
  },
  {
    id: 'kd-3',
    type: 'Kỷ luật',
    targetName: 'Đội tuyển PC2134.H1',
    targetRole: 'Đoàn thi đấu',
    title: 'Cảnh cáo tập thể do vi phạm nội quy giờ giấc thi đấu',
    reason: 'Tập trung trễ giờ thi đấu vòng loại làm ảnh hưởng tiến độ của Ban Tổ chức',
    decisionNumber: 'KL-02/BTC-HL',
    issuedBy: 'Hội đồng Trọng tài và Kỷ luật',
    date: '2026-07-12'
  },
  {
    id: 'kd-4',
    type: 'Kỷ luật',
    targetName: 'Trọng tài Nguyễn Duy Minh',
    targetRole: 'Trọng tài',
    title: 'Đình chỉ công tác trọng tài 2 trận đấu',
    reason: 'Có sai sót trong việc ghi chép điểm thi lý thuyết của thí sinh lớp PC2108',
    decisionNumber: 'KL-03/BTC-HL',
    issuedBy: 'Trưởng Ban Trọng tài',
    date: '2026-07-13'
  }
];

// Seed Library Items (Vovinam Techniques)
export const initialLibrary: LibraryItem[] = [
  {
    id: 'lib-1',
    title: 'Lịch sử Vovinam - Việt Võ Đạo',
    category: 'Lịch sử',
    description: 'Vovinam được sáng lập bởi Cố võ sư sáng tổ Nguyễn Lộc vào năm 1938 tại Hà Nội.',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60',
    contentMarkdown: `Vovinam (tên đầy đủ: Vovinam - Việt Võ Đạo) là bộ môn võ thuật Việt Nam, được phát triển dựa trên nền tảng võ thuật cổ truyền Việt Nam kết hợp tinh hoa các môn võ khác trên thế giới.

**1. Người sáng lập:**
Cố Võ sư Sáng tổ Nguyễn Lộc (1912 - 1960). Ông quê ở hữu bang, Thạch Thất, Sơn Tây (nay là Hà Nội). Ông đã nghiên cứu và hoàn thiện hệ thống Vovinam với tôn chỉ "Cách mạng tâm thân" để khơi dậy tinh thần yêu nước trong thanh niên.

**2. Nguyên lý hoạt động:**
Cương Nhu Phối Triển - tức là kết hợp hài hòa giữa sự cứng rắn (Cương) và sự mềm mại (Nhu). Giúp võ sinh linh hoạt trong chiến đấu lẫn ứng xử cuộc sống.

**3. Kỳ hiệu Vovinam:**
Kỳ hiệu hình chữ nhật, nền màu xanh lục biểu thị cho hy vọng, vòng tròn âm dương ở giữa tượng trưng cho sự vận động không ngừng của vũ trụ.`
  },
  {
    id: 'lib-2',
    title: 'Hệ thống 21 Đòn Chân Tấn Công',
    category: 'Đòn chân tấn công',
    description: 'Đặc sản nổi tiếng nhất của Vovinam, thể hiện sự dũng mãnh, bất ngờ và bay lượn đẹp mắt.',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=60',
    contentMarkdown: `Hệ thống đòn chân tấn công (còn gọi là đòn bay kẹp cổ) gồm 21 đòn từ đơn giản đến phức tạp.

**Phân loại:**
- **Nhóm đòn thấp (Đòn 1 đến 5):** Tấn công vào gót chân, bắp chân, khớp gối đối phương để làm ngã đối thủ.
- **Nhóm đòn trung (Đòn 6 đến 12):** Tấn công vùng hông, sườn, ngực của đối thủ khi họ sơ hở.
- **Nhóm đòn cao (Đòn 13 đến 21):** Bay nhảy nhảy kẹp cổ đối thủ, dùng lực quán tính xoay người quật ngã đối phương xuống đất.

**Kỹ thuật quan trọng:**
1. Khả năng bật cao và tính toán khoảng cách cự ly.
2. Điểm tiếp xúc chính xác (má đùi, cổ đối thủ).
3. Tiếp đất an toàn bằng cách lăn tròn giảm chấn thương.`
  },
  {
    id: 'lib-3',
    title: 'Tự Vệ Nữ Giới - Khóa Gỡ Cơ Bản',
    category: 'Tự vệ',
    description: 'Các kỹ năng khóa gỡ bóp cổ, nắm tóc, ôm vai giúp nữ giới thoát hiểm hiệu quả.',
    imageUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=500&auto=format&fit=crop&q=60',
    contentMarkdown: `Khoá gỡ tự vệ là nhóm kỹ thuật thiết thực nhất cho đời sống thường nhật.

**Nguyên lý:**
Dùng đòn bẩy và tấn công vào các huyệt đạo hiểm yếu của đối phương như mắt, hạ bộ, cổ họng, khớp ngón tay.

**Kỹ thuật thoát hiểm khi bị ôm từ phía sau:**
1. **Hạ trọng tâm:** Trùng gối gạt tấn để đối phương khó nhấc bổng lên.
2. **Tấn công hạ bộ:** Dùng gót chân thúc mạnh vào hạ bộ hoặc mu bàn chân đối phương.
3. **Thoát khóa:** Xoay người bẻ khớp ngón tay út của kẻ tấn công để nới lỏng vòng ôm.`
  }
];

// Seed Support Requests
export const initialSupportRequests: SupportRequest[] = [
  {
    id: 'req-1',
    userId: 'user-1',
    userEmail: 'chinhpd2@fpt.edu.vn',
    serviceType: 'Y tế',
    title: 'Yêu cầu túi chườm đá và băng cá nhân',
    description: 'VĐV Phạm Lê Đức Anh bị chấn thương nhẹ ở vùng cổ chân sau trận đấu tập chiều nay, cần dụng cụ sơ cứu gấp tại phòng y tế Sân A.',
    status: 'Đã hoàn thành',
    date: '2026-07-15 14:00',
    reply: 'Phòng y tế đã cấp phát túi chườm đá và băng cá nhân cho HLV YenNV3 lúc 14:15.'
  },
  {
    id: 'req-2',
    userId: 'user-1',
    userEmail: 'chinhpd2@fpt.edu.vn',
    serviceType: 'Dụng cụ',
    title: 'Mượn thêm găng tay và giáp bảo hộ ngực',
    description: 'Đoàn lớp PC2104 đăng ký mượn 2 cặp găng tay thi đấu đối kháng và 2 bộ giáp ngực phục vụ cho nội dung đấu đối kháng sáng mai.',
    status: 'Đang xử lý',
    date: '2026-07-15 15:30',
    reply: 'Kho dụng cụ đang chuẩn bị, vui lòng cử đại diện đến nhận trước 17:00 hôm nay.'
  }
];

// Seed Contact Messages
export const initialFeedbacks: ContactFeedback[] = [
  {
    id: 'fb-1',
    fullName: 'Lê Hoàng Minh',
    email: 'minhlh@gmail.com',
    phone: '0981112223',
    subject: 'Góp ý về thời gian bốc thăm chia bảng',
    message: 'Tôi kiến nghị Ban tổ chức nên công bố biên bản bốc thăm sớm hơn 2 ngày để các đoàn có thời gian chuẩn bị chiến thuật chu đáo hơn.',
    date: '2026-07-14 09:00',
    isRead: false
  }
];
