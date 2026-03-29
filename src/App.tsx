import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  LineChart,
  Bot,
  ArrowRight,
  Menu,
  X,
  Mail,
  Phone,
  BrainCircuit,
  Workflow,
  Globe,
  Linkedin,
} from 'lucide-react';
import Chatbot from './components/Chatbot';

// ─── NAVBAR ──────────────────────────────────────────────────────────────────

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Trang chủ', href: '#home' },
    { name: 'Giới thiệu', href: '#about' },
    { name: 'Dịch vụ', href: '#services' },
    { name: 'Dự án', href: '#portfolio' },
    { name: 'Liên hệ', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0a0f13]/95 backdrop-blur-xl py-3 shadow-lg shadow-black/20' : 'bg-transparent py-6'
    }`}>
      <div className="container flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-lg font-black tracking-tight text-[#50C878] font-headline uppercase"
        >
          ARCHITECT.AI
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
          <a href="#contact">
            <button className="btn-primary text-xs py-2.5 px-5">NHẬN TƯ VẤN</button>
          </a>
        </div>

        <button className="md:hidden text-white p-1" onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 w-full bg-[#0f1418]/98 backdrop-blur-xl border-t border-white/5 px-6 py-8 flex flex-col space-y-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-bold uppercase tracking-widest text-[#a8abb1] hover:text-white transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsOpen(false)}>
              <button className="btn-primary w-full mt-2">NHẬN TƯ VẤN MIỄN PHÍ</button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ─── HERO ────────────────────────────────────────────────────────────────────

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f13] via-[#0f1418] to-[#0a0f13]" />
    <div className="absolute top-1/4 -left-40 w-96 h-96 bg-[#50C878]/5 blur-[140px] rounded-full pointer-events-none" />
    <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-[#ac89ff]/5 blur-[140px] rounded-full pointer-events-none" />

    <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-24 pb-20">
      {/* Left */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 mb-8 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03]">
          <div className="intelligence-pulse pulse-animation flex-shrink-0" />
          <span className="font-label text-[11px] tracking-[0.15em] text-[#a8abb1] uppercase">
            Chuyên gia AI & Tự động hóa
          </span>
        </div>

        <h1 className="section-heading text-5xl lg:text-6xl xl:text-7xl mb-8">
          Tối Ưu<br />
          <span className="text-gradient">Doanh Nghiệp</span><br />
          Với <span className="text-[#50C878]">AI.</span>
        </h1>

        <p className="text-[#a8abb1] text-base leading-7 mb-10 max-w-md">
          Triển khai AI vào vận hành doanh nghiệp — từ tự động hóa quy trình đến tích hợp hệ thống ISO thông minh.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-14">
          <a href="#contact">
            <button className="btn-primary flex items-center justify-center gap-2 px-8 w-full sm:w-auto">
              TƯ VẤN MIỄN PHÍ <ArrowRight size={16} />
            </button>
          </a>
          <a href="#services">
            <button className="btn-outline w-full sm:w-auto">XEM DỊCH VỤ</button>
          </a>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-10 pt-8 border-t border-white/5">
          {[
            { num: '10+', label: 'Năm kinh nghiệm' },
            { num: '50+', label: 'Dự án triển khai' },
            { num: '98%', label: 'Hiệu suất cải thiện', green: true },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-10">
              {i > 0 && <div className="w-px h-8 bg-white/10 -ml-5" />}
              <div>
                <div className={`text-2xl font-black tracking-tight ${s.green ? 'text-[#50C878]' : 'text-white'}`}>{s.num}</div>
                <div className="text-[11px] text-[#a8abb1] tracking-wider uppercase mt-0.5">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Right — photo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative hidden lg:block"
      >
        <div className="aspect-[3/4] rounded-3xl overflow-hidden glass-panel p-1.5 glow-border">
          <img
            src="/assets/hero.png"
            alt="Nguyễn Đức Kiên — Chuyên gia AI"
            className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0a0f13]/90 to-transparent rounded-b-2xl" />
        </div>

        {/* Phone tag */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute -bottom-6 left-4 glass-panel px-6 py-4 rounded-2xl border-l-4 border-[#50C878]"
        >
          <div className="text-[10px] font-black uppercase tracking-widest text-[#50C878] mb-1">Tư vấn trực tiếp</div>
          <div className="text-base font-bold text-white">0389 158 508</div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

// ─── ABOUT ───────────────────────────────────────────────────────────────────

const About = () => (
  <section id="about" className="py-32 bg-[#0f1418] relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/3 h-full bg-[#50C878]/[0.015] -skew-x-12 translate-x-10 pointer-events-none" />
    <div className="container grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      {/* Left */}
      <div>
        <p className="text-[#50C878] uppercase tracking-[0.35em] text-xs font-black mb-5">KIẾN TRÚC SƯ // ARCHITECT</p>
        <h2 className="section-heading text-4xl lg:text-5xl mb-8">
          Một Thập Kỷ<br />Vận Hành{' '}
          <span className="text-outline">Xuất Sắc.</span>
        </h2>
        <p className="text-[#a8abb1] text-base leading-8 mb-10 border-l-2 border-[#50C878] pl-5">
          Từ tối ưu quy trình thủ công cho tập đoàn lớn, đến triển khai hệ sinh thái AI toàn diện — tích hợp MCP Server và tự động hóa hệ thống ISO quốc tế.
        </p>
        <a href="#contact">
          <button className="btn-primary flex items-center gap-2 px-7">
            ĐẶT LỊCH TƯ VẤN <ArrowRight size={15} />
          </button>
        </a>
      </div>

      {/* Right — 2 cards only */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {[
          {
            icon: <Terminal size={22} className="text-[#ac89ff]" />,
            title: 'Chuyển Đổi Hệ Thống',
            desc: 'Kiến trúc doanh nghiệp sang mô hình ưu tiên AI.',
          },
          {
            icon: <LineChart size={22} className="text-[#50C878]" />,
            title: 'Kiểm Tra Hiệu Suất',
            desc: 'Xác định và loại bỏ nút thắt cổ chai bằng dữ liệu.',
          },
        ].map((c, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -6 }}
            className={`p-8 rounded-2xl bg-[#21262c]/30 border border-white/5 ${i === 1 ? 'sm:mt-8' : ''}`}
          >
            <div className="mb-5 p-3 rounded-xl bg-white/5 w-fit">{c.icon}</div>
            <h3 className="text-sm font-black mb-3 tracking-tight uppercase">{c.title}</h3>
            <p className="text-[#a8abb1] text-sm leading-6">{c.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── SERVICES ────────────────────────────────────────────────────────────────

const Services = () => {
  const items = [
    {
      icon: <Bot size={28} />,
      tag: 'Phổ biến',
      title: 'Tự Động Hóa Quy Trình',
      desc: 'AI Agent xử lý dữ liệu, tự động báo cáo và điều phối luồng công việc — không cần can thiệp thủ công.',
    },
    {
      icon: <BrainCircuit size={28} />,
      tag: 'Mới',
      title: 'Triển Khai MCP Server',
      desc: 'Kết nối AI với hệ thống nội bộ qua MCP Protocol — đọc, xử lý và ra quyết định từ dữ liệu thực.',
    },
    {
      icon: <Workflow size={28} />,
      tag: 'Chuyên biệt',
      title: 'AI Cho Hệ Thống ISO',
      desc: 'Tự động hóa kiểm soát tài liệu và báo cáo trong quy trình quản lý chất lượng ISO.',
    },
  ];

  return (
    <section id="services" className="py-32 bg-[#0a0f13] border-t border-white/5 relative overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <p className="text-[#50C878] uppercase tracking-[0.35em] text-xs font-black mb-4">GIẢI PHÁP // SOLUTIONS</p>
            <h2 className="section-heading text-4xl lg:text-5xl">
              Vận Hành <span className="text-gradient">Thông Minh.</span>
            </h2>
          </div>
          <p className="text-[#a8abb1] text-sm italic max-w-xs text-right leading-7 hidden lg:block">
            "Tự động hóa không chỉ là công nghệ — đó là triết lý tối ưu tuyệt đối."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -8 }}
              className="group flex flex-col p-10 rounded-3xl glass-panel border border-white/5 relative"
            >
              <span className="absolute top-6 right-6 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#50C878]/10 text-[#50C878] border border-[#50C878]/20">
                {s.tag}
              </span>

              <div className="mb-8 p-4 rounded-2xl bg-white/5 text-[#50C878] group-hover:bg-[#50C878] group-hover:text-black transition-all duration-400 w-fit">
                {s.icon}
              </div>

              <h3 className="text-lg font-black mb-4 tracking-tight uppercase leading-snug group-hover:text-[#50C878] transition-colors">
                {s.title}
              </h3>
              <p className="text-[#a8abb1] text-sm leading-7 flex-1">{s.desc}</p>

              <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#50C878] hover:gap-3 transition-all">
                TƯ VẤN NGAY <ArrowRight size={12} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── PORTFOLIO ───────────────────────────────────────────────────────────────

const Portfolio = () => (
  <section id="portfolio" className="py-32 bg-[#0f1418] border-t border-white/5 overflow-hidden">
    <div className="container">
      <div className="mb-16">
        <p className="text-[#50C878] uppercase tracking-[0.35em] text-xs font-black mb-4">DỰ ÁN // PORTFOLIO</p>
        <h2 className="section-heading text-4xl lg:text-5xl">
          Case <span className="text-outline">Studies.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Featured */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.01 }}
          className="lg:col-span-7 group relative rounded-3xl overflow-hidden border border-white/5 bg-[#0a0f13]"
          style={{ minHeight: '400px' }}
        >
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
            alt="Hệ thống phân tích dữ liệu"
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 grayscale group-hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f13] via-[#0a0f13]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-10">
            <p className="text-[#50C878] text-[10px] font-black tracking-[0.28em] uppercase mb-3">TỰ ĐỘNG HÓA QUY TRÌNH</p>
            <h3 className="text-2xl font-black tracking-tight uppercase mb-3 leading-snug group-hover:translate-x-2 transition-transform duration-500">
              Phân Tích Dữ Liệu Real-time
            </h3>
            <p className="text-[#a8abb1] text-sm max-w-sm mb-5 leading-6">
              Tăng 200% hiệu năng xử lý báo cáo cho tập đoàn thương mại điện tử.
            </p>
            <button className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase border-b border-[#50C878] pb-1 text-white hover:text-[#50C878] transition-colors">
              Xem Chi Tiết <ArrowRight size={13} />
            </button>
          </div>
        </motion.div>

        {/* Sidebar */}
        <div className="lg:col-span-5 grid grid-rows-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="group relative rounded-3xl overflow-hidden border border-white/5 bg-[#0a0f13]"
            style={{ minHeight: '185px' }}
          >
            <img
              src="https://images.unsplash.com/photo-1531746790731-6c087fecd05a?q=80&w=2106&auto=format&fit=crop"
              alt="AI Chatbot nội bộ"
              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-70 grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f13]/90 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="text-[#50C878] text-[10px] font-black tracking-widest uppercase mb-2">AI CHATBOT</p>
              <h3 className="text-base font-black tracking-tight uppercase mb-2 leading-snug">Vận Hành Nội Bộ Tự Động</h3>
              <div className="w-6 h-0.5 bg-[#50C878] group-hover:w-14 transition-all duration-500" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="group rounded-3xl bg-[#50C878] relative overflow-hidden"
            style={{ minHeight: '185px' }}
          >
            <div className="absolute inset-0 p-8 flex flex-col justify-between text-black">
              <div className="text-3xl font-black opacity-20">→</div>
              <div>
                <h3 className="text-xl font-black tracking-tight uppercase mb-4 leading-snug">
                  Tối Ưu Quy Trình<br />Của Bạn?
                </h3>
                <a href="#contact" className="inline-flex items-center gap-2 text-xs font-black uppercase border-b-2 border-black pb-0.5 hover:gap-3 transition-all">
                  LIÊN HỆ NGAY <ArrowRight size={12} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

// ─── CONTACT ─────────────────────────────────────────────────────────────────

const Contact = () => (
  <section id="contact" className="py-32 bg-[#0a0f13] relative overflow-hidden border-t border-white/5">
    <div className="container">
      <div className="mb-16">
        <p className="text-[#50C878] uppercase tracking-[0.35em] text-xs font-black mb-4">KẾT NỐI // CONTACT</p>
        <h2 className="section-heading text-4xl lg:text-5xl max-w-xl">
          Bắt Đầu Một <span className="text-gradient">Logic Mới.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
        {/* Left — contact info, minimal */}
        <div className="lg:col-span-4 space-y-6">
          {[
            { icon: <Phone size={18} />, label: 'Hotline', detail: '0389 158 508', href: 'tel:0389158508' },
            { icon: <Mail size={18} />, label: 'Email', detail: 'Edu@phucgia.com.vn', href: 'mailto:Edu@phucgia.com.vn' },
            { icon: <Globe size={18} />, label: 'Khu vực', detail: 'Việt Nam & Quốc tế', href: '#' },
          ].map((c, i) => (
            <a key={i} href={c.href} className="flex gap-4 items-center group p-4 rounded-2xl hover:bg-white/[0.03] transition-colors -mx-4">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 group-hover:bg-[#50C878] group-hover:border-[#50C878] group-hover:text-black transition-all shrink-0">
                {c.icon}
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest font-bold text-[#a8abb1] mb-0.5">{c.label}</div>
                <div className="text-sm font-bold text-white group-hover:text-[#50C878] transition-colors">{c.detail}</div>
              </div>
            </a>
          ))}

          <div className="mt-6 p-6 rounded-2xl border border-[#50C878]/20 bg-[#50C878]/[0.04]">
            <p className="text-[#50C878] text-xs font-black uppercase tracking-wider mb-2">✓ Tư vấn miễn phí</p>
            <p className="text-[#a8abb1] text-xs leading-5">Phản hồi trong 24h. Không ràng buộc.</p>
          </div>
        </div>

        {/* Right — form, spacious */}
        <div className="lg:col-span-8">
          <form className="glass-panel p-10 rounded-3xl border border-white/5 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#a8abb1] mb-3">
                  Họ và Tên <span className="text-[#50C878]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Nguyễn Văn A"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:border-[#50C878] focus:outline-none transition-all placeholder:text-white/20 font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#a8abb1] mb-3">
                  Điện Thoại <span className="text-[#50C878]">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="0xxx xxx xxx"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:border-[#50C878] focus:outline-none transition-all placeholder:text-white/20 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#a8abb1] mb-3">Nhu Cầu</label>
              <textarea
                rows={5}
                placeholder="Quy trình nào bạn muốn tự động hóa?..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:border-[#50C878] focus:outline-none transition-all placeholder:text-white/20 font-medium resize-none"
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-4 rounded-xl font-black tracking-[0.2em] flex items-center justify-center gap-3 group text-sm"
            >
              GỬI YÊU CẦU TƯ VẤN <ArrowRight size={17} className="group-hover:translate-x-1.5 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

// ─── FOOTER ──────────────────────────────────────────────────────────────────

const Footer = () => (
  <footer className="py-10 bg-[#0a0f13] border-t border-white/5">
    <div className="container flex flex-col sm:flex-row justify-between items-center gap-5">
      <div className="text-base font-black tracking-tight uppercase flex items-center gap-2.5">
        <div className="w-2.5 h-2.5 rounded-full bg-[#50C878] animate-pulse flex-shrink-0" />
        ARCHITECT<span className="text-[#50C878]">.AI</span>
      </div>
      <p className="text-[#a8abb1] text-[11px] tracking-widest uppercase">
        © 2026 Nguyễn Đức Kiên
      </p>
      <div className="flex gap-5">
        <a href="mailto:Edu@phucgia.com.vn" className="text-[#a8abb1] hover:text-[#50C878] transition-colors flex items-center gap-1.5 text-xs font-bold tracking-widest">
          <Mail size={13} /> EMAIL
        </a>
        <a href="#" className="text-[#a8abb1] hover:text-[#50C878] transition-colors flex items-center gap-1.5 text-xs font-bold tracking-widest">
          <Linkedin size={13} /> LINKEDIN
        </a>
      </div>
    </div>
  </footer>
);

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="bg-[#0a0f13] text-white selection:bg-[#50C878]/30">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
      <Chatbot />
    </div>
  );
}
