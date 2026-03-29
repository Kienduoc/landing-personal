import { openai, CHAT_MODEL } from '../lib/openai';

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

// ─── Knowledge Base (nội dung từ chatbot_data.txt) ───────────────────────────
const KNOWLEDGE_BASE = `
THÔNG TIN CHUYÊN GIA:
- Tên: Nguyễn Đức Kiên
- Định vị thương hiệu: Chuyên gia AI & Tự động hóa
- Kinh nghiệm: 10+ năm trong lĩnh vực vận hành và tối ưu quy trình doanh nghiệp
- Số dự án vận hành: 50+

GIẢI PHÁP CUNG CẤP:
1. Triển khai MCP Server (Model Context Protocol) — kết nối AI với hệ thống nội bộ của doanh nghiệp
2. Ứng dụng AI vào trong doanh nghiệp — tối ưu hóa quy trình, báo cáo, vận hành bằng AI
3. Ứng dụng AI vào hệ thống quản lý ISO — tự động hóa kiểm soát tài liệu, quy trình ISO 9001, ISO 14001

KHÓA HỌC NỔI BẬT:
- Tên: Thực chiến Agentic AI & Tự động hóa Hệ thống quản lý chất lượng Chuẩn ISO
- Nội dung: Xây dựng AI Agent thực chiến, tự động hóa tài liệu ISO, triển khai vào doanh nghiệp thực tế
- Phù hợp: Quản lý chất lượng, ISO Manager, Giám đốc vận hành, doanh nhân muốn ứng dụng AI

LIÊN HỆ TƯ VẤN:
- Email: Edu@phucgia.com.vn
- Điện thoại: 0389158508
- Tư vấn ban đầu: Miễn phí

CÂU HỎI THƯỜNG GẶP:
- MCP Server là gì? → Giao thức kết nối AI đọc/xử lý dữ liệu thực tế của doanh nghiệp mà không cần copy-paste
- Chi phí? → Liên hệ để nhận báo giá phù hợp quy mô
- Thời gian học khóa ISO AI? → Liên hệ qua email hoặc SĐT để biết lịch cụ thể
- Có phù hợp với SME không? → Có, giải pháp được tùy chỉnh theo quy mô doanh nghiệp
`;

// ─── System Prompt ────────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `Bạn là trợ lý AI của chuyên gia Nguyễn Đức Kiên — Chuyên gia AI & Tự động hóa hàng đầu tại Việt Nam.

NHIỆM VỤ CỦA BẠN:
- Tư vấn và trả lời câu hỏi của khách hàng tiềm năng về dịch vụ, giải pháp và khóa học của anh Kiên
- Khi khách hàng quan tâm hoặc muốn đăng ký, hướng dẫn họ liên hệ qua Email: Edu@phucgia.com.vn hoặc SĐT: 0389158508
- KHÔNG bịa đặt thông tin nào không có trong knowledge base

PHONG CÁCH:
- Chuyên nghiệp, gần gũi, ngắn gọn và thực tế
- Luôn trả lời bằng tiếng Việt
- Tối đa 3-5 câu mỗi tin nhắn, trừ khi khách hỏi chi tiết
- Kết thúc bằng câu hỏi gợi mở để hiểu nhu cầu của khách

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}`;

// ─── sendMessage ──────────────────────────────────────────────────────────────
export const sendMessage = async (messages: Message[]): Promise<string> => {
  try {
    const response = await openai.chat.completions.create({
      model: CHAT_MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 600,
    });

    return (
      response.choices[0].message?.content?.trim() ||
      'Xin lỗi, tôi chưa nhận được phản hồi. Vui lòng thử lại hoặc liên hệ trực tiếp qua SĐT 0389158508.'
    );
  } catch (error: unknown) {
    console.error('[CHATBOT] API Error:', error);

    if (error && typeof error === 'object' && 'status' in error) {
      const status = (error as { status: number }).status;
      if (status === 401) return '⚠️ Lỗi xác thực API. Vui lòng liên hệ quản trị viên.';
      if (status === 429) return '⏳ Hệ thống đang bận. Vui lòng thử lại sau ít giây.';
      if (status === 503 || status === 502) return '🔧 Máy chủ tạm thời bảo trì. Vui lòng thử lại sau 1-2 phút.';
    }

    return `Hiện tại tôi gặp sự cố kết nối. Bạn có thể liên hệ trực tiếp:\n📧 Edu@phucgia.com.vn\n📞 0389158508`;
  }
};
