/* ==========================================================================
   NGAO CONTENT x EDIT KHONG KHO: INTERACTIVE EBOOK ENGINE & VIRTUAL AI BOT
   Author: @Nguyễn Hoà (Nov 18, 2026)
   ========================================================================== */

(function () {
  // Single Student Access Code Hash (Salted SHA-256 — no plaintext code exposed)
  const PASS_SALT = 'NGAO_PBM_2026:';
  const VALID_CODE_HASHES = new Set([
    '6c3b495ae225a60c0338efab6c1f1289a7a9936c8c1419b43cfc057f3766732d'
  ]);
  const STORAGE_KEY = 'NGAO_EBOOK_UNLOCKED_V4';

  // Pure-JS synchronous SHA-256 (works reliably over HTTPS, HTTP, and local preview)
  function sha256Hex(str) {
    const bytes = new TextEncoder().encode(str);
    const l = bytes.length * 8;
    const wLen = (((bytes.length + 8) >> 6) + 1) * 16;
    const words = new Uint32Array(wLen);
    for (let i = 0; i < bytes.length; i++) words[i >> 2] |= bytes[i] << (24 - (i & 3) * 8);
    words[bytes.length >> 2] |= 0x80 << (24 - (bytes.length & 3) * 8);
    words[wLen - 1] = l >>> 0;
    words[wLen - 2] = Math.floor(l / 0x100000000);
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const W = new Uint32Array(64);
    const rr = (v, n) => (v >>> n) | (v << (32 - n));
    for (let i = 0; i < wLen; i += 16) {
      for (let t = 0; t < 16; t++) W[t] = words[i + t];
      for (let t = 16; t < 64; t++) {
        const s0 = rr(W[t-15], 7) ^ rr(W[t-15], 18) ^ (W[t-15] >>> 3);
        const s1 = rr(W[t-2], 17) ^ rr(W[t-2], 19) ^ (W[t-2] >>> 10);
        W[t] = (W[t-16] + s0 + W[t-7] + s1) >>> 0;
      }
      let [a,b,c,d,e,f,g,h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[t] + W[t]) >>> 0;
        const S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H = [(H[0]+a)>>>0,(H[1]+b)>>>0,(H[2]+c)>>>0,(H[3]+d)>>>0,(H[4]+e)>>>0,(H[5]+f)>>>0,(H[6]+g)>>>0,(H[7]+h)>>>0];
    }
    return H.map(x => x.toString(16).padStart(8, '0')).join('');
  }

  // Embedded Google Drive preview URL for Chapter 3 practical AI web tutorial (Drive popout masked in UI)
  const WEB_AI_DRIVE_EMBED_URL = 'https://drive.google.com/file/d/1DDQEuZ98YTIs95v71YQKtgkEH0lx3RFe/preview';

  // Chapters metadata (Chuẩn thứ tự EBOOK 4 · Personal Branding Mastery 12.12.2026)
  const CHAPTERS = [
    { id: 'prep', icon: '💻', title: 'Mở đầu & Chuẩn bị', tag: 'Cơ bản' },
    { id: 'ch1', icon: '❤️', title: 'Chương 1: Hồ sơ của bạn', tag: '10 câu' },
    { id: 'ch2', icon: '🧠', title: 'Chương 2: Tư duy & Câu lệnh', tag: '4K · 4 mảnh' },
    { id: 'ch3', icon: '🚀', title: 'Chương 3: Làm web & Skill', tag: 'Video + Web' },
    { id: 'ch4', icon: '🎬', title: 'Chương 4: Edit video (EKK)', tag: 'Video + Code' },
    { id: 'ch5', icon: '📄', title: 'Chương 5: .md và JSON', tag: 'Dữ liệu' },
    { id: 'ch6', icon: '⚡', title: 'Chương 6: Dùng tiết kiệm', tag: 'Context 60%' },
    { id: 'ch7', icon: '🔌', title: 'Chương 7: Trước khi tắt máy', tag: 'Bàn giao' },
    { id: 'cheatsheet', icon: '📋', title: 'Tra nhanh & Kiểm tra đăng', tag: 'Cẩm nang' }
  ];

  // Map old chapter IDs saved in returning users' localStorage to new Ebook 4 chapter IDs
  const LEGACY_CHAPTER_MAP = {
    intro: 'prep',
    setup: 'prep',
    mindset: 'ch2',
    lesson1: 'ch2',
    lesson2: 'ch2',
    lesson3: 'ch1',
    lesson4: 'ch3',
    lesson5: 'ch1',
    lesson6: 'ch3',
    lesson7: 'ch3',
    advanced89: 'ch6',
    appendix: 'ch4',
    cheatsheet: 'cheatsheet'
  };

  let activeChapter = 'prep';
  let visitedChapters = new Set(['prep']);

  // Helper to format prompt text with highlighted [...] or <...> variables
  function formatPromptHTML(raw) {
    const escaped = raw
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    const wrapSlot = (slot, tail = '') => {
      const plain = slot.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
      if (plain.length > 62) {
        return `<span class="var-Slot var-Slot-long">${slot}</span>${tail}`;
      }
      if (tail) {
        return `<span class="var-Slot-unit"><span class="var-Slot">${slot}</span>${tail}</span>`;
      }
      return `<span class="var-Slot">${slot}</span>`;
    };
    return escaped
      .replace(/(\[[^\]]+\])([.,;:?!])?/g, (_, slot, tail) => wrapSlot(slot, tail || ''))
      .replace(/(&lt;[^&]+&gt;)(\.[a-zA-Z0-9.-]+|[.,;:?!])?/g, (_, slot, tail) => wrapSlot(slot, tail || ''));
  }

  // Build Copyable Prompt Card HTML
  let promptCounter = 0;
  function renderPromptCard(label, rawText) {
    promptCounter++;
    const pid = 'ebPrompt_' + promptCounter;
    return `
      <div class="eb-prompt-card">
        <div class="eb-prompt-bar">
          <span class="eb-prompt-label">⚡ ${label}</span>
          <button type="button" class="eb-copy-btn" onclick="window.EbookApp.copyPrompt('${pid}', this)">
            <span>📋 Chép câu lệnh</span>
          </button>
        </div>
        <div class="eb-prompt-body" id="${pid}" data-raw="${encodeURIComponent(rawText)}">${formatPromptHTML(rawText)}</div>
      </div>
    `;
  }

  // ==========================================================================
  // VIRTUAL AI BOT KNOWLEDGE BASE (TOÀN BỘ NỘI DUNG WEBSITE & EBOOK)
  // ==========================================================================
  const BOT_KNOWLEDGE = [
    // --- NỘI DUNG TOÀN BỘ WEBSITE WORKSHOP 12/12/2026 ---
    {
      id: 'kb_course_overview',
      targetPart: 'overview',
      targetLabel: 'Xem Tổng quan khoá học (Phần 1)',
      keywords: ['khóa học', 'khoá học', 'tổng quan', 'personal branding mastery', 'mục tiêu', 'giới thiệu', 'là gì', 'hiểu nhân cho rõ', 'xây hiệu cho lâu', 'workshop'],
      question: 'Khoá học Personal Branding Mastery là gì? Giải quyết vấn đề gì?',
      answer: `**Personal Branding Mastery** là chương trình Workshop Offline thực chiến chuyên sâu do **Ngáo Content** và **Edit Không Khó** tổ chức vào Thứ Bảy, 12/12/2026 tại TP.HCM.<br><br>• **Thông điệp cốt lõi:** *"Hiểu Nhân cho rõ, Xây Hiệu cho lâu"*. Khoá học không dạy bạn vẽ ra một vỏ bọc lung linh trên mạng, mà giúp bạn bóc tách năng lực thực chất, định vị độc bản và xây dựng thương hiệu cá nhân bền vững.<br>• **Điểm khác biệt:** Kết hợp tư duy chiến lược thương hiệu của Ngọc Tâm và phương pháp **Vibe Coding & làm video với AI** của Nguyễn Hoà, giúp bạn tự làm website và tự động hoá video mang về ngay sau ngày học!`
    },
    {
      id: 'kb_logistics',
      targetPart: 'logistics',
      targetLabel: 'Xem Thời gian & Địa điểm (Phần 5)',
      keywords: ['thời gian', 'địa điểm', 'ngày học', 'lịch học', 'ở đâu', 'mấy giờ', 'work x', 'điện biên phủ', '12/12', '12/12/2026', 'thứ bảy', 'tp hcm'],
      question: 'Lịch học, thời gian và địa điểm tổ chức khoá học ở đâu?',
      answer: `Thông tin tổ chức chính thức của khoá học Personal Branding Mastery:<br><br>📅 **Thời gian:** Thứ Bảy · **12/12/2026** (Từ **08:30 đến 17:30**, trọn vẹn 1 ngày Offline thực chiến tập trung cao độ).<br>📍 **Địa điểm tổ chức:** **WORK X**, số **182 Điện Biên Phủ, phường Xuân Hoà, TP. Hồ Chí Minh**.<br>🤝 **Sau ngày học:** 14 ngày đồng hành thực hành xây kênh + 01 buổi Zoom chữa bài trực tiếp cùng 2 giảng viên!`
    },
    {
      id: 'kb_tuition',
      targetPart: 'logistics',
      targetLabel: 'Xem Học phí & Quyền lợi (Phần 5)',
      keywords: ['học phí', 'giá', 'chi phí', 'bao nhiêu tiền', '2.393.000', '2393000', '2393k', '4.569.000', '4569k', 'giá gốc', 'giảm giá', 'trước 8/12', 'học phí bao nhiêu', 'trọn gói', 'ưu đãi', 'tiền học'],
      question: 'Học phí khoá học là bao nhiêu? Học phí bao gồm những quyền lợi gì?',
      answer: `💰 **Học phí ưu đãi:** Giá gốc **4.569.000đ** giảm còn **2.393.000đ / học viên** (áp dụng khi đăng ký trước **08/12**).<br><br>🎁 **Đã bao gồm toàn bộ quyền lợi trọn gói:**<br>1. **01 ngày Workshop Offline trực tiếp** (08:30 đến 17:30) tại WORK X, 182 Điện Biên Phủ.<br>2. **14 ngày đồng hành thực chiến** xây kênh cùng giảng viên & trợ giảng.<br>3. **02 Video record** buổi học xem lại trọn đời.<br>4. **01 buổi Zoom chữa bài chuyên sâu** phản biện và tinh chỉnh bài làm của bạn.<br>5. **Toàn bộ Ebook thực chiến & Tool AI** mang về ứng dụng trọn đời.`
    },
    {
      id: 'kb_hotline',
      targetPart: 'register',
      targetLabel: 'Đến phần Hotline & Đăng ký',
      keywords: ['hotline', 'số điện thoại', 'sđt', 'liên hệ', 'tư vấn', 'hỗ trợ', '0902', '0902596059', 'gặp ai', 'gọi ai'],
      question: 'Số điện thoại Hotline hỗ trợ và tư vấn khoá học là gì?',
      answer: `📞 **Hotline hỗ trợ chính thức của Ngáo Content:** **0902 596 059**.<br><br>Bạn có thể gọi điện hoặc nhắn tin Zalo tới số hotline trên để được ban tuyển sinh hỗ trợ tư vấn lộ trình, giải đáp thắc mắc và xác nhận giữ chỗ nhanh nhất nhé!`
    },
    {
      id: 'kb_trainers',
      targetPart: 'trainers',
      targetLabel: 'Gặp gỡ 2 Giảng viên (Phần 4)',
      keywords: ['giảng viên', 'trainer', 'speaker', 'ai dạy', 'ai giảng dạy', 'người dạy', 'thầy cô', 'ngọc tâm', 'nguyễn hoà'],
      question: 'Ai là người trực tiếp giảng dạy trong khoá học Personal Branding Mastery?',
      answer: `Khoá học do **2 chuyên gia thực chiến** hàng đầu trực tiếp đứng lớp và đồng hành cùng bạn:<br><br>1. **Speaker Ngọc Tâm:** Founder Ngáo Content · Personal Branding & Marketing Strategist với **12+ năm kinh nghiệm**, đã đồng hành cùng 5.500+ học viên bóc tách bản sắc độc bản và hệ thống hoá sáng tạo bền vững.<br>2. **Speaker Nguyễn Hoà:** Founder Edit Không Khó & EKK Tools · **5+ năm trong nghề video editing**, đã đào tạo hơn **300+ học viên**, hướng dẫn bạn làm chủ công nghệ AI để tự làm web và dựng video thực chiến!`
    },
    {
      id: 'kb_trainer_ngoc_tam',
      targetPart: 'trainers',
      targetLabel: 'Xem Profile Speaker Ngọc Tâm',
      keywords: ['ngọc tâm', 'ngoc tam', 'trần hoàng ngọc tâm', 'founder ngáo content', 'self-made creative', '12 năm', '5500 học viên', 'ngaocontent.com', 'mỗi ngày một chút content', 'motchutcontent', 'kênh của ngọc tâm'],
      question: 'Giảng viên Ngọc Tâm là ai? Có kinh nghiệm và triết lý gì?',
      answer: `**Trần Hoàng Ngọc Tâm** là Founder của **Ngáo Content** và là Personal Branding Strategist uy tín:<br><br>• **12+ năm kinh nghiệm** triển khai và vận hành Marketing cho cá nhân và doanh nghiệp.<br>• **5.500+ học viên** đã được chị đồng hành theo tinh thần giáo dục bản chất và sáng tạo *Self-made Creative*.<br>• **Slogan nổi tiếng:** *“Hiểu nhân cho rõ, xây hiệu cho sâu. Mình tin thương hiệu cá nhân không phải là cố trở thành ai đó trong mắt người khác, mà là hiểu mình đủ rõ, rèn mình đủ vững và tạo ra những giá trị đủ thật để người khác tự có lý do ghi nhớ.”*<br>• **Hệ thống 5 kênh chính thức:** Facebook cá nhân \`Trần Hoàng Ngọc Tâm\`, Fanpage \`Ngáo Content\`, Group cộng đồng \`Mỗi Ngày Một Chút Content\`, TikTok \`@ngaocontent.com\` và Website \`ngaocontent.com\`.`
    },
    {
      id: 'kb_trainer_nguyen_hoa',
      targetPart: 'trainers',
      targetLabel: 'Xem Profile Speaker Nguyễn Hoà',
      keywords: ['nguyễn hoà', 'nguyen hoa', 'founder edit không khó', 'ekk', 'video editing', 'dựng phim', '300 học viên', '5 năm', 'youtube', 'editkhongkhoo', 'kênh của nguyễn hoà', 'fpt skill', 'studify', 'cinepro', 'amway', 'vietcap', 'doanh nghiệp'],
      question: 'Giảng viên Nguyễn Hoà là ai? Có kinh nghiệm và triết lý gì?',
      answer: `**Nguyễn Hoà** là Founder của **Edit Không Khó** và bộ công cụ **EKK Tools**:<br><br>• **5+ năm kinh nghiệm** chuyên sâu trong nghề video editing, Motion Graphics và ứng dụng AI vào sản xuất nội dung.<br>• Đã trực tiếp **đào tạo hơn 300+ học viên** làm chủ kỹ năng dựng phim và công cụ sáng tạo.<br>• **Đào tạo cùng doanh nghiệp & tổ chức giáo dục:** Kết hợp cùng FPT Skill thực hiện workshop CapCut; diễn giả và đào tạo tại Studify, CinePro, Amway, Vietcap, Ngáo Content cùng nhiều công ty, trường đại học và tổ chức giáo dục.<br>• **Tác giả Ebook độc quyền** *"Dùng Claude làm web và video thực chiến"* cho học viên.<br>• **Slogan:** *“Điều quan trọng không phải là AI có thể làm được bao nhiêu thứ, mà là bạn có đủ tư duy để biết nên dùng nó làm gì cho thương hiệu của mình.”*<br>• **Hệ thống kênh:** Facebook cá nhân \`Nguyễn Hoà\` (\`facebook.com/DesignNguyenHoa\`), YouTube \`@EditKhongKhoo\`, TikTok \`@editkhongkho\` (150K+) và Website \`editkhongkho.com\`.`
    },
    {
      id: 'kb_curriculum_3pillars',
      targetPart: 'curriculum',
      targetLabel: 'Xem Nội dung lớp học (Phần 2)',
      keywords: ['nội dung lớp học', 'lớp học', 'buổi sáng', 'buổi chiều', 'lộ trình', 'learning outcomes', 'đầu ra', 'syllabus', '3 trục', 'ba trục', 'nội dung học', 'giáo trình', 'chương trình', 'học gì', 'học những gì', 'bản sắc độc bản', 'phễu nội dung', 'trục 1', 'trục 2', 'trục 3'],
      question: 'Nội dung lớp học gồm những gì? 3 Trục tư duy là gì?',
      answer: `Chương trình đào tạo được xây dựng trên **3 Trục tư duy vững chắc**:<br><br>1. **Trục 1: Bản sắc độc bản (Identity):** Hiểu nhân cho rõ, tìm ra chất người thực tế, câu chuyện nghề đáng nhớ và định vị độc bản thay vì vẽ vỏ bọc hào nhoáng.<br>2. **Trục 2: Hệ thống phễu truyền thông (Funnel & System):** Xây dựng phễu nội dung đa kênh, thiết lập trụ cột nội dung và tạo lý do đủ rõ để người khác tin tưởng, ghi nhớ.<br>3. **Trục 3: Công nghệ AI & Vibe Coding thực chiến:** Ứng dụng Claude Desktop, prompt 4 mảnh, khảo sát 15 câu xuất Brand Guideline 24 slide, tự tay làm trang web cá nhân và quy trình làm video AI nhanh gấp 5 đến 10 lần!`
    },
    {
      id: 'kb_benefits',
      targetPart: 'benefits',
      targetLabel: 'Xem Quyền lợi & AI (Phần 3)',
      keywords: ['quyền lợi', '14 ngày đồng hành', 'video record', 'zoom sửa bài', 'nhận được gì', 'lợi ích học viên', 'ưu đãi'],
      question: 'Học viên nhận được những quyền lợi gì khi tham gia khoá học?',
      answer: `Khi tham gia Personal Branding Mastery, bạn nhận được gói hỗ trợ thực chiến toàn diện:<br><br>✨ **01 ngày Workshop Offline** thực hành trực tiếp tại lớp cùng 2 giảng viên.<br>🚀 **14 ngày đồng hành thực chiến** có trợ giảng và trainer giải đáp hàng ngày.<br>📹 **02 Video record chất lượng cao** xem lại trọn đời bất cứ khi nào cần.<br>🎯 **01 buổi Zoom sửa bài trực tiếp** sau thời gian thực hành.<br>🛠️ **Hệ thống AI & Tool mang về:** Trọn bộ Brand Guideline 24 slide PDF, file mã màu .md, mã nguồn website cá nhân và kho prompt thực chiến chuẩn hoá.`
    },
    {
      id: 'kb_target_audience',
      targetPart: 'logistics',
      targetLabel: 'Xem Đối tượng phù hợp tại Phần 5',
      keywords: ['phù hợp', 'dành cho ai', 'ai nên học', 'không biết code', 'người mới', 'chưa có kênh', 'creator', 'freelancer', 'chủ shop', 'founder', 'bác sĩ', 'giảng viên'],
      question: 'Khoá học phù hợp với ai? Không biết lập trình hay công nghệ có học được không?',
      answer: `Khoá học được may đo cho các nhóm đối tượng:<br><br>• **Content Creator / KOC**: Muốn định vị rõ ràng và xây kênh bài bản, bền vững.<br>• **Chuyên gia / Giảng viên / Bác sĩ / Cố vấn**: Muốn lan toả chuyên môn và xây dựng uy tín.<br>• **Freelancer**: Muốn nâng giá trị bản thân, thu hút khách hàng cao cấp.<br>• **Marketer / Truyền thông**: Muốn hệ thống hoá tư duy sáng tạo và ứng dụng AI thực tế.<br>• **Chủ shop / Founder / Doanh nghiệp**: Xây dựng thương hiệu lãnh đạo (CEO Branding).<br><br>💡 **Hoàn toàn KHÔNG cần biết code hay kỹ thuật!** Phương pháp Vibe Coding hướng dẫn bạn dùng tiếng Việt tự nhiên để giao việc cho Claude, AI sẽ tự viết mã và dựng trang web hoàn chỉnh cho bạn!`
    },
    {
      id: 'kb_requirements',
      targetPart: 'logistics',
      targetLabel: 'Xem Yêu cầu chuẩn bị tại Phần 5',
      keywords: ['chuẩn bị', 'cần mang gì', 'laptop', 'claude pro', 'yêu cầu', 'mang theo', 'cần gì', 'mang gì đi học'],
      question: 'Học viên cần chuẩn bị những thiết bị và công cụ gì khi đến lớp?',
      answer: `Để đạt hiệu quả thực hành cao nhất, bạn cần chuẩn bị:<br><br>💻 **01 Laptop cá nhân** (đã sạc đầy hoặc mang kèm sạc) để thực hành trực tiếp tại lớp.<br>🤖 **01 Tài khoản Claude Pro** (đăng ký gói 20$/tháng trên claude.ai) để sử dụng tính năng tạo Project, Artifact và thực hành Vibe Coding không giới hạn.<br>🎨 **Làm trước bài khảo sát 15 câu trên web:** Mở trang \`brand-discovery.html\` làm bài trắc nghiệm thị giác và tải trước file Brand Guideline mang theo!`
    },
    {
      id: 'kb_register',
      targetPart: 'register',
      targetLabel: 'Đến Phần 6: Đăng ký & Quét QR',
      targetUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSepAfBro_dd6fLU0Hj6dQpfPBSq8BkOecbS5xvoiyPW0TqbSw/viewform',
      keywords: ['đăng ký', 'cách đăng ký', 'giữ chỗ', 'quét qr', 'form', 'chuyển khoản', 'thanh toán', 'ghi danh', 'làm sao để học'],
      question: 'Làm thế nào để đăng ký tham gia khoá học và chuyển khoản giữ chỗ?',
      answer: `Có 2 cách đăng ký vô cùng thuận tiện:<br><br>1. **Quét mã QR trực tiếp trên website:** Chuyển đến tab **Phần 6: Đăng ký & QR**, mở app ngân hàng quét mã QR để giữ chỗ với học phí ưu đãi **2.393.000đ** (giá gốc 4.569.000đ, áp dụng khi đăng ký trước 08/12).<br>2. **Mở Google Form chính thức:** Bấm nút *"Mở Google Form Đăng Ký Trực Tiếp"* để điền thông tin liên hệ.<br><br>Sau khi nhận được thông tin, ban tuyển sinh Ngáo Content sẽ gọi điện hoặc nhắn tin Zalo xác nhận trong vòng 15 phút. Nếu cần hỗ trợ khẩn cấp, bạn hãy gọi hotline **0902 596 059** nhé!`
    },
    {
      id: 'kb_brandguide_tool',
      targetUrl: 'brand-discovery.html',
      targetLabel: 'Mở công cụ Khảo sát 15 câu',
      keywords: ['15 câu', 'khảo sát 15 câu', 'brand discovery', 'trắc nghiệm', 'moodboard', 'bản học viên', '24 slide', 'pdf', 'brand guideline'],
      question: 'Công cụ Khảo sát Brand Discovery 15 câu trên web hoạt động như thế nào?',
      answer: `**NGAO Brand Discovery (15 câu)** là công cụ trắc nghiệm thị giác trực quan độc quyền:<br><br>• **Cách làm:** Bạn xem hình ảnh minh hoạ trực quan để chọn phong cách (Màu sắc, Typography, Tone of voice, Bố cục), hoặc bấm *"Nhờ AI gợi ý"* nếu phân vân.<br>• **4 Preset thiết kế chuẩn hoá:** B (Corporate Clean), C (Editorial Split), D (Visual First), E (Modular Grid).<br>• **Xuất thành phẩm:** Bấm nút in để xuất bộ **Brand Guideline 24 slide chuẩn PDF** và tải file **Markdown (.md)** để nạp vào Claude làm Web và Video!`
    },
    {
      id: 'kb_ebook_pass',
      targetPart: 'ebook',
      targetLabel: 'Đến tab Ebook Học Viên',
      keywords: ['mật khẩu', 'pass', 'mã khóa', 'mở ebook', 'xem ebook', 'mật khẩu ebook', 'xem sách'],
      question: 'Mật khẩu mở Ebook học viên là gì? Làm sao để xem Ebook trên web?',
      answer: `Mục **🔒 Ebook Học Viên** chứa trọn bộ Ebook 4 thực chiến, 36 câu lệnh 1 chạm và 2 video Setup Windows/Mac độc quyền của Trainer Nguyễn Hoà.<br><br>🔑 **Cách nhận mã PASS:** Mã mở khoá được cấp riêng cho học viên đã đăng ký tham gia lớp **Personal Branding Mastery**. Nếu bạn đã đăng ký mà chưa có mã, vui lòng liên hệ Hotline **0902 596 059** (Ngáo Content) để được cấp mã nhé!`
    },

    // --- NỘI DUNG CẨM NANG EBOOK CLAUDE LÀM WEB & VIDEO ---
    {
      id: 'kb_4k',
      chapter: 'ch2',
      chapterName: 'Chương 2: Tư duy & Công thức 4K',
      keywords: ['4k', 'công thức 4k', 'ai làm sai', 'sửa lỗi', 'góp ý', '4a', 'netflix', 'khoanh', 'kỳ vọng', 'kiểm nguyên nhân', 'khóa quy tắc'],
      question: 'Công thức 4K khi AI làm sai là gì? Khác gì 4A của Netflix?',
      answer: `Khi Claude làm sai, đừng chỉ nói *"làm lại đi"* vì AI sẽ đoán mò. Hãy dùng **Công thức 4K của Nguyễn Hoà**:
<br><br>
1. **K (Khoanh):** Chỉ đúng chỗ sai (*"Câu mở đầu đoạn 2 nghe quá quảng cáo"*).<br>
2. **K (Kỳ vọng):** Nói rõ kết quả bạn muốn (*"Mình muốn giọng nhẹ nhàng như nói với khách quen"*).<br>
3. **K (Kiểm nguyên nhân):** Hỏi lại AI (*"Bạn hiểu yêu cầu của mình thế nào nên viết như vậy?"*).<br>
4. **K (Khóa quy tắc):** Biến bài học thành quy tắc ngắn ghi vào Project để lần sau không sai lại.
<br><br>
💡 **Vì sao không dùng khung 4A của Netflix?** Khung 4A (*Aim to assist, Actionable, Appreciate, Accept/discard*) dành cho người với người. Với AI, hai bước cuối không phù hợp nên 4K thay bằng bước **Khóa quy tắc** vào Project.`,
      prompt: `Chỗ này chưa đúng ý mình: [dán hoặc mô tả đúng chỗ sai]. Mình muốn [kết quả mong muốn]. Bạn hiểu yêu cầu của mình thế nào nên mới viết như vậy? Sau đó hãy viết lại, rồi cho mình một quy tắc ngắn để ghi vào hướng dẫn của Project (Bài 5), để lần sau bạn không sai như thế nữa.`
    },
    {
      id: 'kb_4manh',
      chapter: 'ch2',
      chapterName: 'Chương 2: Câu lệnh 4 mảnh',
      keywords: ['4 mảnh', 'bốn mảnh', 'câu lệnh đầu tiên', 'bài 1', 'giao việc', 'vai trò', 'bối cảnh', 'khẩu hiệu', 'chị mai', 'bếp mai'],
      question: 'Công thức câu lệnh 4 mảnh ở Bài 1 gồm những gì?',
      answer: `Một câu lệnh tốt giống lời dặn việc đầy đủ cho nhân viên mới, gồm **4 mảnh** nằm chung trong 1 tin nhắn:
<br><br>
• **Mảnh 1: Vai trò:** AI đóng vai ai? (*VD: Chuyên gia marketing cho tiệm nhỏ*)<br>
• **Mảnh 2: Bối cảnh:** Bạn là ai, bán gì, ở đâu, cho ai? (*VD: Tiệm bánh handmade Đà Nẵng, bán bánh ít đường cho mẹ bỉm 25 đến 40 tuổi*)<br>
• **Mảnh 3: Việc cần làm:** Cụ thể cần làm gì? (*VD: Viết 5 câu khẩu hiệu*)<br>
• **Mảnh 4: Kết quả mong muốn:** Dài bao nhiêu, trình bày thế nào, giọng ra sao? (*VD: Dưới 10 chữ, giọng ấm áp, kèm 1 dòng lý do*)`,
      prompt: `Bạn là [vai trò].\nTôi là [bạn làm nghề gì, bán gì, ở đâu], khách hàng của tôi là [ai].\nHãy [việc cần làm].\nKết quả: [dài bao nhiêu, trình bày thế nào, giọng văn ra sao].`
    },
    {
      id: 'kb_interview',
      chapter: 'ch1',
      chapterName: 'Chương 1: Hồ sơ của bạn (10 câu phỏng vấn)',
      keywords: ['phỏng vấn', 'bài 3', 'hồ sơ thương hiệu', 'trái tim', '12 câu', '7 câu', 'khách hàng thật', 'zalo', 'bác sĩ'],
      question: 'Làm sao để AI phỏng vấn mình tạo Hồ sơ thương hiệu (Bài 3)?',
      answer: `**Bài 3 là trái tim của cả hành trình!** Thay vì tự đoán phải kể gì, bạn đảo vai giống như đi khám bệnh: **để Claude hỏi từng câu (tối đa 12 câu), bạn chỉ việc trả lời tự nhiên**.
<br><br>
• **Mẹo trả lời:** Nói thật như kể với bạn thân; trên điện thoại có thể bấm micro để nói; nếu bí hãy gõ *"Tôi chưa biết, gợi ý cho tôi 3 lựa chọn"*.<br>
• Sau 12 câu, Claude tự gom thành **Hồ sơ thương hiệu cá nhân** để chuẩn bị đưa vào Brand Guideline (Bài 4), Project (Bài 5) và làm Web (Bài 6).`,
      prompt: `Bạn là chuyên gia xây dựng thương hiệu cá nhân.\nHãy phỏng vấn tôi để làm Hồ sơ thương hiệu cá nhân.\nQuy tắc:\n- Mỗi lần chỉ hỏi 1 câu, chờ tôi trả lời rồi mới hỏi tiếp.\n- Dùng từ ngữ đơn giản, có ví dụ gợi ý để tôi dễ trả lời.\n- Tối đa 12 câu, đi qua: chuyên môn và kinh nghiệm, câu chuyện nghề đáng nhớ, thành quả có thật, giá trị tôi theo đuổi, người tôi giúp được và vấn đề của họ, điều tôi khác người cùng nghề.\n- Câu nào tôi trả lời chung chung, hỏi thêm 1 câu để lấy ví dụ cụ thể.\nKhi xong, tổng hợp thành Hồ sơ thương hiệu cá nhân gồm: tôi là ai, chuyên môn, câu chuyện, thành quả, người tôi giúp, điều khác biệt, giọng nói, màu sắc gợi ý, những điều không bao giờ nói.\nKhông thêm thành tích hay con số tôi chưa nói.\nBắt đầu với câu hỏi đầu tiên.`
    },
    {
      id: 'kb_brandguide',
      chapter: 'ch3',
      chapterName: 'Chương 3: Làm web & Brand Guideline 15 câu',
      keywords: ['brand guideline', 'brand guiline', 'guideline', '15 câu', 'khảo sát', 'bản học viên', 'bài 4', 'corporate', 'editorial', 'visual', 'grid', 'pdf 24 slide', '24 slide', 'mã màu', 'mã hex', 'nhận diện'],
      question: 'Khảo sát 15 câu và xuất bộ Brand Guideline 24 slide ở Bài 4 như thế nào?',
      answer: `Ở **Bài 4**, sau khi hoàn thành phỏng vấn ở Bài 3, bạn thực hiện **Khảo sát định vị 15 câu [Bản Học Viên]** để số hóa Brand DNA và nhận diện thị giác:
<br><br>
1. **Trả lời 15 câu trực quan:** Bấm nút *"Bắt đầu khảo sát 15 câu"* mở công cụ khảo sát trực quan (hoặc truy cập \`brand-discovery.html\`), nhìn hình chọn phương án hoặc chọn *Nhờ AI gợi ý*.<br>
2. **4 Preset Layout chuẩn thiết kế:**<br>
   • **B · Corporate Clean:** Nền sáng, tối giản, thanh lịch, chuẩn B2B / Chuyên gia cố vấn.<br>
   • **C · Editorial Split:** Bố cục chia đôi 50/50 phong cách tạp chí nghệ thuật cao cấp.<br>
   • **D · Visual First:** Hình ảnh điện ảnh tràn viền cho Content Creator & Filmmaker.<br>
   • **E · Modular Grid:** Khung lưới Swiss Style kỷ luật, cấu trúc chặt chẽ cho Founder & Tech.<br>
3. **Hai nút xuất quan trọng:**<br>
   • **In / Lưu PDF 24 slide:** File tài liệu nhận diện thị giác đầy đủ để gửi đối tác hoặc in ấn.<br>
   • **Tải Markdown (.md):** File chữ thuần chứa thông số HEX, font, tone of voice để nạp thẳng vào **Bài 5 (Project)** cho Claude đọc chính xác 100%.`,
      prompt: `LỆNH NẠP BRAND GUIDELINE VÀO CLAUDE:\nĐọc kỹ file Brand Guideline (.md) tôi vừa tải lên.\nGhi nhớ chính xác:\n- Bảng màu HEX chuẩn và tỷ lệ dùng màu.\n- Cặp font chữ và phong cách bố cục.\n- Giọng điệu thương hiệu (Tone of Voice) và những điều TUYỆT ĐỐI KHÔNG LÀM.\nMọi ấn phẩm, nội dung và trang web tiếp theo đều phải tuân thủ nghiêm ngặt bộ Brand Guideline này.`
    },
    {
      id: 'kb_project_skill',
      chapter: 'ch1',
      chapterName: 'Chương 1 & Chương 3: Project vs Skill',
      keywords: ['project', 'skill', 'khác nhau', 'ngăn tủ', 'công thức nấu', 'bài 5', 'bài 7', 'instructions', 'knowledge', 'đóng gói'],
      question: 'Project (Bài 5) khác Skill (Bài 7) như thế nào?',
      answer: `Hãy hình dung căn bếp của bạn:
<br><br>
1. **Project (Ngăn tủ riêng, Bài 5):**<br>
   • **Chứa gì:** Thông tin bối cảnh (Bạn là ai, Hồ sơ thương hiệu Bài 3, file Brand Guideline .md Bài 4, bảng giá, logo). Gồm 2 phần: *Instructions (Hướng dẫn)* và *Knowledge (Tài liệu)*.<br>
   • **Hoạt động ở đâu:** Chỉ trong Project đó (gói miễn phí tạo được tối đa 5 Project tại \`claude.ai/projects\`).<br><br>
2. **Skill (Công thức nấu, Bài 7):**<br>
   • **Chứa gì:** Quy trình làm một việc lặp đi lặp lại (VD: cách viết kịch bản video 30 giây, cách báo giá).<br>
   • **Hoạt động ở đâu:** Mọi cuộc trò chuyện trong tài khoản khi việc cần đến (quản lý tại *Customize → Skills*).`,
      prompt: `Tôi muốn tạo một skill từ cách làm [viết kịch bản video 30 giây] mà tôi hay làm.\nSkill cần: [hỏi tôi chủ đề video, viết câu mở đầu 3 giây, kịch bản dạng bảng, danh sách cảnh quay, phụ đề và caption].\nLuôn theo giọng văn thương hiệu của tôi.\nHãy hỏi tôi thêm những gì bạn cần biết, rồi tạo skill để tôi lưu lại.`
    },
    {
      id: 'kb_web',
      chapter: 'ch3',
      chapterName: 'Chương 3: Làm web chuẩn thương hiệu',
      keywords: ['làm web', 'trang web', 'website', 'bài 6', '15 câu', 'brand discovery', 'github pages', 'quy tắc làm web', 'share', 'artifact', 'brand guideline', 'stitch', 'google stitch', '3d', 'pinterest', 'video làm web'],
      question: 'Quy trình từ Brand Guideline (Bài 4) ra trang web (Bài 6)?',
      answer: `Trong **Chương 3**, bạn đã có **Video thực chiến làm web bằng AI dài 23 phút** (xem trực tiếp ngay trên web kèm trọn bộ 8 câu Prompt bên dưới) đi từ đầu tới lúc có link chạy thật:
<br><br>
1. **Bước 1: Brand Guideline PDF:** Trả lời 15 câu trên Ngáo Brand Discovery → dán sang Claude xuất JSON → tải PDF bộ nhận diện.<br>
2. **Bước 2: Thiết kế UI trên Google Stitch & Dựng bằng Claude Code:** Đưa PDF vào **Google Stitch** (chế độ Agent) để vẽ giao diện đẹp + bản mobile → xuất file **ZIP** → tải vào **Claude Code** (kèm kỹ thuật *Phỏng vấn ngược*) để viết code hoàn chỉnh.<br>
3. **Bước 3: Đưa lên GitHub Pages & Nâng cấp 3D:** Nhờ Claude Code public miễn phí lên **GitHub Pages**, hoặc tìm ảnh mẫu trên **Pinterest** (\`web design 3D\`) để nâng cấp thẻ 3D.`,
      prompt: `Dựa vào Hồ sơ thương hiệu và file Brand Guideline (.md), làm cho tôi một trang web giới thiệu một trang.\nGồm: phần mở đầu có khẩu hiệu, câu chuyện thương hiệu, 3 sản phẩm nổi bật, cảm nhận khách hàng, nút "Nhắn Zalo đặt hàng" dẫn tới [số Zalo].\nMàu sắc, font chữ và giọng văn theo Brand Guideline. Xem đẹp trên điện thoại.\nChỗ nào thiếu thông tin thật (giá, cảm nhận khách) thì để ô trống có ghi chú, không tự bịa.`
    },
    {
      id: 'kb_claudecode',
      chapter: 'ch6',
      chapterName: 'Chương 6: Dùng tiết kiệm & Context 60%',
      keywords: ['context', '60%', 'bị đầy', '/compact', '/clear', '/re', '/rewind', 'claude.md', 'agents.md', 'bài 9', 'tốn token'],
      question: 'Cách giữ Claude không bị đầy context và dùng lệnh /RE, /compact, /clear (Bài 9)?',
      answer: `Khi dùng **Claude Code**, đây là 6 nguyên tắc vàng giúp AI luôn thông minh và tiết kiệm token:
<br><br>
1. **Giữ \`CLAUDE.md\` dưới 50 dòng:** Dặn Claude tự đề nghị rút gọn nếu vượt quá 50 dòng.<br>
2. **Dùng \`AGENTS.md\`:** Khi cần bàn giao dự án sang một công cụ AI khác.<br>
3. **Khi context đầy:** Dùng \`/compact\` (tóm tắt gọn) hoặc \`/clear\` (làm sạch bàn mới).<br>
4. **Khi Claude trả lời sai, hãy dùng \`/RE\` (\`/rewind\`):** Đừng nhắn *"Không phải, làm lại đi"* vì phần sai vẫn nằm trong context. Gõ \`/RE\` để quay lại tin nhắn trước, xóa phần sai rồi áp dụng **công thức 4K**.<br>
5. **Reset thủ công ở mức 60% context:** Đừng chờ 95% máy tự nén. Ở mức 60%: Bảo Claude tóm tắt → Copy → Gõ \`/clear\` → Dán tóm tắt vào phiên mới.`,
      prompt: `Thêm vào CLAUDE.md quy tắc này: "Mỗi khi thêm gì vào file này, nếu file dài quá 50 dòng thì đề nghị mình rút gọn trước, và chỉ rút gọn khi mình đồng ý."`
    },
    {
      id: 'kb_md_json',
      chapter: 'ch5',
      chapterName: 'Chương 5: File .md và JSON',
      keywords: ['md', 'markdown', 'json', 'bài 8', 'định dạng', 'đuôi file', 'word', 'pdf'],
      question: 'Khi nào dùng file Markdown (.md) và khi nào dùng JSON (Bài 8)?',
      answer: `Hiểu cực nhanh hai định dạng phổ biến nhất khi làm việc với AI:
<br><br>
• **Markdown (\`.md\`):** Kiểu ghi chữ dễ đọc cho cả người và AI (giữ nguyên tiêu đề \`#\`, chữ đậm \`**\`, bảng \`|\`). **Mẹo nhớ:** Muốn lưu lại Hồ sơ thương hiệu hay làm Skill để tái sử dụng cho AI thì luôn yêu cầu xuất file \`.md\` (dùng cho Bài 4, 5, 7).<br>
• **JSON (\`{ "ten": "gia_tri" }\`):** Kiểu ghi dữ liệu có cấu trúc để phần mềm, website hoặc công cụ tự động hoá đọc chính xác.<br>
• **Word / PDF:** Dùng khi gửi cho khách hàng xem hoặc đi in ấn (như file PDF 24 slide ở Bài 4).`,
      prompt: `Tổng hợp Hồ sơ thương hiệu vừa phỏng vấn thành Markdown, có tiêu đề cho từng phần.\nLưu thành file ho-so-thuong-hieu.md để tôi tải về.`
    },
    {
      id: 'kb_video_ekk',
      chapter: 'ch4',
      chapterName: 'Chương 4: Edit video (EKK) & Setup Win/Mac',
      keywords: ['video', 'phụ đề', 'srt', 'ekk', 'ekk-phu-de', 'whisper', 'ffmpeg', 'node', 'git', 'homebrew', 'mac', 'windows', '6 thư mục', '01_raw', 'phụ lục'],
      question: 'Làm sao để Claude tự làm phụ đề video (.srt) và tạo 6 thư mục video trên máy (Phụ lục)?',
      answer: `Trong **Phụ lục Nâng cao (Claude Code, Gói Pro trở lên)**, Nguyễn Hoà hướng dẫn quy trình an toàn **3 bước**:
<br>
**Bước 1: Kiểm tra máy (Chỉ đọc)** → **Bước 2: Cài công cụ thiếu (Có hỏi duyệt)** → **Bước 3: Tạo Skill \`/ekk-phu-de\`**.
<br><br>
🛠️ **5 công cụ cần có:** \`Node.js LTS + npm\`, \`Git\`, \`FFmpeg + FFprobe\`, \`whisper.cpp (whisper-cli)\`, và model đa ngôn ngữ \`ggml-base.bin\` (~148 MB). *(Lưu ý trên Mac: dùng Homebrew, kiểm tra \`xcode-select -p\` trước khi gọi git).*
<br><br>
📁 **Chuẩn 6 thư mục dự án video:** \`01_Raw\` (không bao giờ sửa/ghi đè), \`02_Broll\`, \`03_Tham-chieu\`, \`04_Brand-guideline\` (chứa Brand Guideline từ Bài 4), \`05_Sound-effect\`, \`06_Final\` kèm file \`CLAUDE.md\` bảo vệ dữ liệu.`,
      prompt: `EKK: TẠO THƯ MỤC DỰ ÁN VIDEO\n\n1. MỤC TIÊU\nTạo bộ thư mục chuẩn cho dự án video tên [ten-du-an], nằm trong [Documents/EKK-Projects] của tài khoản máy tính này.\n\n2. PHẠM VI\n- Chỉ tạo thư mục mới và file CLAUDE.md. Không di chuyển, đổi tên, xoá file có sẵn.\n- Tạo đúng 6 thư mục: 01_Raw, 02_Broll, 03_Tham-chieu, 04_Brand-guideline, 05_Sound-effect, 06_Final.`
    },
    {
      id: 'kb_blindspot',
      chapter: 'ch2',
      chapterName: 'Chương 2: Quy tắc 2, 3 & Chống AI bịa',
      keywords: ['điểm mù', 'phản biện', 'suy luận', 'ai bịa', 'nguồn', 'web search', 'bài 2', 'kiểm tra'],
      question: 'Làm sao bắt AI phản biện chỉ ra điểm mù và không bịa thông tin?',
      answer: `Để AI không khen xã giao hoặc tự bịa số liệu:
<br><br>
1. **Chống AI đoán mò (Quy tắc chung):** Luôn thêm câu: *"Phần nào bạn suy luận (không có nguồn hoặc dữ liệu thật), hãy ghi rõ là (AI suy luận)."*<br>
2. **Kiểm tra độ chắc chắn (Bài 2):** Hỏi Claude *"Ý nào trong câu trả lời trên bạn chưa chắc chắn? Đánh dấu giúp tôi."*<br>
3. **Nhờ AI chỉ ra điểm mù tư duy (Quy tắc 3):** Yêu cầu Claude đóng vai người phản biện thẳng thắn chỉ ra 3 điều mặc định chưa kiểm chứng, 3 điểm mù và lý do thất bại mạnh nhất.`,
      prompt: `Hãy đóng vai người phản biện thẳng thắn cho ý tưởng/kế hoạch ở trên. Không khen xã giao. Cho mình: (1) 3 điều mình đang mặc định là đúng nhưng chưa kiểm chứng, (2) 3 điểm mình có thể đang không nhìn thấy, (3) lý do mạnh nhất khiến kế hoạch này thất bại, (4) một cách làm khác tốt hơn nếu có. Với mỗi ý, nói rõ vì sao.`
    },
    {
      id: 'kb_schedule',
      chapter: 'cheatsheet',
      chapterName: 'Tra nhanh & Kiểm tra trước khi đăng',
      keywords: ['60 phút', 'lịch học', 'thời gian', 'an toàn', 'bảo mật', 'lỗi thường gặp', 'cccd', 'mật khẩu'],
      question: 'Lộ trình thực hành Ebook trong 60 phút và nguyên tắc an toàn thông tin?',
      answer: `⏱️ **Lộ trình 60 phút thực chiến:**
<br>
• **Phút 0 đến 8:** Đọc 4 quy tắc tư duy, đăng nhập Claude Desktop.<br>
• **Phút 8 đến 14:** Bài 1 (Câu lệnh 4 mảnh) + Bài 2 (Tìm hiểu thị trường có nguồn).<br>
• **Phút 14 đến 24:** Bài 3 (Để Claude phỏng vấn 12 câu → Ra Hồ sơ thương hiệu).<br>
• **Phút 24 đến 34:** Bài 4 (Khảo sát 15 câu: Xuất Brand Guideline 24 slide & File .md).<br>
• **Phút 34 đến 39:** Bài 5 (Tạo Project riêng "Trợ lý thương hiệu").<br>
• **Phút 39 đến 49:** Bài 6 (Làm trang web 1 trang theo Brand Guideline & link Share).<br>
• **Phút 49 đến 54:** Bài 7 (Đóng gói Skill).<br>
• **Phút 54 đến 58:** Bài 9 (Lệnh Claude Code /compact, /clear, /RE).<br>
• **Phút 58 đến 60:** Hỏi đáp, giới thiệu Bài 8 (.md & JSON) và Phụ lục Video.<br><br>
🔒 **An toàn thông tin:** Tuyệt đối KHÔNG dán mật khẩu, số thẻ ngân hàng, CCCD, OTP, và phải xóa tên/SĐT khách hàng thật trước khi đưa vào AI.`
    }
  ];

  // ==========================================================================
  // NGÁO CONTENT AI BOT MASCOT SVG GENERATOR
  // Tạo hình từ Logo Ngáo Content (Đầu bong bóng thoại vàng, viền hồng cánh sen,
  // màn hình số led cyan, ăng-ten hạt ngọc, thân múp & cánh tay vẫy chào sống động)
  // ==========================================================================
  function renderNgaoMascotSVG({ width = 140, height = 140, idPrefix = 'ngaoMascot' } = {}) {
    return `
      <svg width="${width}" height="${height}" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Ngáo AI Bot Mascot">
        <defs>
          <!-- Speech bubble yellow gradient -->
          <linearGradient id="${idPrefix}_yellow" x1="20" y1="20" x2="130" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFF566" />
            <stop offset="50%" stop-color="#FFDE59" />
            <stop offset="100%" stop-color="#FFB800" />
          </linearGradient>
          <!-- Visor metallic gradient -->
          <linearGradient id="${idPrefix}_visor" x1="45" y1="45" x2="105" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#1B1C2A" />
            <stop offset="100%" stop-color="#0A0B12" />
          </linearGradient>
          <!-- Neon Eye Glow Filter -->
          <filter id="${idPrefix}_glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <!-- Floor Soft Shadow -->
        <ellipse cx="75" cy="142" rx="38" ry="7" fill="rgba(0,0,0,0.28)" />

        <!-- FEET / LEGS -->
        <ellipse cx="58" cy="128" rx="11" ry="8" fill="#C82061" stroke="#8A0E38" stroke-width="2.5" />
        <ellipse cx="92" cy="128" rx="11" ry="8" fill="#C82061" stroke="#8A0E38" stroke-width="2.5" />
        <ellipse cx="56" cy="126" rx="5" ry="3" fill="#FF85B3" opacity="0.6" />
        <ellipse cx="90" cy="126" rx="5" ry="3" fill="#FF85B3" opacity="0.6" />

        <!-- BODY -->
        <rect x="52" y="90" width="46" height="36" rx="18" fill="url(#${idPrefix}_yellow)" stroke="#E6007E" stroke-width="3.5" />
        <!-- Belly Panel / Core -->
        <rect x="62" y="99" width="26" height="18" rx="9" fill="#FFFFFF" stroke="#E6007E" stroke-width="1.8" />
        <circle cx="75" cy="108" r="4" fill="#E6007E" />

        <!-- LEFT ARM (Resting / Cute pose) -->
        <path d="M52 96 C40 102 36 112 44 116 C48 118 53 112 55 106 Z" fill="url(#${idPrefix}_yellow)" stroke="#E6007E" stroke-width="3" stroke-linejoin="round" />

        <!-- HEAD: NGÁO SPEECH BUBBLE LOGO SHAPE -->
        <path d="M32 30 C32 23 38 18 46 18 L104 18 C112 18 118 23 118 30 L118 80 C118 87 112 92 104 92 L94 92 L90 106 L80 92 L46 92 C38 92 32 87 32 80 Z" 
              fill="url(#${idPrefix}_yellow)" 
              stroke="#E6007E" 
              stroke-width="4.5" 
              stroke-linejoin="round" 
              stroke-linecap="round" />

        <!-- Cute Top Antenna with Pink Dot -->
        <path d="M75 18 L75 8" stroke="#E6007E" stroke-width="3.5" stroke-linecap="round" />
        <circle cx="75" cy="6" r="5" fill="#E6007E" stroke="#FFFFFF" stroke-width="1.5" />

        <!-- VISOR / DIGITAL SCREEN -->
        <rect x="44" y="34" width="62" height="46" rx="14" fill="url(#${idPrefix}_visor)" stroke="#2C1222" stroke-width="2" />
        <!-- Glossy reflection streak on visor -->
        <path d="M48 40 C60 36 90 36 102 40 C98 44 52 44 48 40 Z" fill="#FFFFFF" opacity="0.18" />

        <!-- GLOWING CYAN EYES & SMILE -->
        <g class="ngao-eyes" filter="url(#${idPrefix}_glow)">
          <path d="M54 58 C54 52 64 52 64 58" stroke="#00F0FF" stroke-width="3.5" stroke-linecap="round" fill="none" />
          <path d="M86 58 C86 52 96 52 96 58" stroke="#00F0FF" stroke-width="3.5" stroke-linecap="round" fill="none" />
          <path d="M70 68 Q75 72 80 68" stroke="#00F0FF" stroke-width="2.5" stroke-linecap="round" fill="none" />
          <circle cx="50" cy="66" r="3" fill="#FF4D94" opacity="0.75" />
          <circle cx="100" cy="66" r="3" fill="#FF4D94" opacity="0.75" />
        </g>

        <!-- RIGHT ARM & WAVING HAND (Animated arm with shoulder origin) -->
        <g class="ngao-waving-arm-group">
          <path d="M98 94 C108 88 116 78 120 64 C122 60 126 62 124 67 C120 78 112 94 100 100 Z" fill="url(#${idPrefix}_yellow)" stroke="#E6007E" stroke-width="3" stroke-linejoin="round" />
          <circle cx="123" cy="60" r="9" fill="url(#${idPrefix}_yellow)" stroke="#E6007E" stroke-width="3" />
          <path d="M120 54 L119 49" stroke="#E6007E" stroke-width="2.5" stroke-linecap="round" />
          <path d="M124 53 L125 47" stroke="#E6007E" stroke-width="2.5" stroke-linecap="round" />
          <path d="M128 54 L131 49" stroke="#E6007E" stroke-width="2.5" stroke-linecap="round" />
          <path d="M136 50 C140 54 140 62 136 66" stroke="#FFDE59" stroke-width="2" stroke-linecap="round" opacity="0.85" />
          <path d="M141 53 C144 57 144 63 141 67" stroke="#E6007E" stroke-width="1.8" stroke-linecap="round" opacity="0.7" />
        </g>
      </svg>
    `;
  }

  // ==========================================================================
  // RENDER COMPLETE EBOOK SECTION INTO #part-ebook
  // ==========================================================================
  function initEbookSection() {
    mountGlobalBot();
    const container = document.getElementById('ebookMountRoot');
    if (!container) return;

    const isUnlocked = (
      (typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY) === '1') ||
      sessionStorage.getItem(STORAGE_KEY) === '1'
    );

    // Restore saved chapter & visited progress (supports legacy chapter IDs)
    try {
      const savedVisited = JSON.parse(localStorage.getItem('NGAO_EBOOK_VISITED') || '[]');
      if (Array.isArray(savedVisited)) {
        savedVisited.forEach(rawId => {
          const mapped = LEGACY_CHAPTER_MAP[rawId] || rawId;
          if (CHAPTERS.some(c => c.id === mapped)) visitedChapters.add(mapped);
        });
      }
      const rawChap = localStorage.getItem('NGAO_EBOOK_CHAPTER');
      const savedChap = rawChap ? (LEGACY_CHAPTER_MAP[rawChap] || rawChap) : null;
      if (savedChap && CHAPTERS.some(c => c.id === savedChap)) {
        activeChapter = savedChap;
        visitedChapters.add(savedChap);
      }
    } catch (e) {}

    container.innerHTML = `
      <!-- 1. PASSWORD VAULT GATE -->
      <div class="ebook-gate-wrap" id="ebookLockGate" style="display: ${isUnlocked ? 'none' : 'block'}">
        <div class="gate-bg-orb orb-1"></div>
        <div class="gate-bg-orb orb-2"></div>

        <div class="gate-content">
          <div class="gate-motion-emblem">
            <div class="gate-ring"></div>
            <div class="gate-ring-inner"></div>
            <div class="gate-lock-core" id="gateLockIcon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
          </div>

          <span class="gate-badge">🔒 Học liệu độc quyền · Chỉ dành cho học viên</span>
          <h2 class="gate-title">Dùng Claude Làm Web & Video:<br><span class="gate-title-line2">Câu Lệnh Thực Chiến Cho Người&nbsp;Mới</span></h2>
          <p class="gate-subtitle">
            Cẩm nang tương tác Motion Graphic từ <strong>Trainer Nguyễn Hoà</strong> (Founder Edit Không Khó).<br>
            Tích hợp <strong>Máy ghép câu lệnh</strong>, <strong>Mô phỏng 4K</strong> và <strong>Bot AI giải đáp 24/7</strong>.
          </p>

          <div class="gate-preview-pills">
            <span class="gate-pill">🧩 Công thức 4 Mảnh & 4K</span>
            <span class="gate-pill">❤️ AI Phỏng vấn Hồ sơ</span>
            <span class="gate-pill">🚀 Làm Web & GitHub Pages</span>
            <span class="gate-pill">🎬 Tự động Phụ đề Whisper</span>
            <span class="gate-pill">🤖 Bot AI Trả lời Ebook</span>
          </div>

          <form class="gate-form" onsubmit="window.EbookApp.handleUnlock(event)">
            <div class="gate-input-group" id="gateInputGroup">
              <input
                type="password"
                id="ebookPassInput"
                class="gate-pass-input"
                placeholder="Nhập mã PASS học viên..."
                autocomplete="off"
                required
              >
              <button type="submit" class="gate-unlock-btn">Mở Khoá Ebook →</button>
            </div>
            <div class="gate-feedback" id="gateFeedback" aria-live="polite"></div>
          </form>
        </div>
      </div>

      <!-- 2. UNLOCKED INTERACTIVE EBOOK WORKSPACE -->
      <div class="ebook-workspace ${isUnlocked ? 'unlocked' : ''}" id="ebookUnlockedView">

        <!-- STUDENT SURVEY FEATURED BANNER -->
        <div class="eb-survey-featured-banner">
          <div class="eb-survey-feat-left">
            <div class="eb-survey-feat-badge-row">
              <span class="eb-survey-feat-badge">🎓 DÀNH CHO HỌC VIÊN · KHẢO SÁT 15 CÂU</span>
              <span class="eb-survey-feat-pill">BẢN HỌC VIÊN</span>
            </div>
            <h3 class="eb-survey-feat-title">Khai quật Brand DNA & nhận tệp Brand Guideline PDF 24 slide trước buổi học</h3>
            <p class="eb-survey-feat-desc">Nhìn hình chọn đáp án trực quan để xác định phong cách thiết kế, bộ màu HEX, typography và xuất tệp hồ sơ .md phục vụ thực hành tạo Web & Video.</p>
          </div>
          <a href="brand-discovery.html" target="_blank" rel="noopener noreferrer" class="eb-survey-feat-cta">
            <span>Bắt đầu khảo sát 15 câu</span>
            <span class="cta-arrow">→</span>
          </a>
        </div>

        <!-- MAIN EBOOK GRID: SIDEBAR + STAGE -->
        <div class="eb-layout-grid">
          <!-- Sidebar -->
          <aside class="eb-sidebar" id="ebSidebar" aria-label="Mục lục Ebook">
            <button type="button" class="eb-mobile-toc-toggle" id="ebMobileTocToggle" aria-expanded="false" onclick="window.EbookApp.toggleMobileToc()">
              <span>📑 Mục lục: <strong id="ebMobileCurrentChapter">${(CHAPTERS.find(c => c.id === activeChapter) || CHAPTERS[0]).title}</strong></span>
              <span class="eb-toc-chevron">▾</span>
            </button>

            <div class="eb-sidebar-body" id="ebSidebarBody">
              <div class="eb-progress-box">
                <div class="eb-progress-top">
                  <span>Tiến độ khám phá Ebook</span>
                  <span id="ebProgressText">${visitedChapters.size} / ${CHAPTERS.length} mục (${Math.min(100, Math.round((visitedChapters.size / CHAPTERS.length) * 100))}%)</span>
                </div>
                <div class="eb-progress-bar">
                  <div class="eb-progress-fill" id="ebProgressFill" style="width: ${Math.min(100, Math.round((visitedChapters.size / CHAPTERS.length) * 100))}%"></div>
                </div>
              </div>

              <div class="eb-search-box">
                <span class="eb-search-icon">🔍</span>
                <input
                  type="search"
                  id="ebChapterFilter"
                  class="eb-search-input"
                  placeholder="Lọc nhanh bài học, câu lệnh..."
                  oninput="window.EbookApp.filterChapters(this.value)"
                >
              </div>

              <ul class="eb-chapter-list" id="ebChapterList">
                ${CHAPTERS.map((c) => `
                  <li data-title="${c.title.toLowerCase()}">
                    <button
                      type="button"
                      class="eb-chapter-btn ${c.id === activeChapter ? 'active' : ''}"
                      id="ebTab_${c.id}"
                      onclick="window.EbookApp.switchChapter('${c.id}')"
                    >
                      <span class="c-icon">${c.icon}</span>
                      <span>${c.title}</span>
                      <span class="c-tag">${c.tag}</span>
                    </button>
                  </li>
                `).join('')}
              </ul>

              <div class="eb-sidebar-utils">
                <a href="EBOOK_CLAUDE_WEB_VIDEO_NGUYEN_HOA.md" download="EBOOK_CLAUDE_WEB_VIDEO_NGUYEN_HOA.md" class="eb-util-btn">📥 Tải bản .md</a>
                <button type="button" class="eb-util-btn" onclick="window.EbookApp.lockEbook()">🔒 Khóa lại</button>
              </div>
            </div>
          </aside>

          <!-- Interactive Content Stage -->
          <div class="eb-stage" id="ebStageContainer">
            ${renderAllModules()}
          </div>
        </div>
      </div>
    `;

    // Sync active module if restored from localStorage
    if (activeChapter && activeChapter !== 'prep') {
      document.querySelectorAll('.eb-module').forEach(mod => {
        mod.classList.toggle('active', mod.id === 'ebMod_' + activeChapter);
      });
    }
  }

  // ==========================================================================
  // MOUNT GLOBAL AI ASSISTANT (NGÁO BOT) TRÊN TOÀN BỘ WEBSITE
  // Cho phép khách truy cập bấm vào hỏi & nói về toàn bộ thông tin có trên web
  // ==========================================================================
  function mountGlobalBot() {
    let mountRoot = document.getElementById('globalBotMountRoot');
    if (!mountRoot) {
      mountRoot = document.createElement('div');
      mountRoot.id = 'globalBotMountRoot';
      document.body.appendChild(mountRoot);
    }
    mountRoot.innerHTML = `
      <!-- 1. FLOATING MASCOT BOT + BACK-TO-TOP (Gọn nhẹ, không che nút & nội dung) -->
      <div class="ngao-bot-floating-widget" id="ngaoBotFloatingWidget" style="display:flex">
        <button type="button" class="ngao-scroll-top-btn" id="ngaoScrollTopBtn" onclick="window.scrollTo({ top: 0, behavior: 'smooth' })" aria-label="Lên đầu trang" title="Lên đầu trang">
          ↑
        </button>
        <button type="button" class="ngao-bot-mascot-btn" onclick="window.EbookApp.toggleBotModal(true)" aria-label="Mở Trợ lý AI Ngáo Bot">
          <div class="ngao-bot-bubble" id="ngaoBotBubble">
            <span class="bot-bubble-dot"></span>
            <span>👋 Hỏi Ngáo Bot!</span>
          </div>
          <div class="ngao-bot-floater">
            <img src="assets/ngao_bot_mascot_3d.png" alt="Ngáo Bot, Trợ lý AI 3D Mascot" class="ngao-bot-3d-floating-img" width="84" height="114" loading="lazy" decoding="async" fetchpriority="low">
          </div>
        </button>
      </div>
      <div class="eb-copy-toast" id="ebCopyToast" role="status" aria-live="polite">✓ Đã chép câu lệnh! Dán thẳng vào Claude nhé</div>

      <!-- 2. VIRTUAL AI ASSISTANT MODAL (Hiện ra khi bấm vào con bot) -->
      <div class="ngao-bot-modal-backdrop" id="ngaoBotModalBackdrop" onclick="window.EbookApp.handleBackdropClick(event)">
        <div class="ngao-bot-modal-container">
          <div class="eb-bot-dock" id="ebookAiBotDock">
            <div class="eb-bot-header">
              <div class="eb-bot-identity">
                <div class="eb-bot-avatar-mascot">
                  <img src="assets/ngao_bot_avatar_circle.png" alt="Ngáo Bot Avatar" class="eb-bot-avatar-3d-header-img" width="46" height="46">
                </div>
                <div class="eb-bot-title-group">
                  <div class="eb-bot-title-line">
                    <strong class="eb-bot-title-text">Ngáo Bot · Trợ Lý AI</strong>
                    <span class="eb-bot-online-badge">● 24/7 Sẵn sàng</span>
                  </div>
                  <div class="eb-bot-subtext">Hỏi đáp & phát âm thanh về toàn bộ Website & Khoá học!</div>
                </div>
              </div>
              <div class="eb-bot-actions-row">
                <select class="eb-bot-voice-select" id="ebBotVoiceSelect" onchange="window.EbookApp.changeVoice(this.value)" title="Chọn giọng AI đọc câu trả lời">
                  <option value="female" selected>🌸 Giọng Nữ AI (Hoài My)</option>
                  <option value="male">🎙️ Giọng Nam AI (Nam Minh)</option>
                  <option value="system">🤖 Giọng Thiết Bị (Browser)</option>
                </select>
                <button type="button" class="eb-bot-voice-toggle" id="ebBotVoiceToggle" onclick="window.EbookApp.toggleAutoVoice()" title="Bật/Tắt chế độ tự động đọc câu trả lời bằng giọng nói">
                  <span>🔊</span>
                  <span id="ebVoiceToggleText">Tự đọc</span>
                </button>
                <div class="eb-bot-wave" id="ebBotHeaderWave" title="AI Voice Ready">
                  <span></span><span></span><span></span>
                </div>
                <button type="button" class="eb-bot-close-btn" onclick="window.EbookApp.toggleBotModal(false)" aria-label="Đóng popup bot">✕</button>
              </div>
            </div>

            <!-- Quick Question Chips Covering Entire Website -->
            <div class="eb-bot-suggestions">
              <span style="font-size:11px;font-weight:800;color:#FFDE59;white-space:nowrap">💡 Hỏi nhanh trên Web:</span>
              <button type="button" class="eb-bot-chip" onclick="window.EbookApp.askBotPreset('kb_logistics')">📍 Lịch học & Địa điểm ở đâu?</button>
              <button type="button" class="eb-bot-chip" onclick="window.EbookApp.askBotPreset('kb_tuition')">💳 Học phí bao nhiêu, gồm những gì?</button>
              <button type="button" class="eb-bot-chip" onclick="window.EbookApp.askBotPreset('kb_trainers')">👥 Giới thiệu 2 giảng viên?</button>
              <button type="button" class="eb-bot-chip" onclick="window.EbookApp.askBotPreset('kb_curriculum_3pillars')">📚 Khoá học gồm những nội dung gì?</button>
              <button type="button" class="eb-bot-chip" onclick="window.EbookApp.askBotPreset('kb_benefits')">🎁 Quyền lợi học viên & 14 ngày?</button>
              <button type="button" class="eb-bot-chip" onclick="window.EbookApp.askBotPreset('kb_brandguide_tool')">🎨 Khảo sát 15 câu dùng làm gì?</button>
              <button type="button" class="eb-bot-chip" onclick="window.EbookApp.askBotPreset('kb_register')">✍️ Làm sao để đăng ký giữ chỗ?</button>
              <button type="button" class="eb-bot-chip" onclick="window.EbookApp.askBotPreset('kb_requirements')">💻 Cần chuẩn bị gì khi đi học?</button>
              <button type="button" class="eb-bot-chip" onclick="window.EbookApp.askBotPreset('kb_4k')">🧠 Công thức 4K là gì?</button>
              <button type="button" class="eb-bot-chip" onclick="window.EbookApp.askBotPreset('kb_ebook_pass')">🔒 Mật khẩu xem Ebook học viên?</button>
            </div>

            <!-- Chat History -->
            <div class="eb-bot-messages" id="ebBotMessages">
              <div class="bot-msg-row bot">
                <div class="bot-msg-bubble">
                  <div class="bot-cite-tag">🎬 Xin chào bạn đến với Personal Branding Mastery!</div>
                  <div>
                    Mình là <strong>Ngáo Bot, Trợ Lý AI của Website & Khoá học Personal Branding Mastery</strong>.<br><br>
                    Bạn có thể <strong>gõ câu hỏi</strong> hoặc <strong>bấm nút micro 🎙️ để nói bằng giọng nói</strong> về bất kỳ nội dung nào có trên web:
                    <ul style="margin:8px 0 0 16px;padding:0;line-height:1.6;font-size:12.5px">
                      <li>📅 <strong>Thời gian, địa điểm & học phí</strong> khoá học 12/12/2026.</li>
                      <li>👥 <strong>Thông tin 2 giảng viên</strong> Ngọc Tâm & Nguyễn Hoà.</li>
                      <li>📚 <strong>Nội dung lớp học</strong> (3 Trục tư duy) & quyền lợi 14 ngày đồng hành.</li>
                      <li>🎨 <strong>Bài test 15 câu</strong> & cách xuất bộ Brand Guideline 24 slide.</li>
                      <li>✍️ <strong>Cách đăng ký</strong> giữ chỗ & hotline hỗ trợ.</li>
                      <li>📖 <strong>Toàn bộ cẩm nang Ebook</strong> làm web & video bằng AI!</li>
                    </ul>
                  </div>
                  <div class="eb-bot-voice-actions">
                    <button type="button" class="bot-voice-btn" data-audio-key="greeting" onclick="window.EbookApp.speakGreeting(this)">
                      <span>🔊</span>
                      <span>Bấm nghe Ngáo Bot chào mừng</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Input Bar -->
            <form class="eb-bot-input-bar" onsubmit="window.EbookApp.handleBotSubmit(event)">
              <button type="button" class="eb-bot-mic-btn" id="ebBotMicBtn" onclick="window.EbookApp.toggleVoiceInput()" title="Nói câu hỏi bằng giọng nói tiếng Việt (Microphone)">🎙️</button>
              <input
                type="text"
                id="ebBotInput"
                class="eb-bot-input"
                placeholder="Hỏi Bot về bất kỳ nội dung nào trên web (hoặc bấm 🎙️ để nói)..."
                autocomplete="off"
              >
              <button type="submit" class="eb-bot-send">Gửi câu hỏi ↗</button>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // RENDER ALL 12 INTERACTIVE EBOOK MODULES
  // ==========================================================================
  function renderAllModules() {
    return `
      <!-- ================================================================ -->
      <!-- MỞ ĐẦU & CHUẨN BỊ (Lộ trình · Cài App · Chat vs Code · Model · An toàn) -->
      <!-- ================================================================ -->
      <article class="eb-module active" id="ebMod_prep">
        <div class="eb-meta-strip">
          <div class="eb-meta-item">
            <small>Tài liệu chính thức</small>
            <strong>EBOOK 4 · Personal Branding Mastery (12.12.2026)</strong>
          </div>
          <div class="eb-meta-item">
            <small>Ví dụ xuyên suốt</small>
            <strong>Chị Mai · Tiệm Bếp Mai (8 năm làm bánh ít đường)</strong>
          </div>
          <div class="eb-meta-item">
            <small>Mục tiêu chuẩn bị</small>
            <strong>Cài app, chọn đúng model, nắm 4 quy tắc an toàn</strong>
          </div>
        </div>

        <h2 class="eb-h2">Mở đầu &amp; Chuẩn bị: Lộ trình buổi học cùng Claude</h2>
        <p class="eb-p">
          Ví dụ xuyên suốt trong toàn bộ Ebook là <strong>chị Mai, tiệm Bếp Mai, 8 năm làm bánh ít đường</strong>. Khi thực hành, bạn chỉ cần thay bằng nghề và câu chuyện thật của chính mình. Bấm vào từng chặng trên lộ trình bên dưới để đi thẳng tới chương tương ứng:
        </p>

        <div class="eb4-roadmap-grid">
          <button type="button" class="eb4-roadmap-card" onclick="window.EbookApp.switchChapter('prep')">
            <span class="rm-badge">Mở đầu</span>
            <strong>Chuẩn bị</strong>
            <small>Cài app, chọn model, an toàn</small>
          </button>
          <button type="button" class="eb4-roadmap-card" onclick="window.EbookApp.switchChapter('ch1')">
            <span class="rm-badge">Chương 1</span>
            <strong>Hồ sơ của bạn</strong>
            <small>10 câu hỏi, CLAUDE.md &amp; Project</small>
          </button>
          <button type="button" class="eb4-roadmap-card" onclick="window.EbookApp.switchChapter('ch2')">
            <span class="rm-badge">Chương 2</span>
            <strong>Tư duy &amp; Câu lệnh</strong>
            <small>4 quy tắc, 4K, 4 mảnh, tìm hiểu</small>
          </button>
          <button type="button" class="eb4-roadmap-card" onclick="window.EbookApp.switchChapter('ch3')">
            <span class="rm-badge">Chương 3</span>
            <strong>Làm web &amp; Skill</strong>
            <small>Brand Guideline, GitHub, Skill</small>
          </button>
          <button type="button" class="eb4-roadmap-card" onclick="window.EbookApp.switchChapter('ch4')">
            <span class="rm-badge">Chương 4</span>
            <strong>Edit video (EKK)</strong>
            <small>Setup Win/Mac, phụ đề, dựng 6 ô</small>
          </button>
          <button type="button" class="eb4-roadmap-card" onclick="window.EbookApp.switchChapter('ch5')">
            <span class="rm-badge">Chương 5</span>
            <strong>.md và JSON</strong>
            <small>Khi nào dùng loại nào</small>
          </button>
          <button type="button" class="eb4-roadmap-card" onclick="window.EbookApp.switchChapter('ch6')">
            <span class="rm-badge">Chương 6</span>
            <strong>Dùng tiết kiệm</strong>
            <small>Hết lượt, Context 60%, /clear</small>
          </button>
          <button type="button" class="eb4-roadmap-card" onclick="window.EbookApp.switchChapter('ch7')">
            <span class="rm-badge">Chương 7</span>
            <strong>Trước khi tắt máy</strong>
            <small>File BAN_GIAO.md &amp; Tra nhanh</small>
          </button>
        </div>

        <h3 class="eb-h3">💻 1. Cài Claude Desktop trước buổi học</h3>
        <div class="eb4-grid-2">
          <div class="eb4-card">
            <span class="c-eyebrow">Bước 1 &amp; 2</span>
            <h4>Tải đúng bản cho máy của bạn</h4>
            <p>
              Mở <a href="https://claude.com/download" target="_blank" rel="noopener noreferrer" style="color:var(--primary);font-weight:800;text-decoration:underline">claude.com/download</a>. Chọn đúng máy: <strong>macOS</strong> hoặc <strong>Windows</strong> (x64 hay arm64 xem ở <em>Settings › System › About</em>).
            </p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">Bước 3 &amp; 4</span>
            <h4>Cài đặt &amp; Đăng nhập</h4>
            <p>
              Mở file vừa tải để cài, sau đó mở ứng dụng Claude từ <strong>Applications</strong> (Mac) hoặc <strong>Start Menu</strong> (Windows) và đăng nhập tài khoản Claude.
            </p>
          </div>
        </div>

        <div class="eb4-callout pink">
          <strong>⚙️ Bật một lần trước khi làm web và Skill:</strong> Vào <code>Settings › Capabilities › Code execution and file creation</code> rồi gạt bật lên để Claude có thể tạo file, xuất web và đóng gói Skill.
        </div>

        <h3 class="eb-h3">🔀 2. Chat và Code (Claude Code) khác nhau thế nào?</h3>
        <div class="eb4-grid-2">
          <div class="eb4-card white">
            <span class="c-eyebrow">Khu vực 1 · Mọi gói (Kể cả Free)</span>
            <h4>💬 Chat</h4>
            <p><strong>Làm gì:</strong> Trò chuyện, viết bài, làm trang web 1 trang hiện ngay bên cạnh, dùng Project.</p>
            <p style="margin-top:6px"><strong>Đụng máy bạn không:</strong> Không, chỉ làm trong khung chat.</p>
          </div>
          <div class="eb4-card white">
            <span class="c-eyebrow">Khu vực 2 · Gói Pro trở lên</span>
            <h4>⚡ Code (Claude Code)</h4>
            <p><strong>Làm gì:</strong> Làm thẳng trên thư mục của bạn: chạy lệnh, cài công cụ, dựng video, sửa nhiều file, đưa web lên mạng.</p>
            <p style="margin-top:6px"><strong>Đụng máy bạn không:</strong> Có, nên luôn phải có <em>Phạm vi được làm và không được làm</em>.</p>
          </div>
        </div>
        <p class="eb-p" style="font-size:13px;color:var(--text-muted)">
          <strong>Cách chọn nhanh:</strong> Việc chỉ cần chữ và trang web xem thử thì dùng <strong>Chat</strong>. Việc cần đụng tới file, thư mục trên máy thì dùng <strong>Code</strong>.
        </p>

        <h3 class="eb-h3">🎛️ 3. Tư duy dùng Model: Chọn model trước khi giao việc</h3>
        <div class="eb4-model-grid">
          <div class="eb4-model-card">
            <span class="m-tag">Nhanh · Nhẹ</span>
            <strong>⚡ Haiku</strong>
            <p>Việc ngắn, đơn giản: sửa câu, tóm tắt, trả lời nhanh.</p>
          </div>
          <div class="eb4-model-card is-default">
            <span class="m-tag">⭐ Mặc định hằng ngày</span>
            <strong>⭐ Sonnet</strong>
            <p>Viết bài, làm web, phân tích. Không biết chọn gì thì chọn Sonnet.</p>
          </div>
          <div class="eb4-model-card">
            <span class="m-tag">Nghĩ sâu</span>
            <strong>💡 Opus</strong>
            <p>Việc khó, nhiều bước, nhiều file. Dùng khi Sonnet chưa làm tốt.</p>
          </div>
          <div class="eb4-model-card">
            <span class="m-tag">Bậc cao nhất</span>
            <strong>🎓 Fable</strong>
            <p>Việc rất khó, kéo dài. Tùy gói tài khoản.</p>
          </div>
        </div>
        <p class="eb-p" style="font-size:13px;color:var(--text-muted)">
          Gói miễn phí có <strong>Haiku</strong> và <strong>Sonnet</strong>. Gói Pro, Max thêm <strong>Opus</strong> và nhiều lượt hơn. Model càng mạnh càng tốn lượt nhanh: <strong>bắt đầu bằng Sonnet, chỉ nâng khi cần.</strong>
        </p>

        <div class="eb4-callout">
          <strong>🧭 Mẹo dùng Model: Giữ nguyên một model trong cả phiên làm việc</strong><br>
          • <strong>Đổi model là đọc lại từ đầu:</strong> Mỗi model có bộ nhớ đệm riêng. Đổi giữa chừng, Claude phải xử lý lại toàn bộ cuộc trò chuyện nên chậm hơn và tốn lượt hơn.<br>
          • <strong>Không hạ xuống model yếu hơn:</strong> Model yếu nhận lại mạch việc khó của model mạnh dễ suy luận kém, làm sai, sửa lại càng tốn lượt.<br>
          • <strong>Quy tắc gọn:</strong> Chỉ đổi lên cao (<code>Sonnet → Opus → Fable</code>), tránh chiều ngược lại trong cùng một phiên. Việc mới thì mở cuộc trò chuyện mới rồi chọn model từ đầu.
        </div>

        <h3 class="eb-h3">🛡️ 4. Bốn điều cần nhớ trước khi dán gì vào AI</h3>
        <div class="eb4-grid-4">
          <div class="eb4-card">
            <span class="c-eyebrow">An toàn 01</span>
            <h4>🔒 Không dán</h4>
            <p>Mật khẩu, số thẻ ngân hàng, số căn cước, mã OTP.</p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">An toàn 02</span>
            <h4>👥 Thông tin khách</h4>
            <p>Xóa hoặc che tên, số điện thoại, địa chỉ trước khi gửi.</p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">An toàn 03</span>
            <h4>⚠️ Tài sản người khác</h4>
            <p>Không lấy ảnh, nhạc, logo của người khác cho thương hiệu mình.</p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">An toàn 04</span>
            <h4>✅ Cam kết với khách</h4>
            <p>Giá, khuyến mãi, công dụng: bạn tự kiểm tra, AI chỉ soạn hộ.</p>
          </div>
        </div>

        <div class="part-nav-footer" style="margin-top:24px">
          <span style="font-size:12px;color:var(--text-muted)">Mục 1 / 9 · Mở đầu &amp; Chuẩn bị</span>
          <button type="button" class="btn-step-next" onclick="window.EbookApp.switchChapter('ch1')">
            <span>Tiếp theo: Chương 1 · Hồ sơ của bạn</span>
            <span>→</span>
          </button>
        </div>
      </article>

      <!-- ================================================================ -->
      <!-- CHƯƠNG 1: HỒ SƠ CỦA BẠN (10 câu hỏi · CLAUDE.md tổng · Bộ nhớ · Project) -->
      <!-- ================================================================ -->
      <article class="eb-module" id="ebMod_ch1">
        <div class="eb-meta-strip">
          <div class="eb-meta-item">
            <small>Chương 1 · Trái tim hành trình</small>
            <strong>10 câu hỏi phỏng vấn tạo Hồ sơ thương hiệu</strong>
          </div>
          <div class="eb-meta-item">
            <small>Đầu ra nhận được</small>
            <strong>File CLAUDE.md tổng + Bản ngắn dưới 10 dòng</strong>
          </div>
          <div class="eb-meta-item">
            <small>Lưu trữ lâu dài</small>
            <strong>Project (Ngăn tủ riêng) + Bộ nhớ (Memory)</strong>
          </div>
        </div>

        <h2 class="eb-h2">Chương 1: Hồ sơ của bạn (10 câu hỏi, CLAUDE.md &amp; Project)</h2>
        <p class="eb-p">
          Thay vì tự nghĩ xem phải kể gì cho AI, hãy dán 1 câu lệnh để Claude hỏi từng câu, bạn trả lời như kể với bạn thân, rồi nhận cùng lúc <strong>2 bản hồ sơ</strong>:
        </p>

        <div class="eb4-flow-strip">
          <span>1. Dán câu lệnh</span><span class="arrow">→</span>
          <span>2. Claude hỏi đủ 10 câu</span><span class="arrow">→</span>
          <span>3. Bạn trả lời tự nhiên</span><span class="arrow">→</span>
          <span>4. Nhận 2 bản (CLAUDE.md + Bản ngắn)</span>
        </div>

        <div class="eb4-grid-2">
          <div class="eb4-card">
            <span class="c-eyebrow">Bản 1 · Đầy đủ</span>
            <h4>📄 File CLAUDE.md tổng</h4>
            <p>Hồ sơ chi tiết về bạn bằng Markdown. Tải vào Project (Chat) hoặc đặt ở thư mục dự án (Claude Code) để Claude đọc mỗi lần làm việc.</p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">Bản 2 · Ngắn gọn</span>
            <h4>🔑 Dưới 10 dòng cho Bộ nhớ</h4>
            <p>Dán vào bộ nhớ của Claude để mọi cuộc trò chuyện (kể cả ngoài Project) đều biết ngay bạn là ai.</p>
          </div>
        </div>

        <h3 class="eb-h3">📝 10 câu Claude sẽ hỏi bạn (Đọc trước để nghĩ sẵn câu trả lời)</h3>
        <div class="eb4-q10-grid">
          <div class="eb4-q10-item"><span class="eb4-q10-num">01</span><span>Bạn tên gì, muốn khách gọi mình thế nào?</span></div>
          <div class="eb4-q10-item"><span class="eb4-q10-num">02</span><span>Bạn làm nghề gì, được bao lâu rồi?</span></div>
          <div class="eb4-q10-item"><span class="eb4-q10-num">03</span><span>Bạn bán sản phẩm hoặc dịch vụ gì, giá khoảng bao nhiêu?</span></div>
          <div class="eb4-q10-item"><span class="eb4-q10-num">04</span><span>Khách hàng chính của bạn là ai?</span></div>
          <div class="eb4-q10-item"><span class="eb4-q10-num">05</span><span>Khách hay khen bạn điều gì nhất?</span></div>
          <div class="eb4-q10-item"><span class="eb4-q10-num">06</span><span>Bạn khác người cùng nghề ở điểm nào?</span></div>
          <div class="eb4-q10-item"><span class="eb4-q10-num">07</span><span>Vì sao bạn bắt đầu làm nghề này?</span></div>
          <div class="eb4-q10-item"><span class="eb4-q10-num">08</span><span>Bạn đang bán ở đâu: Facebook, TikTok, Shopee, cửa hàng?</span></div>
          <div class="eb4-q10-item"><span class="eb4-q10-num">09</span><span>Mục tiêu 3 đến 6 tháng tới của bạn là gì?</span></div>
          <div class="eb4-q10-item"><span class="eb4-q10-num">10</span><span>Giọng nói của bạn ra sao, điều gì bạn không bao giờ nói?</span></div>
        </div>

        <!-- INTERACTIVE INTERVIEW SIMULATOR -->
        <div class="eb-motion-widget">
          <div class="eb-widget-head">
            <span class="eb-widget-badge">🎙️ Mô Phỏng Buổi Phỏng Vấn Đảo Vai · Chị Mai &amp; Claude</span>
            <button type="button" class="eb-copy-btn" onclick="window.EbookApp.nextInterviewTurn()">▶ Bấm xem lượt hỏi tiếp theo</button>
          </div>
          <div style="display:grid;grid-template-columns:1.15fr 0.85fr;gap:14px;align-items:stretch">
            <div id="interviewChatStage" style="background:#fff;border:1.5px solid var(--border);border-radius:14px;padding:14px;font-size:13px">
              <div style="margin-bottom:10px;padding:9px 12px;background:var(--bg-alt);border-radius:10px">
                <strong style="color:var(--primary)">🤖 Claude hỏi (Câu 1/10):</strong><br>
                Bạn tên gì, muốn khách gọi mình thế nào?
              </div>
              <div style="margin-bottom:10px;padding:9px 12px;background:#EEFBF3;border-radius:10px">
                <strong style="color:#1E7E48">👩🏻‍🍳 Chị Mai trả lời:</strong><br>
                Mình tên Mai, chủ tiệm Bếp Mai, làm bánh ít đường 8 năm nay ở Đà Nẵng. Mình muốn xưng "Mai" và gọi khách là "chị/mẹ".
              </div>
              <div id="interviewNextTurn" style="padding:9px 12px;background:var(--bg-alt);border-radius:10px">
                <strong style="color:var(--primary)">🤖 Claude hỏi (Câu 2/10):</strong><br>
                Bạn làm nghề gì, được bao lâu rồi?
              </div>
            </div>
            <div style="background:linear-gradient(135deg,#58112B,#8C1642);color:#fff;border-radius:14px;padding:15px">
              <span style="font-size:10.5px;font-weight:850;color:#FFDE59;text-transform:uppercase">📄 ĐẦU RA TỰ ĐỘNG (CLAUDE.md)</span>
              <h4 style="font-size:15px;margin:4px 0 10px;color:#fff">Hồ sơ thương hiệu: Bếp Mai</h4>
              <ul style="list-style:none;font-size:12px;line-height:1.65;color:#FCE4EC;padding:0;margin:0">
                <li>✦ <strong>Chuyên môn:</strong> 8 năm làm bánh handmade ít đường</li>
                <li>✦ <strong>Khách hàng:</strong> Mẹ bỉm 25 đến 40 tuổi, lo sức khỏe gia đình</li>
                <li>✦ <strong>Khác biệt:</strong> Vị ngọt thanh tự nhiên, giao tận nhà</li>
                <li>✦ <strong>Giọng nói:</strong> Ấm áp, gần gũi, xưng "Mai"</li>
                <li>✦ <strong>Không bao giờ nói:</strong> Cam kết giảm cân thần tốc</li>
              </ul>
            </div>
          </div>
        </div>

        <h3 class="eb-h3">📋 Câu lệnh phỏng vấn 10 câu (Chép cả khung, dán vào Claude Desktop · Chat)</h3>
        ${renderPromptCard('Chương 1 · Phỏng vấn 10 câu tạo File CLAUDE.md tổng & Bản ngắn bộ nhớ', `Bạn là trợ lý xây dựng hồ sơ cá nhân và thương hiệu cho mình. Hãy phỏng vấn mình đúng 10 câu dưới đây. Mỗi lần chỉ hỏi 1 câu, chờ mình trả lời rồi mới hỏi tiếp. Câu nào mình trả lời chung chung, hỏi thêm 1 câu để lấy ví dụ cụ thể.

1. Bạn tên gì, muốn khách gọi mình thế nào?
2. Bạn làm nghề gì, được bao lâu rồi?
3. Bạn bán sản phẩm hoặc dịch vụ gì, giá khoảng bao nhiêu?
4. Khách hàng chính của bạn là ai?
5. Khách hay khen bạn điều gì nhất?
6. Bạn khác người cùng nghề ở điểm nào?
7. Vì sao bạn bắt đầu làm nghề này?
8. Bạn đang bán ở đâu: Facebook, TikTok, Shopee, cửa hàng?
9. Mục tiêu 3 đến 6 tháng tới của bạn là gì?
10. Giọng nói của bạn ra sao, điều gì bạn không bao giờ nói?

Hỏi xong 10 câu, làm 2 thứ:
A. File CLAUDE.md tổng: gom tất cả câu trả lời thành hồ sơ bằng Markdown, mỗi phần có tiêu đề, để mình tải về.
B. Một bản ngắn dưới 10 dòng để mình dán vào bộ nhớ của Claude.
Không thêm thành tích hay con số mình chưa nói. Chỗ nào bạn suy luận, ghi rõ (AI suy luận).
Bắt đầu với câu hỏi số 1.`)}

        <p class="eb-p" style="font-size:13px;color:var(--text-muted)">
          Chép một lần là đủ vì 10 câu hỏi đã nằm sẵn bên trong. Xong hồ sơ, hãy đọc lại và sửa những chỗ chưa giống mình trước khi lưu.
        </p>

        <h3 class="eb-h3">💾 Bước 3: Lưu ở đâu để Claude luôn nhớ?</h3>
        <div class="eb4-grid-2">
          <div class="eb4-card white">
            <span class="c-eyebrow">Hồ sơ đầy đủ</span>
            <h4>📖 File CLAUDE.md tổng</h4>
            <p><strong>Trong Chat:</strong> Tải lên phần tài liệu của Project (bước tiếp theo). Claude đọc mỗi khi bạn chat trong Project đó.</p>
            <p style="margin-top:6px"><strong>Trong Claude Code:</strong> Đặt ở thư mục dự án. Claude Code tự đọc file này mỗi khi mở dự án.</p>
          </div>
          <div class="eb4-card white">
            <span class="c-eyebrow">Ấn tượng chung</span>
            <h4>🔑 Bản ngắn cho Bộ nhớ (Memory)</h4>
            <p><strong>Cách 1:</strong> Vào <code>Settings › Your Claude › Manage</code> (cạnh <em>Your memory</em>), dán vào ô dặn Claude cần nhớ.</p>
            <p style="margin-top:6px"><strong>Cách 2:</strong> Gõ trong chat: <code>"Hãy ghi nhớ: [dán bản ngắn]"</code>. Bộ nhớ dùng cho mọi cuộc trò chuyện, kể cả ngoài Project.</p>
          </div>
        </div>

        <h3 class="eb-h3">🗂️ Bước 4 &amp; 5: Tạo Project (Kể một lần, dùng mãi · 5 chỗ cần bấm)</h3>
        <div class="eb4-callout pink">
          <strong>5 bước tạo ngăn tủ riêng cho thương hiệu:</strong><br>
          1. Vào <a href="https://claude.ai/projects" target="_blank" rel="noopener noreferrer" style="color:var(--primary);font-weight:800;text-decoration:underline">claude.ai/projects</a>, bấm <strong>+ New Project</strong>.<br>
          2. Đặt tên, ví dụ: <strong>"Thương hiệu Bếp Mai"</strong>.<br>
          3. Bấm <strong>Set project instructions</strong>, dán Lời dặn mẫu bên dưới, bấm <strong>Save</strong>.<br>
          4. Bấm nút <strong>+</strong> ở khu tài liệu (Knowledge), tải <strong>file CLAUDE.md tổng</strong> (và sau này thêm Brand Guideline .md từ Chương 3, bảng giá, logo).<br>
          5. Từ giờ mọi việc bài đăng, trang web, tin trả lời khách đều chat bên trong Project này!
        </div>

        ${renderPromptCard('Chương 1 · Bước 5 · Lời dặn mẫu dán vào ô Project instructions (sửa phần trong [ ])', `Bạn là trợ lý thương hiệu của [tên thương hiệu].
• Luôn đọc Hồ sơ thương hiệu trước khi làm bất cứ việc gì.
• Viết bằng tiếng Việt, giọng [ấm áp, gần gũi], xưng "[Mai]", gọi khách là "[chị/mẹ]".
• Không bịa giá, khuyến mãi, số liệu. Thiếu thông tin thì hỏi tôi.
• Phần nào bạn suy luận (không có nguồn hoặc dữ liệu thật), ghi rõ là (AI suy luận).
• Trả lời ngắn gọn, dùng từ dễ hiểu, không dùng thuật ngữ tiếng Anh nếu không cần.
• Mỗi khi đưa bản nháp, kết thúc bằng 1 câu hỏi xem tôi muốn sửa gì.`)}

        <h3 class="eb-h3">📲 Mở rộng: Phỏng vấn khách hàng thật qua Zalo</h3>
        <p class="eb-p">Bổ sung thêm góc nhìn thật từ khách quen (xóa tên/SĐT trước khi gửi lại cho Claude tìm câu khẩu hiệu đắt giá):</p>
        ${renderPromptCard('Câu lệnh soạn 7 câu hỏi phỏng vấn khách quen qua Zalo', `Soạn 7 câu hỏi ngắn để tôi hỏi khách quen qua Zalo, nhằm hiểu: vì sao họ chọn [tiệm của tôi], họ thích gì, chưa hài lòng gì.
Câu hỏi thân mật, không dẫn dắt, trả lời được trong 2 phút.`)}

        <div class="part-nav-footer" style="margin-top:24px">
          <button type="button" class="btn-step-prev" onclick="window.EbookApp.switchChapter('prep')">← Mở đầu &amp; Chuẩn bị</button>
          <button type="button" class="btn-step-next" onclick="window.EbookApp.switchChapter('ch2')">
            <span>Tiếp theo: Chương 2 · Tư duy &amp; Câu lệnh</span>
            <span>→</span>
          </button>
        </div>
      </article>

      <!-- ================================================================ -->
      <!-- CHƯƠNG 2: TƯ DUY & CÂU LỆNH (4 quy tắc · 4K · 4 mảnh · Câu nói tiếp · Tìm hiểu) -->
      <!-- ================================================================ -->
      <article class="eb-module" id="ebMod_ch2">
        <div class="eb-meta-strip">
          <div class="eb-meta-item">
            <small>Tư duy nền tảng</small>
            <strong>Bạn là chủ giao việc · AI là nhân viên thực thi</strong>
          </div>
          <div class="eb-meta-item">
            <small>Công thức độc quyền</small>
            <strong>4 Quy tắc · Công thức 4K · Câu lệnh 4 mảnh</strong>
          </div>
          <div class="eb-meta-item">
            <small>Nghiên cứu có nguồn</small>
            <strong>3 câu lệnh tìm hiểu khách hàng, đối thủ, xu hướng</strong>
          </div>
        </div>

        <h2 class="eb-h2">Chương 2: Tư duy và Câu lệnh giao việc cho AI</h2>
        <p class="eb-p">
          AI làm nhanh, không biết mệt, nhưng không tự biết doanh nghiệp, khách hàng hay gu của bạn. Phải dạy cho AI hiểu, không phải giao 1 lần là ra kết quả chuẩn ngay.
        </p>

        <div class="eb4-grid-4">
          <div class="eb4-card">
            <span class="c-eyebrow">Quy tắc 1</span>
            <h4>Dạy AI hiểu</h4>
            <p>Kể về bạn và thương hiệu một lần, dùng nhiều lần (Chương 1).</p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">Quy tắc 2</span>
            <h4>AI phỏng vấn trước</h4>
            <p>Đừng giao việc ngay; để AI hỏi lại cho đủ thông tin.</p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">Quy tắc 3</span>
            <h4>Chỉ ra điểm mù</h4>
            <p>Bắt AI phản biện ý tưởng, không chỉ khen và làm theo.</p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">Quy tắc 4</span>
            <h4>Sửa bằng 4K</h4>
            <p>Góp ý 4 bước để AI sửa đúng và lần sau không sai lại.</p>
          </div>
        </div>

        <div class="eb4-callout pink">
          <strong>🛡️ Câu thần chú thêm vào cuối mọi câu lệnh:</strong> <code>"Phần nào bạn suy luận, hãy ghi rõ là (AI suy luận)."</code>
        </div>

        <h3 class="eb-h3">1️⃣ Quy tắc 2: Để AI hỏi bạn trước khi làm</h3>
        <p class="eb-p">Gõ ngay "viết giúp mình bài đăng" thì kết quả chung chung. Nói việc mình muốn, rồi bảo AI hỏi lại (tối đa 7 câu):</p>
        ${renderPromptCard('Quy tắc 2 · Claude Desktop · Chat (Để AI phỏng vấn trước khi làm)', `Mình muốn bạn giúp mình [việc cần làm]. Trước khi làm, hãy phỏng vấn mình: hỏi từng lần một câu, tối đa 7 câu, về mục tiêu, người sẽ xem, giọng điệu, điều cần tránh và ví dụ mình thích. Khi đã đủ thông tin, hãy tóm tắt lại những gì bạn hiểu và chờ mình xác nhận rồi mới bắt đầu làm.`)}

        <h3 class="eb-h3">2️⃣ Quy tắc 3: Nhờ AI chỉ ra điểm mù tư duy</h3>
        <p class="eb-p">AI hay nghe theo và khen ý bạn. Muốn có phản biện thật, dùng sau khi bạn có ý tưởng hoặc kế hoạch:</p>
        ${renderPromptCard('Quy tắc 3 · Claude Desktop · Chat (Phản biện thẳng thắn chỉ ra điểm mù)', `Hãy đóng vai người phản biện thẳng thắn cho ý tưởng/kế hoạch ở trên. Không khen xã giao. Cho mình: (1) 3 điều mình đang mặc định là đúng nhưng chưa kiểm chứng, (2) 3 điểm mình có thể đang không nhìn thấy, (3) lý do mạnh nhất khiến kế hoạch này thất bại, (4) một cách làm khác tốt hơn nếu có. Với mỗi ý, nói rõ vì sao.`)}

        <h3 class="eb-h3">3️⃣ Quy tắc 4: AI làm sai? Sửa bằng Công thức 4K của Nguyễn Hoà</h3>
        <div class="eb-motion-widget">
          <div class="eb-widget-head">
            <span class="eb-widget-badge">🎛️ Tương tác · Công thức 4K (Khoanh · Kỳ vọng · Kiểm nguyên nhân · Khóa quy tắc)</span>
            <small style="font-size:12px;color:var(--text-muted);font-weight:700">Bấm vào từng chữ K để xem ví dụ thực tế</small>
          </div>
          <div class="k4-stepper">
            <button type="button" class="k4-btn active" onclick="window.EbookApp.select4K(1, this)">
              <span class="k-letter">K1</span><strong>Khoanh</strong><small style="font-size:11px;color:var(--text-muted)">Chỉ đúng chỗ sai</small>
            </button>
            <button type="button" class="k4-btn" onclick="window.EbookApp.select4K(2, this)">
              <span class="k-letter">K2</span><strong>Kỳ vọng</strong><small style="font-size:11px;color:var(--text-muted)">Nêu rõ điều muốn</small>
            </button>
            <button type="button" class="k4-btn" onclick="window.EbookApp.select4K(3, this)">
              <span class="k-letter">K3</span><strong>Kiểm nguyên nhân</strong><small style="font-size:11px;color:var(--text-muted)">Hỏi AI hiểu thế nào</small>
            </button>
            <button type="button" class="k4-btn" onclick="window.EbookApp.select4K(4, this)">
              <span class="k-letter">K4</span><strong>Khóa quy tắc</strong><small style="font-size:11px;color:var(--text-muted)">Ghi vào Project</small>
            </button>
          </div>
          <div id="k4DetailStage" style="background:#fff;border:1.5px solid #F1CAD8;border-radius:14px;padding:16px 18px">
            <div style="font-size:12px;font-weight:850;color:var(--primary);text-transform:uppercase;margin-bottom:4px">Bước 1 / 4 · KHOANH VÙNG LỖI SAI</div>
            <div style="font-size:15px;font-weight:800;color:var(--primary-dark);margin-bottom:6px">Chỉ đúng chỗ sai, tuyệt đối không nói chung chung "làm lại đi"</div>
            <p style="font-size:13.5px;color:var(--text-muted);margin:0">
              ❌ Sai: <em>"Bài này nghe chán quá, viết lại đi."</em><br>
              ✅ Đúng (Khoanh): <strong>"Câu mở đầu của đoạn 2 nghe quá quảng cáo và xa cách."</strong>
            </p>
          </div>
        </div>

        ${renderPromptCard('Quy tắc 4 · Câu lệnh 4K gộp đủ 4 bước (Claude Desktop · Chat)', `Chỗ này chưa đúng ý mình: [dán hoặc mô tả đúng chỗ sai]. Mình muốn [kết quả mong muốn]. Bạn hiểu yêu cầu của mình thế nào nên mới viết như vậy? Sau đó hãy viết lại, rồi cho mình một quy tắc ngắn để ghi vào hướng dẫn của Project (Chương 1), để lần sau bạn không sai như thế nữa.`)}

        <h3 class="eb-h3">🧩 4. Câu lệnh đầu tiên: Công thức 4 mảnh</h3>
        <div class="eb-motion-widget">
          <div class="eb-widget-head">
            <span class="eb-widget-badge">🧩 Máy Ghép Câu Lệnh 4 Mảnh Trực Quan</span>
            <small style="font-size:12px;color:var(--text-muted);font-weight:700">Chọn mẫu nghề nghiệp hoặc tự nhập thông tin của bạn</small>
          </div>
          <div class="puzzle-presets">
            <button type="button" class="puzzle-preset-btn active" onclick="window.EbookApp.loadPuzzlePreset('bepmai', this)">🧁 Chị Mai (Tiệm bánh ít đường)</button>
            <button type="button" class="puzzle-preset-btn" onclick="window.EbookApp.loadPuzzlePreset('creator', this)">🎬 Content Creator / Editor</button>
            <button type="button" class="puzzle-preset-btn" onclick="window.EbookApp.loadPuzzlePreset('marketing', this)">📈 Chuyên gia Marketing / Coach</button>
            <button type="button" class="puzzle-preset-btn" onclick="window.EbookApp.loadPuzzlePreset('shop', this)">🛍️ Chủ Shop Thời trang</button>
          </div>
          <div class="puzzle-grid-4">
            <div class="puzzle-piece-card">
              <label><span>1️⃣</span> Mảnh 1: Vai trò (AI đóng vai ai?)</label>
              <input type="text" id="pzRole" value="chuyên gia marketing cho các tiệm nhỏ" oninput="window.EbookApp.updatePuzzleOutput()">
            </div>
            <div class="puzzle-piece-card">
              <label><span>2️⃣</span> Mảnh 2: Bối cảnh (Mình là ai, bán gì, cho ai?)</label>
              <input type="text" id="pzContext" value="tiệm bánh handmade ở Đà Nẵng, bán bánh ít đường, khách là mẹ bỉm 25 đến 40 tuổi quan tâm sức khỏe gia đình" oninput="window.EbookApp.updatePuzzleOutput()">
            </div>
            <div class="puzzle-piece-card">
              <label><span>3️⃣</span> Mảnh 3: Việc cần làm (Cụ thể cần gì?)</label>
              <input type="text" id="pzTask" value="viết 5 câu khẩu hiệu" oninput="window.EbookApp.updatePuzzleOutput()">
            </div>
            <div class="puzzle-piece-card">
              <label><span>4️⃣</span> Mảnh 4: Kết quả (Dài bao nhiêu, giọng ra sao?)</label>
              <input type="text" id="pzResult" value="Mỗi câu dưới 10 chữ, giọng ấm áp, gần gũi. Ghi thêm 1 dòng giải thích vì sao chọn câu đó" oninput="window.EbookApp.updatePuzzleOutput()">
            </div>
          </div>
          <div class="eb-prompt-card" style="margin:0">
            <div class="eb-prompt-bar">
              <span class="eb-prompt-label">✨ Câu lệnh 4 mảnh đã ghép tự động của bạn</span>
              <button type="button" class="eb-copy-btn" onclick="window.EbookApp.copyDynamicPuzzle(this)"><span>📋 Chép câu lệnh đã ghép</span></button>
            </div>
            <div class="eb-prompt-body" id="pzLiveOutput">Bạn là chuyên gia marketing cho các tiệm nhỏ.
Tôi có tiệm bánh handmade ở Đà Nẵng, bán bánh ít đường, khách chủ yếu là mẹ bỉm 25 đến 40 tuổi quan tâm sức khỏe gia đình.
Hãy viết 5 câu khẩu hiệu.
Kết quả: Mỗi câu dưới 10 chữ, giọng ấm áp, gần gũi. Ghi thêm 1 dòng giải thích vì sao chọn câu đó.</div>
          </div>
        </div>

        ${renderPromptCard('Khuôn mẫu 4 mảnh để chép nhanh', `Bạn là [vai trò].
Tôi là [bạn làm nghề gì, bán gì, ở đâu], khách hàng của tôi là [ai].
Hãy [việc cần làm].
Kết quả: [dài bao nhiêu, trình bày thế nào, giọng văn ra sao].`)}

        <h3 class="eb-h3">💬 5. Những câu nói tiếp nên thuộc</h3>
        <div class="eb4-grid-2">
          <div class="eb4-card white">
            <span class="c-eyebrow">Khi kết quả chưa ưng</span>
            <p>• <code>"Chưa đúng ý. Tôi muốn [điều cụ thể]. Viết lại."</code></p>
            <p style="margin-top:6px">• <code>"Thích câu số 3. Viết thêm 5 câu theo hướng đó."</code></p>
            <p style="margin-top:6px">• <code>"Trước khi làm, hãy hỏi tôi những gì bạn cần biết."</code></p>
          </div>
          <div class="eb4-card white">
            <span class="c-eyebrow">Khi chưa chắc chắn</span>
            <p>• <code>"Tôi chưa biết, gợi ý cho tôi 3 lựa chọn."</code></p>
            <p style="margin-top:6px">• <code>"Ý nào trong câu trả lời trên bạn chưa chắc chắn? Đánh dấu giúp tôi."</code></p>
            <p style="margin-top:6px">• <code>"Phần nào bạn suy luận, hãy ghi rõ là (AI suy luận)."</code></p>
          </div>
        </div>

        <h3 class="eb-h3">🌐 6. Để AI đi tìm hiểu giúp bạn (3 câu lệnh mẫu)</h3>
        <div class="eb4-flow-strip">
          <span>Bạn viết thêm "tìm trên web"</span><span class="arrow">→</span>
          <span>Claude đọc nhiều trang</span><span class="arrow">→</span>
          <span>Bảng có link nguồn</span><span class="arrow">→</span>
          <span>Bạn mở link kiểm tra</span>
        </div>
        <div class="eb4-callout">
          <strong>⚠️ Quy tắc vàng:</strong> AI có thể sai. Con số, giá cả, tên người, luật lệ phải mở link nguồn kiểm tra. Không đưa được nguồn thì coi là gợi ý, không phải sự thật.
        </div>

        ${renderPromptCard('Tìm hiểu 1 · Hiểu khách hàng mục tiêu', `Tìm trên web và cho tôi biết: khách hàng [mô tả khách, ví dụ: mẹ bỉm 25 đến 40 tuổi ở Đà Nẵng] khi mua [sản phẩm] thường:
1. Lo lắng điều gì nhất?
2. Hay hỏi những câu gì?
3. Tìm mua ở đâu (Facebook, TikTok, Shopee...)?
Trình bày thành bảng ngắn, ghi nguồn cho từng ý.`)}

        ${renderPromptCard('Tìm hiểu 2 · Soi đối thủ & Tìm khoảng trống thị trường', `Tìm trên web 5 thương hiệu [ngành của bạn] tại [khu vực] đang làm tốt trên mạng xã hội.
Với mỗi thương hiệu cho biết: họ nói mình khác biệt ở điểm nào, giọng văn ra sao, điểm mạnh và điểm yếu.
Cuối cùng gợi ý 3 khoảng trống mà thương hiệu nhỏ như tôi có thể chiếm.`)}

        ${renderPromptCard('Tìm hiểu 3 · Bắt xu hướng TikTok & Facebook ngân sách thấp', `Tìm trên web các xu hướng nội dung [ngành của bạn] gần đây trên TikTok và Facebook.
Chọn 5 xu hướng phù hợp với tiệm nhỏ, ngân sách thấp. Mỗi xu hướng cho 1 ý tưởng video cụ thể.`)}

        <div class="part-nav-footer" style="margin-top:24px">
          <button type="button" class="btn-step-prev" onclick="window.EbookApp.switchChapter('ch1')">← Chương 1: Hồ sơ</button>
          <button type="button" class="btn-step-next" onclick="window.EbookApp.switchChapter('ch3')">
            <span>Tiếp theo: Chương 3 · Làm web &amp; Skill</span>
            <span>→</span>
          </button>
        </div>
      </article>

      <!-- ================================================================ -->
      <!-- CHƯƠNG 3: LÀM WEB & SKILL (Brand Guideline · Mô hình · GitHub · frontend-design · Quy tắc · Go Live · Đóng gói & Huấn luyện Skill) -->
      <!-- ================================================================ -->
      <article class="eb-module" id="ebMod_ch3">
        <div class="eb-meta-strip">
          <div class="eb-meta-item">
            <small>Video thực chiến · 23:02</small>
            <strong>Brand Guideline PDF → Stitch → Claude Code → GitHub &amp; 3D</strong>
          </div>
          <div class="eb-meta-item">
            <small>Bước 1 – 5</small>
            <strong>15 câu Brand Discovery · Chọn mô hình · Skill frontend-design</strong>
          </div>
          <div class="eb-meta-item">
            <small>Hoàn thiện &amp; Nhân bản</small>
            <strong>7 Quy tắc web · GitHub Pages · Huấn luyện Skill</strong>
          </div>
        </div>

        <h2 class="eb-h2">Chương 3: Làm web chuẩn thương hiệu &amp; Đóng gói Skill</h2>

        <!-- VIDEO THỰC CHIẾN LÀM WEB BẰNG AI (XEM TRỰC TIẾP · ẨN LINK DRIVE · KÈM PHÂN TÍCH & TRỌN BỘ PROMPT) -->
        <section class="ekk-setup-video-section eb-web-ai-video-section" aria-label="Video thực chiến làm web bằng AI và bộ Prompt dùng trong video">
          <div class="ekk-setup-video-top">
            <div class="ekk-setup-video-top-title">
              <h4>🎬 Video Thực Chiến: Tự Làm Website Bằng AI Từ A–Z (23:02)</h4>
              <small>Xem trực tiếp ngay tại đây (bấm <strong>Phóng to</strong> để xem toàn màn hình), theo dõi tóm tắt quy trình và chép đúng 8 câu Prompt Nguyễn Hoà dùng trong video ở ngay bên dưới.</small>
            </div>
          </div>

          <div class="ekk-video-card eb-web-ai-card">
            <div class="ekk-video-card-head">
              <div class="ekk-video-card-title">
                <div class="ekk-os-icon" aria-hidden="true">🌐</div>
                <div>
                  <strong>Thực chiến làm Website chuẩn thương hiệu với Claude Code + Google Stitch</strong>
                  <span>23:02 · Full HD 1080p · Xem trực tiếp trong Ebook</span>
                </div>
              </div>
              <button type="button" class="ekk-video-expand-btn" onclick="window.EbookApp.openVideoTheater('web_ai')">⛶ Phóng to</button>
            </div>

            <div class="eb-drive-player-wrap" oncontextmenu="return false">
              <iframe
                id="webAiDriveFrame"
                class="eb-drive-iframe"
                src="${WEB_AI_DRIVE_EMBED_URL}"
                title="Video thực chiến làm website bằng AI từ Brand Guideline đến GitHub Pages"
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowfullscreen
                loading="lazy"
                referrerpolicy="no-referrer"></iframe>
              <div class="eb-drive-popout-shield" aria-hidden="true">
                <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>Ebook</span>
              </div>
            </div>

            <div class="ekk-video-card-foot">
              <small>Quy trình thật trên thương hiệu Edit Không Khó · Từ 15 câu hỏi đến link GitHub Pages &amp; thẻ 3D</small>
              <button type="button" class="ekk-jump-prompt-btn" onclick="window.EbookApp.scrollToSection('webAiVideoPrompts')">📋 8 Prompt dùng trong video ↓</button>
            </div>
          </div>

          <!-- PHÂN TÍCH VIDEO THEO TỪNG CHẶNG -->
          <div class="eb-video-analysis-box">
            <div class="eb-analysis-head">
              <span class="eb-analysis-badge">🧭 Phân tích quy trình 5 chặng trong video</span>
              <small>Nắm mạch làm việc trước khi bấm chép Prompt để biết từng lệnh dán vào đâu</small>
            </div>

            <div class="eb4-flow-strip" style="margin:10px 0 14px">
              <span>1. Xuất PDF 15 câu</span><span class="arrow">→</span>
              <span>2. Khung đầu Claude Code</span><span class="arrow">→</span>
              <span>3. Vẽ UI trên Stitch</span><span class="arrow">→</span>
              <span>4. Xuất ZIP cho Claude code</span><span class="arrow">→</span>
              <span>5. Lên GitHub &amp; Nâng 3D</span>
            </div>

            <div class="eb-timeline-grid">
              <div class="eb-timeline-item">
                <span class="eb-time-chip">00:00 – 02:53</span>
                <strong>Chặng 1 · Tạo file PDF Bộ nhận diện</strong>
                <p>Vào Ngáo Brand Discovery trả lời đủ 15 câu (nên điền kỹ phần mô tả sản phẩm/dịch vụ), chọn layout, chép prompt đưa vào <strong>Claude Chat</strong> lấy JSON rồi dán ngược lại web để tải file PDF về máy.</p>
              </div>
              <div class="eb-timeline-item">
                <span class="eb-time-chip">02:54 – 04:32</span>
                <strong>Chặng 2 · Dựng nhanh bản nháp trên Claude Code</strong>
                <p>Chuyển sang tab <strong>Code</strong> trên Claude Desktop, tạo thư mục riêng trên máy (VD: <code>website test</code>), chọn <strong>Opus mức trung bình</strong> để đỡ tốn token, tải file PDF lên và gõ <em>Prompt 1</em>. Đây là đường ngắn nhất cho người mới.</p>
              </div>
              <div class="eb-timeline-item">
                <span class="eb-time-chip">04:33 – 06:32 &amp; 09:36 – 12:32</span>
                <strong>Chặng 3 · Thiết kế UI đẹp + Mobile bằng Google Stitch</strong>
                <p>Vào <code>stitch.google.com</code> (chế độ <strong>Agent</strong>), tải file PDF lên và gõ <em>Prompt 2</em> để AI vẽ giao diện kèm bản điện thoại, sau đó thêm các trang phụ (<em>Prompt 5</em>). Xong giữ <code>Cmd/Ctrl + lăn chuột</code> thu nhỏ, quét chọn hết màn hình rồi bấm <strong>Export → ZIP</strong> (máy nào không xuất được ZIP thì chọn Figma hoặc AI Studio).</p>
              </div>
              <div class="eb-timeline-item">
                <span class="eb-time-chip">06:33 – 09:35 &amp; 12:33 – 16:23</span>
                <strong>Chặng 4 · Phỏng vấn ngược &amp; Chuyển ZIP sang code thật</strong>
                <p>Dùng <em>Prompt 4</em> để Claude Code hỏi ngược lại thông tin bán hàng (câu kỹ thuật không rành cứ chọn mục <em>Recommended</em>). Sau đó tải file <code>.zip</code> từ Stitch lên kèm <em>Prompt 6</em> để AI viết code chạy thật. Chỗ nào chưa ưng, chụp ảnh màn hình thả thẳng vào chat để sửa từng phần.</p>
              </div>
              <div class="eb-timeline-item eb-timeline-item-wide">
                <span class="eb-time-chip">16:24 – 23:02</span>
                <strong>Chặng 5 · Public lên GitHub Pages &amp; Nâng cấp giao diện 3D từ Pinterest</strong>
                <p>Gõ <em>Prompt 7</em> để Claude Code đẩy web lên <strong>GitHub Pages</strong> lấy link công khai miễn phí gửi khách xem ngay (muốn làm SEO từ khoá lâu dài thì mua thêm tên miền riêng <code>.com/.vn</code>). Để web nổi bật hơn, vào <strong>Pinterest</strong> tìm <code>web design 3D</code> hoặc <code>web design + [ngành nghề tiếng Anh]</code>, sao chép ảnh mẫu dán vào Claude Code cùng <em>Prompt 8</em>.</p>
              </div>
            </div>

            <div class="eb4-callout pink" style="margin:14px 0 0">
              <strong>📌 3 lưu ý quan trọng trong video:</strong><br>
              • <strong>Giữ kỹ thư mục code trên máy tính:</strong> Mất thư mục dự án là không thể mở lại để chỉnh sửa web trực tiếp.<br>
              • <strong>Sửa lỗi bằng ảnh chụp màn hình:</strong> Bấm <code>Cmd + Shift + 4</code> (Mac) hoặc <code>Win + Shift + S</code> (Windows) chụp đúng vùng lệch/lỗi, thả vào Claude Code và ghi <code>"Phần này sửa cho tôi thành [yêu cầu cụ thể]"</code>.<br>
              • <strong>Không tắt máy khi AI đang code nhiều trang:</strong> Bước đọc file ZIP từ Stitch thường chạy từ vài phút đến 15–20 phút tùy máy.
            </div>
          </div>

          <!-- TRỌN BỘ PROMPT DÙNG TRONG VIDEO -->
          <div class="eb-video-prompts-box" id="webAiVideoPrompts">
            <div class="eb-analysis-head" style="margin-bottom:12px">
              <span class="eb-analysis-badge">⚡ Trọn bộ 8 câu Prompt Nguyễn Hoà dùng trong video</span>
              <small>Bấm <strong>Chép câu lệnh</strong> và thay phần trong ngoặc <code>[...]</code> bằng thông tin thương hiệu của bạn</small>
            </div>

            ${renderPromptCard('Prompt 1 · 03:54 · Claude Code (Tab Code · đính kèm file PDF Brand Guideline)', `Tạo 1 website theo bộ nhận diện thương hiệu này`)}

            ${renderPromptCard('Prompt 2 · 05:14 · Google Stitch (stitch.google.com · chế độ Agent · đính kèm PDF)', `Tôi cần phân tích file PDF này và tạo thành 1 website bán [khoá học / sản phẩm của bạn] cho tôi, trang chủ không được quá dài, đầy đủ các thẻ, gợi ý thêm những phần cần bổ sung, làm thêm phiên bản cho điện thoại...`)}

            ${renderPromptCard('Prompt 3 · 06:51 · Claude Code (Mở xem nhanh bản demo vừa dựng)', `mở demo lên`)}

            ${renderPromptCard('Prompt 4 · 07:25 · Claude Code (Kỹ thuật Phỏng vấn ngược để AI hỏi đủ thông tin bán hàng)', `HÃY phỏng vấn tôi để lấy thêm thông tin để làm 1 website bán hàng: hình ảnh, sản phẩm tôi bán....`)}

            ${renderPromptCard('Prompt 5 · 10:09 · Google Stitch (Yêu cầu vẽ thêm các trang phụ cho website)', `Add Trang chi tiết khóa học
add trang thanh toán
add trang quản lý khoá học cá nhân`)}

            ${renderPromptCard('Prompt 6 · 12:44 · Claude Code (Đính kèm file .zip tải từ Google Stitch)', `đọc file Zip và code lại giao diện và thông tin tôi đưa: [điền thông tin sản phẩm, giá bán, SĐT/Zalo hoặc bỏ phần ngoặc này để AI dựng bản demo trước]`)}

            ${renderPromptCard('Prompt 7 · 16:26 · Claude Code (Đưa web lên mạng công khai miễn phí bằng GitHub Pages)', `tôi muốn public web lên cho mn xem được, và dùng tên miền github`)}

            ${renderPromptCard('Prompt 8 · 19:52 · Claude Code (Dán kèm ảnh mẫu tìm trên Pinterest: "web design 3D")', `Tôi muốn thiết kế thẻ website dạng 3D như hình`)}

            <p class="eb-p" style="font-size:13px;color:var(--text-muted);margin:10px 0 0">
              <strong>Mẹo mở rộng trong video:</strong> Bạn có thể chèn thêm hiệu ứng bằng câu ngắn như <code>"Thêm hiệu ứng tuyết rơi / animation chuyển động cho website"</code> hoặc tìm ảnh tham khảo trên Pinterest theo công thức <code>web design + [ngành nghề bằng tiếng Anh]</code>.
            </p>
          </div>
        </section>

        <h3 class="eb-h3">🎨 Bước 1 &amp; 2: Từ 15 câu hỏi đến Brand Guideline (.md &amp; PDF)</h3>
        <div class="eb4-flow-strip">
          <span>1. Trả lời 15 câu (chọn hình)</span><span class="arrow">→</span>
          <span>2. Xuất PDF &amp; File .md (4 layout)</span><span class="arrow">→</span>
          <span>3. Nạp .md vào Project &amp; Giao việc</span>
        </div>

        <div class="eb-survey-hero-card">
          <div class="eb-survey-left">
            <div class="eb-survey-icon">🎓</div>
            <div>
              <div class="eb-survey-badge-wrap">
                <span class="eb-survey-badge">CÔNG CỤ CHÍNH THỨC · KHẢO SÁT ĐỊNH VỊ 15 CÂU</span>
                <span class="eb-survey-pill">BẢN HỌC VIÊN</span>
              </div>
              <h3 class="eb-survey-title">Mở file NGAO Brand Discovery: Trả lời 15 câu &amp; Tải Markdown .md ngay</h3>
              <p class="eb-survey-sub">
                Nhìn hình chọn đáp án trực quan, chọn 1 trong 4 layout khóa sẵn, xuất PDF 24 slide để xem và Tải Markdown (.md) cho Claude đọc chuẩn 100%.
              </p>
            </div>
          </div>
          <a href="brand-discovery.html" target="_blank" rel="noopener noreferrer" class="eb-survey-cta-btn">
            <span>Mở khảo sát 15 câu</span>
            <span class="cta-arrow">→</span>
          </a>
        </div>

        <div class="brand-presets-box">
          <div class="brand-presets-header">
            <span class="brand-presets-title">🎨 4 Bộ Preset Layout Khóa Sẵn Trong Khảo Sát 15 Câu (Bấm để xem)</span>
            <small style="color:var(--text-muted);font-size:12px;font-weight:700">Đổi Preset không làm mất câu trả lời khảo sát</small>
          </div>
          <div class="brand-preset-cards">
            <button type="button" class="preset-card-btn active" id="pCard_B" onclick="window.EbookApp.selectBrandPreset('B', this)">
              <span class="preset-code-pill">PRESET B</span><strong class="preset-name">Corporate Clean</strong>
              <span class="preset-desc">Nền sáng, tối giản, thanh lịch, chuẩn B2B / Cố vấn.</span>
            </button>
            <button type="button" class="preset-card-btn" id="pCard_C" onclick="window.EbookApp.selectBrandPreset('C', this)">
              <span class="preset-code-pill">PRESET C</span><strong class="preset-name">Editorial Split</strong>
              <span class="preset-desc">Chia đôi 50/50 đậm chất tạp chí cao cấp, lifestyle.</span>
            </button>
            <button type="button" class="preset-card-btn" id="pCard_D" onclick="window.EbookApp.selectBrandPreset('D', this)">
              <span class="preset-code-pill">PRESET D</span><strong class="preset-name">Visual First</strong>
              <span class="preset-desc">Hình ảnh điện ảnh tràn viền cho Creator &amp; Filmmaker.</span>
            </button>
            <button type="button" class="preset-card-btn" id="pCard_E" onclick="window.EbookApp.selectBrandPreset('E', this)">
              <span class="preset-code-pill">PRESET E</span><strong class="preset-name">Modular Grid</strong>
              <span class="preset-desc">Khung lưới Swiss Style kỷ luật cho Founder &amp; Tech.</span>
            </button>
          </div>
          <div class="preset-detail-drawer" id="presetDetailDrawer">
            <div style="font-size:32px" id="presetDetailIcon">🏢</div>
            <div>
              <div class="preset-detail-tag" id="presetDetailTag">PRESET B · CORPORATE CLEAN</div>
              <div style="font-size:13.5px;color:var(--text);font-weight:700;margin:3px 0" id="presetDetailDesc">
                Tông màu xanh Navy, Slate &amp; Trắng tuyết. Cặp font Sans-serif sắc sảo, khoảng trắng thoáng đãng, toát lên sự chuyên nghiệp và uy tín cho chuyên gia đào tạo, tư vấn tài chính, luật và doanh nhân.
              </div>
            </div>
          </div>
        </div>

        <p class="eb-p"><strong>Nhờ Claude viết nội dung cho file 15 câu:</strong> Trong file 15 câu bấm <em>Sao chép JSON</em> → dán vào Claude kèm câu lệnh sau → dán JSON trả về vào ô dán JSON → bấm <em>Áp dụng nội dung AI</em> → xuất PDF và <code>.md</code>:</p>
        ${renderPromptCard('Chương 3 · Bước 2 · Nhờ Claude điền nội dung JSON cho file 15 câu', `Dưới đây là JSON khảo sát Brand Discovery của mình. Đọc 15 câu trả lời và viết nội dung Brand Guideline.
Trả về đúng MỘT khối JSON theo ai_content_return_contract trong file: giữ nguyên format và template_id, chỉ điền các ô trong fields. Không thêm chữ ngoài JSON, không tự dàn trang PDF.
Mục mình chọn Nhờ AI gợi ý: đưa 2 đến 3 phương án kèm lý do, ghi rõ AI ĐỀ XUẤT.
Không bịa khách hàng, số liệu, thành tích.

[Dán JSON vừa sao chép từ file 15 câu]`)}

        <h3 class="eb-h3">🧭 Bước 3: Nhờ AI chọn mô hình và công cụ làm web</h3>
        ${renderPromptCard('Chương 3 · Bước 3 · Tư vấn mô hình & công cụ web phù hợp (trong Project thương hiệu)', `Dựa vào file CLAUDE.md tổng và Brand Guideline trong Project, tư vấn mô hình web phù hợp cho mình.
So sánh 3 lựa chọn: (1) trang giới thiệu 1 trang, (2) web nhiều trang, (3) web bán hàng có giỏ hàng.
Với mỗi lựa chọn cho biết: hợp với ai, cần chuẩn bị gì, làm bằng công cụ nào, chi phí duy trì ước tính, độ khó.
Phần nào bạn suy luận, ghi rõ (AI suy luận). Thiếu thông tin thì hỏi mình tối đa 3 câu.
Cuối cùng đề xuất 1 lựa chọn cho mình và lý do.`)}

        <div class="eb-table-wrap">
          <table class="eb-table">
            <thead>
              <tr><th>Công cụ</th><th>Hợp khi</th><th>Ghi chú</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Trang web trong Claude Chat</strong></td><td>Trang giới thiệu 1 trang, thử nhanh</td><td>Có link chia sẻ ngay, nằm trên tên miền của Claude</td></tr>
              <tr><td><strong>Claude Code + GitHub Pages</strong></td><td>Web chính thức, sửa nhiều file</td><td>Cần gói trả phí; gắn được tên miền riêng</td></tr>
              <tr><td><strong>Nền tảng có sẵn (WordPress, Shopify...)</strong></td><td>Bán hàng, giỏ hàng, thanh toán</td><td>Claude viết nội dung, hướng dẫn từng bước</td></tr>
            </tbody>
          </table>
        </div>

        <h3 class="eb-h3">🐙 Kiến thức nền: GitHub là gì?</h3>
        <div class="eb4-grid-3">
          <div class="eb4-card white">
            <span class="c-eyebrow">Kho lưu (Repository)</span>
            <h4>Kho lưu trên mạng</h4>
            <p>Nơi cất file và thư mục của một dự án. Mỗi dự án là một kho (repository).</p>
          </div>
          <div class="eb4-card white">
            <span class="c-eyebrow">Git &amp; GitHub</span>
            <h4>Nhớ mọi lần sửa</h4>
            <p>Mỗi lần lưu là một mốc, hỏng thì quay về bản cũ. Git làm trên máy bạn, GitHub là nơi đưa lên mạng.</p>
          </div>
          <div class="eb4-card white">
            <span class="c-eyebrow">2 chế độ</span>
            <h4>Công khai hoặc Riêng tư</h4>
            <p>Công khai: ai cũng xem được. Riêng tư: chỉ bạn và người bạn mời.</p>
          </div>
        </div>
        <p class="eb-p" style="font-size:13px;color:var(--text-muted)">
          Trong khóa này bạn gặp GitHub ở 2 chỗ: <strong>tải Skill</strong> từ kho <code>github.com/anthropics/skills</code>, và <strong>đưa web lên mạng</strong> bằng GitHub Pages.
        </p>

        <h3 class="eb-h3">✨ Bước 4: Skill giúp web đẹp, không na ná web AI (frontend-design &amp; Kiểm duyệt Skill)</h3>
        <p class="eb-p">
          <strong><code>frontend-design</code></strong> là Skill chính thức của Anthropic giúp thiết kế giao diện có bản sắc riêng, tránh kiểu web AI giống nhau. Trong Claude app xem ở <code>Customize › Skills</code> rồi bật lên; trong Claude Code dán câu lệnh sau:
        </p>
        ${renderPromptCard('Chương 3 · Bước 4 · Cài skill frontend-design chính thức từ Anthropic (Claude Code)', `Cài skill frontend-design từ kho chính thức github.com/anthropics/skills. Từ giờ khi làm giao diện web, dùng skill này cùng Brand Guideline trong dự án. Báo mình khi đã cài xong và skill nằm ở đâu.`)}

        <p class="eb-p"><strong>Nhờ AI tìm Skill thay vì tự mò</strong> (1. Nói việc cần làm → 2. AI tìm nguồn uy tín → 3. AI đọc và báo rủi ro → 4. Bạn chọn và duyệt):</p>
        ${renderPromptCard('Tìm tối đa 3 skill uy tín trước khi quyết định cài (Claude · bật tìm kiếm web)', `Mình cần một skill cho Claude để [làm web đẹp theo thương hiệu]. Hãy tìm giúp mình:
1. Tìm ở kho chính thức github.com/anthropics/skills trước. Kho khác chỉ lấy khi có nhiều người dùng và còn được cập nhật.
2. Chọn tối đa 3 skill hợp nhất. Mỗi skill cho biết: tên, làm được gì, ai viết, cập nhật lần cuối khi nào, link.
3. Đọc file SKILL.md và các file đi kèm, báo mình có gì đáng ngờ không (xoá file, gửi dữ liệu ra ngoài, tải thứ lạ).
4. Chưa cài gì cả. Đề xuất 1 skill kèm lý do rồi chờ mình chọn.`)}

        <div class="eb4-callout">
          <strong>🛡️ Skill là phần mềm nhỏ: luôn kiểm 4 tiêu chí trước khi cài</strong> (Nguồn chính thức Anthropic hoặc người quen · Đúng việc cần · Đọc kỹ <code>SKILL.md</code> và file đi kèm · Còn được cập nhật gần đây). Anthropic khuyên chỉ dùng skill do chính bạn tạo hoặc từ Anthropic.
        </div>
        ${renderPromptCard('Kiểm tra toàn bộ nội dung SKILL.md trước khi cài vào máy (Claude Code)', `Cài skill [tên skill] từ [link kho trên GitHub]. Trước khi cài, hiện cho mình toàn bộ nội dung SKILL.md và các file đi kèm, nói bằng tiếng Việt skill này sẽ làm gì trên máy mình. Chờ mình gõ "đồng ý" mới cài vào thư mục skill cá nhân của Claude Code. Cài xong thử bằng một việc nhỏ và báo kết quả.`)}

        <h3 class="eb-h3">📸 Bước 5: Thông tin bán hàng (Chụp ảnh là xong)</h3>
        <p class="eb-p">Brand Guideline chỉ có màu, chữ, giọng. Web còn cần: <strong>3 sản phẩm nổi bật</strong> (tên, giá, ảnh thật), <strong>2 đến 3 cảm nhận thật của khách</strong> (đã che tên/SĐT), <strong>SĐT/Zalo/địa chỉ/giờ mở cửa</strong>, <strong>link MXH</strong> và <strong>file logo gốc</strong> (PNG nền trong hoặc SVG). Chụp ảnh menu/bảng giá gửi bằng nút <code>+</code> kèm lệnh sau:</p>
        ${renderPromptCard('Chương 3 · Bước 5 · Chuyển ảnh bảng giá / menu sang Markdown sạch (Claude Chat)', `Mình gửi ảnh [bảng giá / menu / ảnh sản phẩm]. Hãy:
1. Chép lại thành bảng: tên sản phẩm, giá, đơn vị, ghi chú.
2. Viết cho mỗi sản phẩm 1 câu mô tả dưới 20 chữ, theo giọng trong Hồ sơ thương hiệu.
3. Chữ nào trong ảnh mờ hoặc không chắc, ghi [CHƯA ĐỌC RÕ], không tự đoán.
Trả kết quả bằng Markdown để mình lưu vào Project.`)}

        <h3 class="eb-h3">📏 Quy tắc làm web cho thương hiệu (Đầy đủ 7 mục · Dán vào cuối Project instructions)</h3>
        ${renderPromptCard('Quy tắc làm web cho thương hiệu (Trọn bộ phần 1/2 + 2/2 · Project instructions)', `QUY TẮC LÀM WEB CHO THƯƠNG HIỆU

1. THEO BRAND GUIDELINE
• Chỉ dùng màu (mã HEX), font, giọng nói, logo trong file Brand Guideline .md của Project. Không tự đổi.
• Mục nào ghi AI ĐỀ XUẤT, AI_SUGGEST, DRAFT, CHƯA DUYỆT hoặc CHƯA XÁC MINH: hỏi mình trước khi dùng.
• Logo concept (DRAFT) không dùng làm logo chính thức. Chưa có file logo gốc thì ghi tên thương hiệu bằng chữ.
• Font trong Brand Guideline không dùng được trên web hoặc chưa có tên: chọn font Google Fonts gần giống nhất, có hỗ trợ tiếng Việt, và báo mình.
• Cỡ chữ trong Brand Guideline là cỡ cho trang trình chiếu. Web dùng cỡ chữ theo mục 3.

2. TRANG CHỦ NGẮN
• Tối đa 6 phần, theo thứ tự: mở đầu (khẩu hiệu + 1 nút hành động chính), sản phẩm/dịch vụ nổi bật, câu chuyện ngắn, cảm nhận khách, câu hỏi thường gặp (nếu có), liên hệ.
• Mỗi đoạn tối đa 3 câu. Nội dung dài thì để trang riêng hoặc bỏ.
• Nút hành động chính phải thấy ngay màn hình đầu tiên, không cần cuộn.

3. CO DÃN THEO MÀN HÌNH
• Làm cho điện thoại trước, rồi máy tính bảng, máy tính.
• Chữ nội dung tối thiểu 16px. Nút đủ to để bấm bằng ngón tay. Không bắt người xem kéo ngang.
• Chữ và nền phải đủ tương phản để đọc rõ ngoài nắng.

4. TÍNH NĂNG CƠ BẢN PHẢI CÓ
• Menu đầu trang, bấm vào nhảy tới từng phần; trên điện thoại thu gọn thành nút ☰.
• Nút liên hệ nổi cố định ở góc màn hình (Zalo hoặc gọi điện), luôn thấy khi cuộn.
• Phần liên hệ: số điện thoại bấm là gọi được, Zalo, địa chỉ kèm link Google Maps, giờ mở cửa.
• Link mạng xã hội (Facebook, TikTok...).
• Nút quay lên đầu trang.
• Logo nhỏ trên tab trình duyệt, tiêu đề và mô tả trang để Google và khi chia sẻ link hiển thị đúng.

5. KHÔNG LÀM
• Đăng nhập, giỏ hàng, thanh toán online.
• Hiệu ứng chuyển động nặng, nhạc tự phát, cửa sổ bật lên.

6. KHÔNG BỊA
• Giá, cảm nhận khách, số liệu, chứng nhận chưa có thì để ô trống ghi [CẦN BỔ SUNG].
• Ảnh: dùng ảnh mình gửi. Chưa có thì để khung trống, ghi rõ cần ảnh gì. Ảnh nén nhẹ để trang mở nhanh.

7. LÀM XONG TỰ KIỂM TRA
• Xem ở khổ điện thoại và máy tính, bấm thử mọi nút và link.
• Báo mình danh sách chỗ còn [CẦN BỔ SUNG].`)}

        <h3 class="eb-h3">🚀 Làm trang, sửa như nói với thợ &amp; Đưa web lên GitHub Pages</h3>
        ${renderPromptCard('Câu lệnh tạo trang web giới thiệu 1 trang (trong Project thương hiệu)', `Dựa vào Hồ sơ thương hiệu, làm cho tôi một trang web giới thiệu một trang.
Gồm: phần mở đầu có khẩu hiệu, câu chuyện thương hiệu, 3 sản phẩm nổi bật, cảm nhận khách hàng, nút "Nhắn Zalo đặt hàng" dẫn tới [số Zalo].
Màu sắc và giọng văn theo Hồ sơ. Xem đẹp trên điện thoại.
Chỗ nào thiếu thông tin thật (giá, cảm nhận khách) thì để ô trống có ghi chú, không tự bịa.`)}

        <div class="eb4-callout pink">
          <strong>🛠️ Sửa như nói với thợ:</strong>
          <code>"Đổi màu nền sang kem nhạt, chữ tiêu đề to hơn."</code> ·
          <code>"Phần giới thiệu dài quá, rút còn 3 câu."</code> ·
          <code>"Thay cảm nhận khách bằng 3 câu này: [dán câu thật]."</code> ·
          <code>"Thêm ảnh này vào phần sản phẩm."</code> (kèm ảnh).<br>
          <strong>Chia sẻ nhanh:</strong> Mở trang, bấm <strong>Share</strong>, sao chép link gửi khách (chỉ bạn thấy cho tới khi bấm Share).
        </div>

        ${renderPromptCard('Đưa web lên mạng chính thức bằng GitHub Pages (Claude Code · khu vực Code)', `Cho website này go live bằng GitHub Pages. Kiểm tra máy đã có git và GitHub CLI chưa, thiếu thì cài giúp mình; mình sẽ tự đăng nhập GitHub. Tạo kho lưu trữ tên <tên-github>.github.io, chỉ đẩy các file của trang web lên (không đưa ho-so.md), rồi bật GitHub Pages. Báo mình đường link khi trang đã chạy.`)}

        <h3 class="eb-h3">⚡ Đóng gói &amp; Huấn luyện Skill: Dạy Claude một lần, dùng mãi</h3>
        <div class="eb4-grid-2">
          <div class="eb4-card white">
            <span class="c-eyebrow">Project (Ngăn tủ)</span>
            <h4>Chứa thông tin thương hiệu</h4>
            <p>Bạn là ai, thương hiệu ra sao. Chỉ dùng bên trong Project đó (VD: Hồ sơ thương hiệu Bếp Mai).</p>
          </div>
          <div class="eb4-card white">
            <span class="c-eyebrow">Skill (Công thức làm việc)</span>
            <h4>Chứa quy trình làm việc lặp lại</h4>
            <p>Làm việc X theo các bước nào. Dùng ở mọi cuộc trò chuyện (VD: kịch bản video 30s, báo giá, trả lời tin hỏi giá).</p>
          </div>
        </div>

        ${renderPromptCard('Câu lệnh đóng gói Skill mới (Claude Desktop · Chat)', `Tôi muốn tạo một skill từ cách làm [viết kịch bản video 30 giây] mà tôi hay làm.
Skill cần: [hỏi tôi chủ đề video, viết câu mở đầu 3 giây, kịch bản dạng bảng, danh sách cảnh quay, phụ đề và caption].
Luôn theo giọng văn thương hiệu của tôi.
Hãy hỏi tôi thêm những gì bạn cần biết, rồi tạo skill để tôi lưu lại.`)}

        <p class="eb-p">
          <strong>Skill lần đầu luôn chưa chuẩn, phải huấn luyện 3 đến 5 vòng</strong> (mỗi vòng chỉ sửa đúng một chuyện theo công thức 4K):
        </p>
        <div class="eb4-flow-strip">
          <span>1. Cho ăn 2 đến 3 mẫu thật</span><span class="arrow">→</span>
          <span>2. Thử ở phiên mới</span><span class="arrow">→</span>
          <span>3. Chấm theo tiêu chí</span><span class="arrow">→</span>
          <span>4. Cập nhật đúng 1 chỗ</span>
        </div>

        ${renderPromptCard('Huấn luyện Skill 1 · Lúc tạo Skill: Cho ăn mẫu thật (đính kèm 3 bài mẫu)', `Mình gửi kèm 3 bài mình tự viết và thấy hài lòng.
Đọc kỹ rồi rút ra: cách mở đầu, độ dài câu, cách xuống dòng, từ mình hay dùng, từ mình không bao giờ dùng.
Viết phần đó vào skill thành quy tắc rõ ràng, kèm 1 ví dụ đúng và 1 ví dụ sai cho mỗi quy tắc.
Trước khi viết, hỏi mình tối đa 3 câu nếu còn chỗ chưa chắc.`)}

        ${renderPromptCard('Huấn luyện Skill 2 · Sau mỗi lần thử: Sửa đúng một chỗ', `Cập nhật skill [tên skill].
Chỗ chưa đạt: [mở đầu dài 3 câu mới vào việc].
Mình muốn: [vào thẳng việc ngay câu đầu, tối đa 12 chữ].
Thêm vào skill 1 quy tắc cho việc này kèm ví dụ đúng và ví dụ sai.
Nói lại cho mình phần nào trong skill vừa đổi, đừng sửa chỗ khác.`)}

        <p class="eb-p" style="font-size:13px;color:var(--text-muted)">
          Mẹo chốt: Khi skill đã chạy đúng ý, ghi thêm dòng cuối: <code>"Việc nào chưa chắc thì hỏi mình trước khi làm."</code>
        </p>

        <div class="part-nav-footer" style="margin-top:24px">
          <button type="button" class="btn-step-prev" onclick="window.EbookApp.switchChapter('ch2')">← Chương 2: Tư duy &amp; Câu lệnh</button>
          <button type="button" class="btn-step-next" onclick="window.EbookApp.switchChapter('ch4')">
            <span>Tiếp theo: Chương 4 · Edit video (EKK)</span>
            <span>→</span>
          </button>
        </div>
      </article>

      <!-- ================================================================ -->
      <!-- CHƯƠNG 4: EDIT VIDEO (Setup Win/Mac Video Trực Tiếp · 4 Prompt · /ekk-phu-de · 6 Thư mục · Công thức 6 ô) -->
      <!-- ================================================================ -->
      <article class="eb-module" id="ebMod_ch4">
        <div class="eb-meta-strip">
          <div class="eb-meta-item">
            <small>Chương 4 · Cần Claude Code</small>
            <strong>Để Claude dựng video &amp; xuất phụ đề .srt ngay trên máy</strong>
          </div>
          <div class="eb-meta-item">
            <small>Yêu cầu</small>
            <strong>Claude Code (Gói Pro+) · Win 10+ / macOS 13+</strong>
          </div>
          <div class="eb-meta-item">
            <small>Quy trình 5 bước an toàn</small>
            <strong>Kiểm tra → Cài → Skill phụ đề → 6 Thư mục → Dựng 6 ô</strong>
          </div>
        </div>

        <h2 class="eb-h2">Chương 4: Edit video cùng Claude Code (Hệ thống EKK)</h2>
        <div class="eb4-flow-strip">
          <span>1. Kiểm tra máy</span><span class="arrow">→</span>
          <span>2. Cài thứ thiếu</span><span class="arrow">→</span>
          <span>3. Skill phụ đề</span><span class="arrow">→</span>
          <span>4. Thư mục 6 ngăn</span><span class="arrow">→</span>
          <span>5. Ra lệnh dựng (6 ô)</span>
        </div>

        <h3 class="eb-h3">🧰 Công cụ cốt lõi để xử lý Video &amp; Giọng nói tiếng Việt</h3>
        <div class="eb-table-wrap">
          <table class="eb-table">
            <thead>
              <tr><th>Công cụ cần có</th><th>Dùng để</th><th>Nguồn chính thức</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1. Node.js LTS và npm</strong></td><td>Chạy công cụ nhỏ viết bằng JavaScript</td><td><a href="https://nodejs.org" target="_blank" rel="noopener noreferrer" style="color:var(--primary);font-weight:700">nodejs.org</a></td></tr>
              <tr><td><strong>2. Git</strong></td><td>Lưu lịch sử thay đổi, quay lại bản cũ khi hỏng</td><td><a href="https://git-scm.com" target="_blank" rel="noopener noreferrer" style="color:var(--primary);font-weight:700">git-scm.com</a></td></tr>
              <tr><td><strong>3. FFmpeg và FFprobe</strong></td><td>Cắt, ghép, đổi định dạng video; đọc thông tin file</td><td><a href="https://ffmpeg.org" target="_blank" rel="noopener noreferrer" style="color:var(--primary);font-weight:700">ffmpeg.org</a></td></tr>
              <tr><td><strong>4. whisper.cpp &amp; model ggml-base.bin</strong></td><td>Nghe lời nói trong video, chuyển thành chữ (~148 MB, có tiếng Việt)</td><td><a href="https://github.com/ggml-org/whisper.cpp" target="_blank" rel="noopener noreferrer" style="color:var(--primary);font-weight:700">github.com/ggml-org/whisper.cpp</a></td></tr>
            </tbody>
          </table>
        </div>

        <!-- 2 KHUNG VIDEO SETUP XEM TRỰC TIẾP TRÊN WEB (WINDOWS & MACOS) -->
        <div class="ekk-setup-video-section">
          <div class="ekk-setup-video-top">
            <div class="ekk-setup-video-top-title">
              <h4>🎬 Video Hướng Dẫn Setup Trực Tiếp (Windows &amp; macOS)</h4>
              <small>Chỉ làm phần dành cho máy của bạn. Bấm Play xem Full HD ngay tại web (có nút <strong>Phóng to</strong>), sau đó copy 2 câu Prompt bên dưới.</small>
            </div>
          </div>

          <div class="ekk-setup-video-grid">
            <div class="ekk-video-card">
              <div class="ekk-video-card-head">
                <div class="ekk-video-card-title">
                  <div class="ekk-os-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#C82061"><path d="M3 5.55 10.35 4.5v7.05H3V5.55Zm8.45-1.2L21 3v8.55h-9.55V4.35ZM3 12.6h7.35v7.05L3 18.6v-6Zm8.45 0H21V21l-9.55-1.35V12.6Z"/></svg>
                  </div>
                  <div>
                    <strong>Setup Windows</strong>
                    <span>11:05 · Full HD 1080p</span>
                  </div>
                </div>
                <button type="button" class="ekk-video-expand-btn" onclick="window.EbookApp.openVideoTheater('win')">⛶ Phóng to</button>
              </div>
              <div class="ekk-video-frame">
                <video
                  id="ekkVideoWin"
                  class="ekk-native-video"
                  width="1280"
                  height="720"
                  controls
                  playsinline
                  loading="lazy"
                  preload="metadata"
                  poster="assets/video/poster_win.jpg"
                  onplay="window.EbookApp.onSetupVideoPlay('win')">
                  <source src="assets/video/setup_win.mp4" type="video/mp4">
                  Trình duyệt của bạn không hỗ trợ phát video HTML5.
                </video>
              </div>
              <div class="ekk-video-card-foot">
                <small>Win 10/11 · WinGet</small>
                <button type="button" class="ekk-jump-prompt-btn" onclick="window.EbookApp.switchOS('win', true)">📋 2 Prompt Windows ↓</button>
              </div>
            </div>

            <div class="ekk-video-card">
              <div class="ekk-video-card-head">
                <div class="ekk-video-card-title">
                  <div class="ekk-os-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#701A39"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83ZM15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3Z"/></svg>
                  </div>
                  <div>
                    <strong>Setup macOS</strong>
                    <span>09:15 · Full HD 1080p</span>
                  </div>
                </div>
                <button type="button" class="ekk-video-expand-btn" onclick="window.EbookApp.openVideoTheater('mac')">⛶ Phóng to</button>
              </div>
              <div class="ekk-video-frame">
                <video
                  id="ekkVideoMac"
                  class="ekk-native-video"
                  width="1280"
                  height="720"
                  controls
                  playsinline
                  loading="lazy"
                  preload="metadata"
                  poster="assets/video/poster_mac.jpg"
                  onplay="window.EbookApp.onSetupVideoPlay('mac')">
                  <source src="assets/video/setup_mac.mp4" type="video/mp4">
                  Trình duyệt của bạn không hỗ trợ phát video HTML5.
                </video>
              </div>
              <div class="ekk-video-card-foot">
                <small>Apple Silicon &amp; Intel</small>
                <button type="button" class="ekk-jump-prompt-btn" onclick="window.EbookApp.switchOS('mac', true)">📋 2 Prompt macOS ↓</button>
              </div>
            </div>
          </div>
        </div>

        <!-- BƯỚC 1 & 2: INTERACTIVE OS SWITCHER (WINDOWS vs MAC vs BOTH) -->
        <div class="eb-motion-widget" id="ekkPromptsSection">
          <div class="eb-widget-head">
            <span class="eb-widget-badge">💻 Bước 1 &amp; 2 · 2 Câu Prompt Setup Chuẩn Cho Windows &amp; Mac</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="puzzle-preset-btn active" id="osBtnWin" onclick="window.EbookApp.switchOS('win')">🪟 Windows (2 Prompt)</button>
              <button type="button" class="puzzle-preset-btn" id="osBtnMac" onclick="window.EbookApp.switchOS('mac')">🍎 macOS (2 Prompt)</button>
              <button type="button" class="puzzle-preset-btn" id="osBtnBoth" onclick="window.EbookApp.switchOS('both')">📑 Xem cả Win &amp; Mac</button>
            </div>
          </div>

          <div id="osPaneWin">
            <div class="ekk-os-section-banner">
              <span>🪟</span>
              <span>BỘ 2 PROMPT SETUP CHO MÁY WINDOWS (Chạy Bước 1 trước, xem báo cáo rồi mới chạy Bước 2)</span>
            </div>
            ${renderPromptCard('WINDOWS · Bước 1 · Kiểm tra máy Windows (Chỉ đọc · Dán vào Claude Code)', `EKK · KIỂM TRA MÁY WINDOWS (CHỈ ĐỌC)

1. MỤC TIÊU
Kiểm tra máy đã có các công cụ sau chưa và có chạy được không:
Node.js LTS + npm, Git, FFmpeg + FFprobe, whisper.cpp (whisper-cli), model Whisper ggml-base.bin.
Tôi không biết lập trình. Bạn tự chạy lệnh, không yêu cầu tôi mở PowerShell/CMD.
2. PHẠM VI: CHỈ ĐỌC
• KHÔNG cài, gỡ, nâng cấp, tải hoặc xoá bất cứ thứ gì.
• KHÔNG sửa PATH, Registry, cấu hình hay file nào.
• KHÔNG chạy lệnh cần quyền Administrator.
• Chỉ dùng lệnh đọc thông tin (version, where, Get-Command, winget list...).
• Nếu WinGet hỏi đồng ý điều khoản, KHÔNG tự đồng ý: dừng phần WinGet và ghi CẦN XÁC MINH.
• Nếu một kiểm tra buộc phải thay đổi máy mới làm được, bỏ qua và ghi CẦN XÁC MINH.
3. THỰC HIỆN
• Ghi lại phiên bản Windows, bản Home hay Pro, kiến trúc CPU (x64/ARM64).
• Kiểm tra WinGet có chạy được không.
• Hyper-V và ảo hoá CPU: chỉ dùng cách không cần Admin (systeminfo, Get-CimInstance Win32_Processor). Không dùng Get-WindowsOptionalFeature.
• Với từng công cụ: tìm trong PATH, trong danh sách phần mềm đã cài (winget list, Apps) và các vị trí thông dụng (Program Files, AppData, WinGet Packages/Links, C:\\ffmpeg, %USERPROFILE%\\EKK).
• whisper.cpp: tìm cả whisper-cli.exe và tên cũ main.exe.
• Chạy thử lệnh phiên bản (hoặc --help nếu công cụ không có lệnh phiên bản) để xác nhận chạy được thật, không chỉ thấy file.
• Phát hiện cài nhiều bản, PATH xung đột hoặc cài đặt dở dang.
• Model: tìm ggml-base.bin và kích thước file (khoảng 148 MB). File ggml-base.en.bin là bản chỉ tiếng Anh, không tính là PASS. Không tải model để so sánh.
4. PHÂN LOẠI
• PASS: có và chạy được.
• THIẾU: không tìm thấy sau khi kiểm tra đủ các vị trí.
• CẦN XÁC MINH: có dấu vết nhưng lỗi, nhiều bản, hoặc chưa chắc chắn.
Không đoán. Thứ gì chưa kiểm chứng được thì ghi CẦN XÁC MINH và nêu lý do.

5. BÀN GIAO
Bảng tiếng Việt: Công cụ | Phiên bản | Đường dẫn | Trạng thái | Ghi chú
Cuối báo cáo nêu ngắn gọn:
• Thông tin máy: Windows, bản Home/Pro, CPU, WinGet, Hyper-V/ảo hoá.
• Công cụ còn THIẾU.
• Công cụ CẦN XÁC MINH và lý do.
• Kết luận: máy này phù hợp quay "máy sạch" trực tiếp hay nên dùng máy ảo.`)}

            ${renderPromptCard('WINDOWS · Bước 2 (Sau khi trả kết quả) · Cài công cụ còn thiếu', `EKK · CÀI CÔNG CỤ CÒN THIẾU (WINDOWS)

1. MỤC TIÊU
Cài các công cụ báo THIẾU trong báo cáo kiểm tra vừa rồi, để máy có đủ:
Node.js LTS + npm, Git, FFmpeg + FFprobe, whisper.cpp (whisper-cli), model ggml-base.bin.
Tôi không biết lập trình. Bạn tự chạy lệnh.
2. PHẠM VI
• Chỉ cài thứ đang THIẾU. Không gỡ, không nâng cấp thứ đã PASS.
• Thứ CẦN XÁC MINH: báo tôi phương án xử lý, chờ tôi chọn.
• Chỉ dùng nguồn chính thức:
+ Node.js, Git, FFmpeg: qua WinGet. Tra đúng ID bằng winget show trước khi cài.
+ whisper.cpp: trang Releases chính thức github.com/ggml-org/whisper.cpp, bản whisper-bin-x64.zip, giải nén vào %USERPROFILE%\\EKK\\whisper.
+ Model: huggingface.co/ggerganov/whisper.cpp, file ggml-base.bin, lưu vào %USERPROFILE%\\EKK\\models.
• TRƯỚC MỖI LẦN CÀI HOẶC TẢI: báo tên, nguồn, dung lượng, nơi lưu, rồi chờ tôi gõ "đồng ý".
• Không chạy quyền Administrator nếu tôi chưa đồng ý.
• Chỉ sửa PATH của tài khoản người dùng, không sửa PATH hệ thống. Báo trước khi sửa.
• Máy ARM64: dừng phần whisper.cpp và báo tôi.
3. THỰC HIỆN
Cài lần lượt từng công cụ. Sau mỗi công cụ, chạy lệnh phiên bản để xác nhận ngay.
4. KIỂM TRA CUỐI
• Chạy lại toàn bộ bài kiểm tra chỉ đọc. Mọi công cụ phải PASS.
• Thử thật: dùng FFmpeg tạo một file âm thanh ngắn 3 giây, rồi cho whisper-cli đọc file đó bằng model ggml-base.bin. Lệnh chạy hết không báo lỗi là đạt.

5. BÀN GIAO
• Bảng: Công cụ | Phiên bản | Đường dẫn | Trạng thái.
• Danh sách mọi thay đổi đã làm trên máy (cài gì, lưu ở đâu, PATH thêm dòng nào).
• Cách gỡ từng thứ nếu muốn quay lại như cũ.`)}
          </div>

          <div id="osPaneMac" style="display:none">
            <div class="ekk-os-section-banner">
              <span>🍎</span>
              <span>BỘ 2 PROMPT SETUP CHO MÁY MAC (Chạy Bước 1 trước, xem báo cáo rồi mới chạy Bước 2)</span>
            </div>
            ${renderPromptCard('MAC · Bước 1 · Kiểm tra máy Mac (Chỉ đọc · Dán vào Claude Code)', `EKK · KIỂM TRA MÁY MAC (CHỈ ĐỌC)

1. MỤC TIÊU
Kiểm tra máy đã có các công cụ sau chưa và có chạy được không:
Homebrew, Node.js LTS + npm, Git, FFmpeg + FFprobe, whisper.cpp (whisper-cli), model Whisper ggml-base.bin.
Tôi không biết lập trình. Bạn tự chạy lệnh, không yêu cầu tôi mở Terminal.
2. PHẠM VI: CHỈ ĐỌC
• KHÔNG cài, gỡ, nâng cấp, tải hoặc xoá bất cứ thứ gì. KHÔNG chạy brew install, brew upgrade, brew update.
• KHÔNG sửa PATH hay file cấu hình (.zshrc, .zprofile).
• KHÔNG dùng sudo, không hỏi và không nhập mật khẩu máy.
• Git: kiểm tra xcode-select -p TRƯỚC. Nếu chưa có Command Line Tools, KHÔNG chạy git --version (lệnh này bật hộp thoại cài đặt); ghi THIẾU.
• Nếu một kiểm tra buộc phải thay đổi máy mới làm được, bỏ qua và ghi CẦN XÁC MINH.
3. THỰC HIỆN
• Ghi lại phiên bản macOS, chip Apple Silicon (arm64) hay Intel (x86_64), dung lượng ổ còn trống.
• Homebrew: có không, nằm ở /opt/homebrew (Apple Silicon) hay /usr/local (Intel), brew --version chạy được không.
• Với từng công cụ: tìm trong PATH (which -a), trong brew list và các vị trí thông dụng (/opt/homebrew/bin, /usr/local/bin, ~/EKK, Applications).
• whisper.cpp: tìm cả whisper-cli và tên cũ whisper-cpp.
• Chạy thử lệnh phiên bản (hoặc --help) để xác nhận chạy được thật, không chỉ thấy file.
• Phát hiện cài nhiều bản (ví dụ Node cài cả qua Homebrew lẫn bộ cài .pkg hoặc nvm), PATH xung đột.
• Model: tìm ggml-base.bin (khoảng 148 MB) trong ~/EKK, thư mục Homebrew và Downloads. ggml-base.en.bin là bản chỉ tiếng Anh, không tính PASS. Không tải model.
4. PHÂN LOẠI
• PASS: có và chạy được.
• THIẾU: không tìm thấy sau khi kiểm tra đủ các vị trí.
• CẦN XÁC MINH: có dấu vết nhưng lỗi, nhiều bản, hoặc chưa chắc chắn.
Không đoán. Thứ gì chưa kiểm chứng được thì ghi CẦN XÁC MINH và nêu lý do.

5. BÀN GIAO
Bảng tiếng Việt: Công cụ | Phiên bản | Đường dẫn | Trạng thái | Ghi chú
Cuối báo cáo nêu ngắn gọn:
• Thông tin máy: macOS, chip, Homebrew, dung lượng trống.
• Công cụ còn THIẾU.
• Công cụ CẦN XÁC MINH và lý do.
• Kết luận: máy này quay "máy sạch" trực tiếp được không, hay nên tạo tài khoản người dùng macOS mới hoặc dùng máy ảo.`)}

            ${renderPromptCard('MAC · Bước 2 (Sau khi trả kết quả) · Cài công cụ còn thiếu', `EKK · CÀI CÔNG CỤ CÒN THIẾU (MAC)

1. MỤC TIÊU
Cài các công cụ báo THIẾU trong báo cáo kiểm tra vừa rồi, để máy có đủ:
Node.js LTS + npm, Git, FFmpeg + FFprobe, whisper.cpp (whisper-cli), model ggml-base.bin.
Tôi không biết lập trình. Bạn tự chạy lệnh.
2. PHẠM VI
• Chỉ cài thứ đang THIẾU. Không gỡ, không nâng cấp thứ đã PASS.
• Thứ CẦN XÁC MINH: báo tôi phương án xử lý, chờ tôi chọn.
• Nếu máy CHƯA có Homebrew: không tự cài. Đưa tôi đúng dòng lệnh chính thức từ brew.sh, giải thích ngắn, để tôi tự dán vào Terminal và tự gõ mật khẩu máy. Không bao giờ hỏi hay nhập mật khẩu của tôi.
• Cài qua Homebrew: Node.js (tra phiên bản LTS hiện tại trên nodejs.org rồi chọn đúng gói), git, ffmpeg, whisper-cpp.
• Model: huggingface.co/ggerganov/whisper.cpp, file ggml-base.bin, lưu vào ~/EKK/models.
• TRƯỚC MỖI LẦN CÀI HOẶC TẢI: báo tên, nguồn, dung lượng, nơi lưu, rồi chờ tôi gõ "đồng ý".
• Không dùng sudo. Không chạy brew upgrade cho toàn bộ máy.
• Nếu cần thêm vào PATH: chỉ sửa ~/.zprofile, báo trước dòng sẽ thêm.
• Nếu Homebrew phải tự biên dịch whisper-cpp từ mã nguồn, báo tôi trước vì có thể mất rất lâu.
3. THỰC HIỆN
Cài lần lượt từng công cụ. Sau mỗi công cụ, chạy lệnh phiên bản để xác nhận ngay.
4. KIỂM TRA CUỐI
• Chạy lại toàn bộ bài kiểm tra chỉ đọc. Mọi công cụ phải PASS.
• Thử thật: dùng FFmpeg tạo một file âm thanh ngắn 3 giây, rồi cho whisper-cli đọc file đó bằng model ggml-base.bin. Lệnh chạy hết không báo lỗi là đạt.

5. BÀN GIAO
• Bảng: Công cụ | Phiên bản | Đường dẫn | Trạng thái.
• Danh sách mọi thay đổi đã làm trên máy (cài gì, lưu ở đâu, dòng nào thêm vào ~/.zprofile).
• Cách gỡ từng thứ nếu muốn quay lại như cũ.`)}
          </div>
        </div>

        <h3 class="eb-h3">🎬 Bước 3: Tạo Skill <code>/ekk-phu-de</code> làm phụ đề tiếng Việt (.srt)</h3>
        ${renderPromptCard('Chương 4 · Bước 3 · Tạo Skill ekk-phu-de (Dán vào Claude Code)', `EKK · TẠO SKILL "ekk-phu-de" (TẠO PHỤ ĐỀ TIẾNG VIỆT)

1. MỤC TIÊU
Tạo một skill cá nhân tên ekk-phu-de. Khi tôi gõ /ekk-phu-de kèm đường dẫn video, skill tạo file phụ đề .srt tiếng Việt nằm cạnh video.

2. PHẠM VI
• Lưu skill tại %USERPROFILE%\\.claude\\skills\\ekk-phu-de\\SKILL.md.
• Dùng FFmpeg, whisper-cli và model ggml-base.bin đã cài trong %USERPROFILE%\\EKK.
• Không sửa, không ghi đè video gốc. File tạm để trong thư mục tạm và xoá sau khi xong.
• Không cài thêm gì. Thiếu công cụ thì báo tôi.

3. THỰC HIỆN
• Viết SKILL.md có phần mô tả (description) nói rõ khi nào dùng skill.
• Các bước trong skill: tách âm thanh từ video (16 kHz, mono) → chạy whisper-cli với tiếng Việt, xuất .srt → đặt tên file .srt trùng tên video → báo đường dẫn.
• Viết hướng dẫn trong skill bằng tiếng Việt dễ hiểu để tôi đọc lại được.

4. KIỂM TRA
• Hỏi tôi một video ngắn 10 đến 20 giây có lời nói tiếng Việt, rồi chạy thử /ekk-phu-de.
• Mở file .srt, kiểm tra có chữ và có mốc thời gian.
• Lỗi thì sửa skill và chạy lại đến khi đạt.

5. BÀN GIAO
• Đường dẫn SKILL.md, cách gọi skill, kết quả chạy thử.
• Ghi rõ chất lượng phụ đề đạt mức nào và chỗ nào cần tôi đọc lại trước khi đăng.`)}

        <div class="eb4-callout pink">
          <strong>🍎 Lưu ý cho máy Mac:</strong> Thêm dòng này vào đầu câu lệnh trên: <code>"Máy mình là Mac: skill lưu ở ~/.claude/skills/ekk-phu-de/SKILL.md, công cụ cài qua Homebrew, model nằm ở ~/EKK/models."</code>
        </div>

        <h3 class="eb-h3">📁 Bước 4: Mỗi video một dự án, 6 ngăn giống nhau</h3>
        <div class="eb-motion-widget">
          <div class="eb-widget-head">
            <span class="eb-widget-badge">📁 Cây 6 Thư Mục Dự Án Video Chuẩn EKK (Bấm để xem quy tắc từng ngăn)</span>
          </div>
          <div class="folder-tree-grid">
            <button type="button" class="folder-node-btn active" onclick="window.EbookApp.inspectFolder(1, this)"><span>🔒</span><code>01_Raw</code></button>
            <button type="button" class="folder-node-btn" onclick="window.EbookApp.inspectFolder(2, this)"><span>🎞️</span><code>02_Broll</code></button>
            <button type="button" class="folder-node-btn" onclick="window.EbookApp.inspectFolder(3, this)"><span>👁️</span><code>03_Tham-chieu</code></button>
            <button type="button" class="folder-node-btn" onclick="window.EbookApp.inspectFolder(4, this)"><span>🎨</span><code>04_Brand-guideline</code></button>
            <button type="button" class="folder-node-btn" onclick="window.EbookApp.inspectFolder(5, this)"><span>🎵</span><code>05_Sound-effect</code></button>
            <button type="button" class="folder-node-btn" onclick="window.EbookApp.inspectFolder(6, this)"><span>✅</span><code>06_Final</code></button>
          </div>
          <div id="folderDetailPanel" style="background:#fff;border:1.5px solid #F1CAD8;border-radius:14px;padding:14px 16px;font-size:13px">
            <strong style="color:var(--primary-dark)">🔒 01_Raw · Video gốc vừa quay</strong>
            <p style="margin:5px 0 0;color:var(--text-muted)">Chứa toàn bộ footage gốc từ máy quay/điện thoại. <strong>Quy tắc bất khả xâm phạm trong CLAUDE.md:</strong> AI chỉ được đọc để tách âm thanh hoặc cắt cảnh, <em>tuyệt đối không bao giờ sửa, ghi đè hay xoá file trong 01_Raw</em>.</p>
          </div>
        </div>

        ${renderPromptCard('Chương 4 · Bước 4 · Câu lệnh tạo 6 thư mục dự án video + CLAUDE.md (Claude Code)', `EKK · TẠO THƯ MỤC DỰ ÁN VIDEO

1. MỤC TIÊU
Tạo bộ thư mục chuẩn cho dự án video tên [ten-du-an],
nằm trong [Documents/EKK-Projects] của tài khoản máy tính này.

2. PHẠM VI
• Chỉ tạo thư mục mới và file CLAUDE.md. Không di chuyển, đổi tên, xoá file có sẵn.
• Nếu thư mục dự án đã tồn tại: dừng, báo tôi, không ghi đè.
• Tên thư mục giữ đúng như dưới đây: không dấu, không khoảng trắng.

3. THỰC HIỆN
Tạo đúng 6 thư mục:
01_Raw: video gốc vừa quay
02_Broll: cảnh phụ chèn minh hoạ
03_Tham-chieu: video mẫu để học phong cách
04_Brand-guideline: hồ sơ thương hiệu, logo, màu, font
05_Sound-effect: nhạc nền, hiệu ứng âm thanh
06_Final: video đã xuất

Tạo CLAUDE.md ở thư mục gốc dự án, ghi ngắn gọn (dưới 30 dòng):
• Mỗi thư mục dùng để chứa gì.
• Không bao giờ sửa, ghi đè hoặc xoá file trong 01_Raw.
• Video xuất ra chỉ lưu trong 06_Final; file tạm không để lẫn vào các thư mục trên.
• 03_Tham-chieu chỉ để học phong cách, không cắt ghép vào video thành phẩm.
• Luôn đọc 04_Brand-guideline trước khi làm chữ, màu, phụ đề.

4. KIỂM TRA
Liệt kê lại cây thư mục vừa tạo, xác nhận đủ 6 thư mục và CLAUDE.md.

5. BÀN GIAO
Đường dẫn thư mục dự án, cây thư mục, nội dung CLAUDE.md.`)}

        <h3 class="eb-h3">🎞️ Bước 5: Ra lệnh thế nào để ra video đẹp (Công thức 6 ô)</h3>
        <div class="eb4-grid-3">
          <div class="eb4-card">
            <span class="c-eyebrow">Ô 1 · Nền tảng</span>
            <h4>Khung hình &amp; Thời lượng</h4>
            <p>TikTok, Reels hay YouTube; tỉ lệ 9:16 hay 16:9; dài bao nhiêu giây.</p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">Ô 2 · Nguồn</span>
            <h4>Cảnh quay đầu vào</h4>
            <p>Lấy cảnh nào trong <code>01_Raw</code> và <code>02_Broll</code>.</p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">Ô 3 · Phong cách</span>
            <h4>Nhịp cắt &amp; Nhận diện</h4>
            <p>Nhịp cắt theo <code>03_Tham-chieu</code>; chữ, màu theo <code>04_Brand-guideline</code>.</p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">Ô 4 · Âm thanh</span>
            <h4>Giọng nói &amp; Nhạc nền</h4>
            <p>Nhạc trong <code>05_Sound-effect</code> nhỏ hơn giọng; giọng đều âm lượng.</p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">Ô 5 · Chữ &amp; Phụ đề</span>
            <h4>Dễ đọc trên điện thoại</h4>
            <p>Cỡ to, nằm 1/3 dưới, không che mặt nhân vật.</p>
          </div>
          <div class="eb4-card">
            <span class="c-eyebrow">Ô 6 · Đầu ra &amp; Duyệt</span>
            <h4>Kế hoạch trước khi xuất</h4>
            <p>Xuất vào <code>06_Final</code>; nói kế hoạch trước, gửi 5 khung hình để duyệt.</p>
          </div>
        </div>
        <div class="eb4-callout">
          <strong>💡 Nguyên tắc vàng khi dựng video bằng AI:</strong> Luôn bắt Claude nói kế hoạch dựng trước (giây nào giữ, giây nào cắt) và chờ bạn đồng ý. <strong>Sửa kế hoạch rẻ hơn sửa video.</strong>
        </div>

        ${renderPromptCard('Chương 4 · Bước 5 · Câu lệnh dựng video mẫu (Claude Code · mở trong thư mục dự án video)', `Dựng video trong 01_Raw thành bản ngắn cho TikTok.
• Khung 9:16, 1080x1920, dài 30 đến 45 giây.
• Giữ đoạn nói rõ ý nhất. Cắt khoảng lặng dài và câu nói vấp.
• Nhịp cắt theo video mẫu trong 03_Tham-chieu. Chữ và màu theo 04_Brand-guideline.
• Phụ đề tiếng Việt bằng skill ekk-phu-de: chữ to, nằm 1/3 dưới, không che mặt.
• Nhạc nền trong 05_Sound-effect, nhỏ hơn giọng nói. Giọng nói đều âm lượng.
• Xuất vào 06_Final, tên file có ngày. Không sửa file gốc.

Trước khi làm: liệt kê kế hoạch dựng từng đoạn (giây nào giữ, giây nào cắt) và chờ mình đồng ý.
Làm xong: chụp 5 khung hình ở các mốc để mình xem, báo những chỗ bạn chưa chắc.`)}

        <p class="eb-p" style="font-size:13px;color:var(--text-muted)">
          <strong>Sửa như nói với thợ:</strong> <code>"Đoạn giây 12 đến 15 bỏ đi."</code> · <code>"Phụ đề to hơn, đổi màu theo màu chính."</code>
        </p>

        <div class="part-nav-footer" style="margin-top:24px">
          <button type="button" class="btn-step-prev" onclick="window.EbookApp.switchChapter('ch3')">← Chương 3: Làm web &amp; Skill</button>
          <button type="button" class="btn-step-next" onclick="window.EbookApp.switchChapter('ch5')">
            <span>Tiếp theo: Chương 5 · .md và JSON</span>
            <span>→</span>
          </button>
        </div>
      </article>

      <!-- ================================================================ -->
      <!-- CHƯƠNG 5: .MD VÀ JSON (Khi nào dùng loại nào) -->
      <!-- ================================================================ -->
      <article class="eb-module" id="ebMod_ch5">
        <div class="eb-meta-strip">
          <div class="eb-meta-item">
            <small>Markdown (.md)</small>
            <strong>Người đọc dễ, AI đọc tốt · Dùng thường xuyên</strong>
          </div>
          <div class="eb-meta-item">
            <small>JSON</small>
            <strong>Phần mềm đọc chính xác · Dùng khi công cụ yêu cầu</strong>
          </div>
          <div class="eb-meta-item">
            <small>Word / PDF / Excel</small>
            <strong>Dùng khi gửi khách hàng, in ấn hoặc cộng trừ số liệu</strong>
          </div>
        </div>

        <h2 class="eb-h2">Chương 5: File .md và JSON (Khi nào dùng loại nào?)</h2>
        <div class="eb-table-wrap">
          <table class="eb-table">
            <thead>
              <tr><th>Tiêu chí</th><th>Markdown (.md)</th><th>JSON</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Ai đọc</strong></td><td>Người đọc dễ, AI cũng đọc tốt</td><td>Phần mềm đọc chính xác; người đọc hơi khó</td></tr>
              <tr><td><strong>Trông thế nào</strong></td><td><code># Tiêu đề</code>, <code>**chữ đậm**</code>, gạch đầu dòng, bảng</td><td><code>{ "tên ô": "giá trị" }</code> trong ngoặc nhọn</td></tr>
              <tr><td><strong>Dùng khi</strong></td><td>Hồ sơ, ghi chú, file bàn giao, tài liệu cho Project</td><td>Đưa vào web, bảng tính, công cụ tự động, file 15 câu</td></tr>
              <tr><td><strong>Ví dụ trong khóa</strong></td><td><code>CLAUDE.md</code> tổng, Brand Guideline <code>.md</code>, <code>BAN_GIAO.md</code></td><td>JSON khảo sát 15 câu, danh sách sản phẩm</td></tr>
              <tr><td><strong>Người mới</strong></td><td><strong>Dùng thường xuyên</strong></td><td>Chỉ khi một công cụ yêu cầu</td></tr>
            </tbody>
          </table>
        </div>

        <h3 class="eb-h3">📄 Muốn lưu lại và dùng lại cho AI: xin file .md</h3>
        ${renderPromptCard('Chương 5 · Câu lệnh xuất file Markdown (.md)', `Tổng hợp Hồ sơ thương hiệu vừa phỏng vấn thành Markdown, có tiêu đề cho từng phần.
Lưu thành file ho-so-thuong-hieu.md để tôi tải về.`)}
        <p class="eb-p" style="font-size:13px;color:var(--text-muted)">
          Mở bằng Notepad hay TextEdit đều đọc được, chép sang chỗ khác không bị vỡ tiêu đề và bảng.
        </p>

        <h3 class="eb-h3">🧩 Muốn đưa vào web, bảng tính, công cụ tự động: xin JSON</h3>
        ${renderPromptCard('Chương 5 · Câu lệnh chuyển bảng giá sang JSON chuẩn', `Từ bảng giá tôi gửi, liệt kê tất cả sản phẩm dưới dạng JSON.
Mỗi sản phẩm gồm: ten_san_pham, gia (số, đơn vị đồng), don_vi, mo_ta_ngan (dưới 15 chữ).
Chỉ trả JSON, không thêm lời giải thích. Không tự bịa sản phẩm không có trong bảng giá.`)}

        <h3 class="eb-h3">⚖️ Không bắt buộc: Cùng 1 câu lệnh 4 mảnh viết bằng Chữ vs JSON</h3>
        <div class="eb-table-wrap">
          <table class="eb-table">
            <thead>
              <tr><th>Mảnh</th><th>Viết bằng chữ (Công thức 4 mảnh)</th><th>Viết bằng JSON</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Vai trò</strong></td><td>Bạn là chuyên gia marketing cho tiệm nhỏ.</td><td><code>"vai_tro": "chuyên gia marketing cho tiệm nhỏ"</code></td></tr>
              <tr><td><strong>Bối cảnh</strong></td><td>Tôi có tiệm bánh handmade ở Đà Nẵng, khách là mẹ bỉm 25 đến 40 tuổi.</td><td><code>"boi_canh": "tiệm bánh handmade ở Đà Nẵng, khách là mẹ bỉm 25 đến 40 tuổi"</code></td></tr>
              <tr><td><strong>Việc</strong></td><td>Hãy viết 5 câu khẩu hiệu.</td><td><code>"nhiem_vu": "viết 5 câu khẩu hiệu"</code></td></tr>
              <tr><td><strong>Kết quả</strong></td><td>Mỗi câu dưới 10 chữ, giọng ấm áp, kèm 1 dòng giải thích.</td><td><code>"ket_qua": "mỗi câu dưới 10 chữ, giọng ấm áp, kèm 1 dòng giải thích"</code></td></tr>
            </tbody>
          </table>
        </div>
        <div class="eb4-callout pink">
          <strong>💡 Kết luận gọn:</strong> Hai cách cho kết quả như nhau. JSON chỉ giúp không sót ô nào, không làm Claude thông minh hơn. <strong>Viết bằng chữ là đủ.</strong>
        </div>

        <div class="part-nav-footer" style="margin-top:24px">
          <button type="button" class="btn-step-prev" onclick="window.EbookApp.switchChapter('ch4')">← Chương 4: Edit video</button>
          <button type="button" class="btn-step-next" onclick="window.EbookApp.switchChapter('ch6')">
            <span>Tiếp theo: Chương 6 · Dùng tiết kiệm</span>
            <span>→</span>
          </button>
        </div>
      </article>

      <!-- ================================================================ -->
      <!-- CHƯƠNG 6: DÙNG TIẾT KIỆM (Hết lượt · CLAUDE.md <50 dòng · /compact /clear /rewind · Reset 60%) -->
      <!-- ================================================================ -->
      <article class="eb-module" id="ebMod_ch6">
        <div class="eb-meta-strip">
          <div class="eb-meta-item">
            <small>Quản lý lượt dùng</small>
            <strong>Làm mới sau 5 giờ · Pro ít nhất gấp 5 lần Free</strong>
          </div>
          <div class="eb-meta-item">
            <small>Claude Code</small>
            <strong>CLAUDE.md &lt;50 dòng · /compact · /clear · /rewind</strong>
          </div>
          <div class="eb-meta-item">
            <small>Điểm vàng Context</small>
            <strong>Reset thủ công ở mức 60% Context</strong>
          </div>
        </div>

        <h2 class="eb-h2">Chương 6: Dùng tiết kiệm &amp; Giữ Claude luôn thông minh</h2>

        <h3 class="eb-h3">🔋 1. Hết lượt dùng thì làm gì?</h3>
        <div class="eb4-grid-2">
          <div class="eb4-card white">
            <span class="c-eyebrow">Giới hạn hoạt động thế nào</span>
            <h4>⏱️ Theo chu kỳ 5 giờ &amp; theo tuần</h4>
            <p>• <strong>Gói miễn phí:</strong> Làm mới sau mỗi 5 giờ.<br>• <strong>Gói trả phí:</strong> Tính theo phiên 5 giờ và theo tuần (xem giờ tại <code>Settings › Usage</code>).<br>• <strong>Gói Pro:</strong> Ít nhất gấp 5 lần gói miễn phí mỗi phiên.</p>
          </div>
          <div class="eb4-card white">
            <span class="c-eyebrow">5 mẹo dùng lâu hơn</span>
            <h4>💡 Tiết kiệm lượt cực hiệu quả</h4>
            <p>• Gộp nhiều câu hỏi vào một tin nhắn.<br>• Mỗi việc một cuộc trò chuyện mới.<br>• Cất tài liệu dùng nhiều lần trong Project.<br>• Ngày học: để dành lượt trước giờ học.<br>• <strong>Không đổi model giữa phiên</strong> (đổi là đọc lại từ đầu).</p>
          </div>
        </div>

        <h3 class="eb-h3">⚡ 2. Trong Claude Code: Giữ Claude nhanh và thông minh</h3>
        ${renderPromptCard('Chương 6 · Giữ file CLAUDE.md luôn ngắn dưới 50 dòng (Claude Code)', `Thêm vào CLAUDE.md quy tắc này: "Mỗi khi thêm gì vào file này, nếu file dài quá 50 dòng thì đề nghị mình rút gọn trước, và chỉ rút gọn khi mình đồng ý."`)}

        <div class="eb-table-wrap">
          <table class="eb-table">
            <thead>
              <tr><th>Lệnh / File</th><th>Tác dụng thực chiến</th></tr>
            </thead>
            <tbody>
              <tr><td><code>/compact</code></td><td>Tóm tắt cuộc trò chuyện thành một trang ngắn khi context đầy.</td></tr>
              <tr><td><code>/clear</code></td><td>Làm sạch toàn bộ context, bắt đầu việc mới trên bàn sạch.</td></tr>
              <tr><td><code>/rewind</code> (hoặc <code>/RE</code>)</td><td>Claude trả lời sai: quay về tin trước, xóa phần sai. Đừng nhắn thêm "thử lại đi".</td></tr>
              <tr><td><code>AGENTS.md</code></td><td>Chuyển dự án sang AI khác: nhờ Claude làm file này và một file bàn giao <code>.md</code>.</td></tr>
            </tbody>
          </table>
        </div>

        <h3 class="eb-h3">🟡 3. Reset thủ công ở mức 60% context</h3>
        <div class="eb-motion-widget">
          <div class="eb-widget-head">
            <span class="eb-widget-badge">⚡ Mô Phỏng Thanh Context (60% Điểm Vàng vs 95% Tự Nén)</span>
            <small style="font-size:12px;color:var(--text-muted);font-weight:700">Bấm chọn mức Context để xem cách xử lý</small>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
            <button type="button" class="puzzle-preset-btn" onclick="window.EbookApp.setContextLevel(30)">🟢 30% Context (Đang sạch)</button>
            <button type="button" class="puzzle-preset-btn active" onclick="window.EbookApp.setContextLevel(60)">🟡 60% Context (Reset ở đây!)</button>
            <button type="button" class="puzzle-preset-btn" onclick="window.EbookApp.setContextLevel(95)">🔴 95% Context (Tự nén, kết quả tệ hơn)</button>
          </div>
          <div class="ctx-meter-track">
            <div class="ctx-meter-fill" id="ctxMeterFill" style="width:60%;background:linear-gradient(90deg,#D89824,#C82061)"></div>
          </div>
          <div id="ctxAdviceBox" style="background:#fff;border:1.5px solid #F1CAD8;border-radius:13px;padding:14px 16px;font-size:13px">
            <strong style="color:var(--primary-dark)">🟡 Mức 60% Context: Reset thủ công 4 bước:</strong>
            <ol style="padding-left:20px;margin-top:6px;line-height:1.65">
              <li>Nhờ Claude tóm tắt ngắn gọn việc đã làm.</li>
              <li>Copy đoạn tóm tắt đó lại.</li>
              <li>Gõ <code>/clear</code> để làm sạch context.</li>
              <li>Dán bản tóm tắt vào khung mới rồi làm tiếp!</li>
            </ol>
          </div>
        </div>

        <div class="part-nav-footer" style="margin-top:24px">
          <button type="button" class="btn-step-prev" onclick="window.EbookApp.switchChapter('ch5')">← Chương 5: .md &amp; JSON</button>
          <button type="button" class="btn-step-next" onclick="window.EbookApp.switchChapter('ch7')">
            <span>Tiếp theo: Chương 7 · Trước khi tắt máy</span>
            <span>→</span>
          </button>
        </div>
      </article>

      <!-- ================================================================ -->
      <!-- CHƯƠNG 7: TRƯỚC KHI TẮT MÁY (File bàn giao BAN_GIAO.md) -->
      <!-- ================================================================ -->
      <article class="eb-module" id="ebMod_ch7">
        <div class="eb-meta-strip">
          <div class="eb-meta-item">
            <small>Cơ chế bộ nhớ đệm</small>
            <strong>Claude giữ phần đã đọc khoảng 5 phút</strong>
          </div>
          <div class="eb-meta-item">
            <small>Giải pháp tiết kiệm</small>
            <strong>Tạo file BAN_GIAO.md tối đa 1 trang trước khi nghỉ</strong>
          </div>
          <div class="eb-meta-item">
            <small>Khi mở lại máy</small>
            <strong>Mở phiên mới + gửi file BAN_GIAO.md làm tiếp ngay</strong>
          </div>
        </div>

        <h2 class="eb-h2">Chương 7: Trước khi tắt máy (File bàn giao BAN_GIAO.md)</h2>
        <div class="eb4-grid-2">
          <div class="eb4-card white">
            <span class="c-eyebrow">Vì sao cần làm</span>
            <h4>⏱️ Bộ nhớ đệm 5 phút</h4>
            <p>Claude giữ phần đã đọc trong bộ nhớ đệm khoảng <strong>5 phút</strong>. Quay lại sau lâu hơn, tin nhắn tiếp theo phải đọc lại cả cuộc trò chuyện dài, rất tốn lượt.</p>
          </div>
          <div class="eb4-card white">
            <span class="c-eyebrow">Cách làm cực nhanh</span>
            <h4>📄 Bàn giao trong 10 giây</h4>
            <p><strong>Trước khi tắt máy:</strong> Nhờ Claude viết <code>BAN_GIAO.md</code>.<br><strong>Khi mở lại:</strong> Mở cuộc trò chuyện mới, gửi file kèm câu: <code>"Đọc BAN_GIAO.md rồi làm tiếp bước tiếp theo."</code></p>
          </div>
        </div>

        ${renderPromptCard('Chương 7 · Câu lệnh tạo file BAN_GIAO.md trước khi tắt máy (Chat hoặc Claude Code)', `Trước khi mình tắt máy, tổng hợp phiên làm việc này thành file BAN_GIAO.md gồm:
1. Mục tiêu đang làm.
2. Việc đã xong, kèm tên file đã tạo hoặc sửa.
3. Quyết định đã chốt và lý do.
4. Việc còn dở và bước tiếp theo cụ thể.
5. Lỗi hoặc điều cần lưu ý.
6. Một câu lệnh mở đầu để mình dán vào phiên mới và làm tiếp.
Viết ngắn gọn, tối đa 1 trang.`)}

        ${renderPromptCard('Câu lệnh mở phiên mới hôm sau (gửi kèm file BAN_GIAO.md)', `Đọc BAN_GIAO.md rồi làm tiếp bước tiếp theo.`)}

        <div class="part-nav-footer" style="margin-top:24px">
          <button type="button" class="btn-step-prev" onclick="window.EbookApp.switchChapter('ch6')">← Chương 6: Dùng tiết kiệm</button>
          <button type="button" class="btn-step-next" onclick="window.EbookApp.switchChapter('cheatsheet')">
            <span>Tiếp theo: Tra nhanh &amp; Kiểm tra trước khi đăng</span>
            <span>→</span>
          </button>
        </div>
      </article>

      <!-- ================================================================ -->
      <!-- TRA NHANH: THẺ CÂU LỆNH BỎ TÚI · 7 LỖI THƯỜNG GẶP · KIỂM TRA TRƯỚC KHI ĐĂNG -->
      <!-- ================================================================ -->
      <article class="eb-module" id="ebMod_cheatsheet">
        <div class="eb-meta-strip">
          <div class="eb-meta-item">
            <small>Tra cứu nhanh</small>
            <strong>10 Thẻ câu lệnh bỏ túi</strong>
          </div>
          <div class="eb-meta-item">
            <small>Phòng tránh lỗi</small>
            <strong>7 Lỗi thường gặp &amp; cách sửa dứt điểm</strong>
          </div>
          <div class="eb-meta-item">
            <small>Trước khi đăng</small>
            <strong>Checklist 6 mục &amp; Câu lệnh soát bài</strong>
          </div>
        </div>

        <h2 class="eb-h2">Tra nhanh: Thẻ câu lệnh bỏ túi &amp; Kiểm tra trước khi đăng</h2>

        <h3 class="eb-h3">⚡ 10 Thẻ câu lệnh bỏ túi</h3>
        <div class="eb-table-wrap">
          <table class="eb-table">
            <thead>
              <tr><th>Muốn</th><th>Nói với Claude</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Giao việc rõ ràng</strong></td><td><code>"Bạn là [vai trò]. Tôi là [bối cảnh]. Hãy [việc]. Kết quả: [yêu cầu]."</code></td></tr>
              <tr><td><strong>Tìm hiểu thị trường</strong></td><td><code>"Tìm trên web... trình bày thành bảng, ghi nguồn cho từng ý."</code></td></tr>
              <tr><td><strong>Để AI hỏi mình</strong></td><td><code>"Phỏng vấn tôi 10 câu, mỗi lần 1 câu, rồi lưu thành file CLAUDE.md tổng."</code></td></tr>
              <tr><td><strong>Chưa biết trả lời</strong></td><td><code>"Tôi chưa biết, gợi ý cho tôi 3 lựa chọn."</code></td></tr>
              <tr><td><strong>Nhờ phản biện</strong></td><td><code>"Hãy đóng vai người phản biện thẳng thắn. Không khen xã giao. Chỉ ra điểm mù của mình."</code></td></tr>
              <tr><td><strong>Sửa kết quả</strong></td><td><code>"Chưa đúng ý. Tôi muốn [cụ thể]. Viết lại."</code> (Sai nhiều lần: dùng 4K)</td></tr>
              <tr><td><strong>Ghi rõ chỗ AI đoán</strong></td><td><code>"Phần nào bạn suy luận, hãy ghi rõ là (AI suy luận)."</code></td></tr>
              <tr><td><strong>Kiểm tra độ tin cậy</strong></td><td><code>"Ý nào bạn chưa chắc chắn? Đánh dấu giúp tôi."</code></td></tr>
              <tr><td><strong>Làm web</strong></td><td><code>"Dựa vào Hồ sơ thương hiệu, làm trang web giới thiệu một trang gồm..."</code></td></tr>
              <tr><td><strong>Đóng gói cách làm</strong></td><td><code>"Tôi muốn tạo một skill từ cách làm [việc] mà tôi hay làm."</code></td></tr>
            </tbody>
          </table>
        </div>

        <h3 class="eb-h3">🛠️ 7 Lỗi thường gặp</h3>
        <div class="eb-table-wrap">
          <table class="eb-table">
            <thead>
              <tr><th>Lỗi</th><th>Vì sao</th><th>Cách sửa</th></tr>
            </thead>
            <tbody>
              <tr><td>Hỏi một câu quá ngắn</td><td>AI phải đoán, trả lời chung chung</td><td>Dùng <strong>công thức 4 mảnh</strong> (Chương 2)</td></tr>
              <tr><td>Tin hết mọi con số AI đưa</td><td>AI có thể nhầm hoặc bịa</td><td>Mở link nguồn kiểm tra; bắt ghi <code>(AI suy luận)</code></td></tr>
              <tr><td>Mỗi lần kể lại từ đầu</td><td>Không dùng Project</td><td>Cất Hồ sơ vào <strong>Project</strong> (Chương 1)</td></tr>
              <tr><td>Giao việc ngay, không để AI hỏi</td><td>AI thiếu thông tin nên đoán</td><td>Để <strong>AI phỏng vấn trước</strong> (Chương 1 &amp; 2)</td></tr>
              <tr><td>AI sai mà chỉ nói "làm lại đi"</td><td>AI không biết sai ở đâu</td><td>Dùng <strong>công thức 4K</strong> (Chương 2)</td></tr>
              <tr><td>Một cuộc trò chuyện dài cả tuần</td><td>Càng dài càng dễ lẫn, hết lượt nhanh</td><td>Mỗi việc một cuộc trò chuyện mới</td></tr>
              <tr><td>Đăng nguyên văn AI viết</td><td>Nghe giống máy, mất giọng riêng</td><td>Đọc to, sửa bằng lời của mình</td></tr>
            </tbody>
          </table>
        </div>

        <h3 class="eb-h3">✅ Tra nhanh: Kiểm tra trước khi đăng</h3>
        <ul class="eb4-checklist">
          <li><span>✓</span>Giá, khuyến mãi, giờ mở cửa, số điện thoại đúng hôm nay</li>
          <li><span>✓</span>Không hứa quá: "tốt nhất", "chữa khỏi", "cam kết 100%"</li>
          <li><span>✓</span>Cảm nhận khách là câu thật, đã ẩn tên hoặc xin phép</li>
          <li><span>✓</span>Không sót [CẦN BỔ SUNG], [CHƯA ĐỌC RÕ], (AI suy luận)</li>
          <li><span>✓</span>Đọc to một lần: nghe giống mình, không giống máy</li>
          <li><span>✓</span>Web: mở trên điện thoại, bấm thử Zalo, số điện thoại, link</li>
        </ul>

        ${renderPromptCard('Tra nhanh · Câu lệnh nhờ Claude soát bài trước khi đăng (Claude Desktop · Chat)', `Soát bài này trước khi mình đăng. Liệt kê: những chỗ có con số, giá, lời hứa, lời khen cần mình kiểm tra lại; câu nào nghe giống máy viết. Không viết lại, chỉ liệt kê kèm lý do.`)}

        <div class="eb4-callout dark">
          <strong>🚀 VIỆC ĐẦU TIÊN SAU BUỔI HỌC:</strong><br>
          Mở Project của bạn và giao cho Claude một việc thật: <strong>một bài đăng, một tin trả lời khách, hoặc một trang web.</strong> Sai thì sửa bằng <strong>4K</strong>.
        </div>

        <div class="part-nav-footer" style="margin-top:24px">
          <button type="button" class="btn-step-prev" onclick="window.EbookApp.switchChapter('ch7')">← Chương 7: Trước khi tắt máy</button>
          <button type="button" class="btn-step-next" onclick="window.EbookApp.scrollToBot()">
            <span>🤖 Hỏi đáp với Bot Trợ Lý Ebook</span>
            <span>↓</span>
          </button>
        </div>
      </article>

      <!-- SHARED THEATER LIGHTBOX MODAL (DÙNG CHUNG CHO VIDEO CHƯƠNG 3 & CHƯƠNG 4) -->
      <div class="ekk-video-theater" id="ekkVideoTheater" role="dialog" aria-modal="true" aria-labelledby="ekkTheaterTitle" onclick="if(event.target===this) window.EbookApp.closeVideoTheater()">
        <div class="ekk-theater-dialog">
          <div class="ekk-theater-bar">
            <strong id="ekkTheaterTitle">🎬 Video Hướng Dẫn Full HD</strong>
            <button type="button" class="ekk-theater-close" onclick="window.EbookApp.closeVideoTheater()">✕ Đóng</button>
          </div>
          <div class="ekk-theater-stage">
            <video id="ekkTheaterPlayer" controls playsinline preload="metadata"></video>
            <div class="eb-drive-player-wrap eb-theater-drive-wrap" id="ekkTheaterDriveWrap" style="display:none" oncontextmenu="return false">
              <iframe
                id="ekkTheaterDriveFrame"
                class="eb-drive-iframe"
                src="about:blank"
                title="Video thực chiến làm website bằng AI toàn màn hình"
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowfullscreen
                referrerpolicy="no-referrer"></iframe>
              <div class="eb-drive-popout-shield" aria-hidden="true">
                <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>Ebook</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  // ==========================================================================
  // INTERACTIVE CONTROLLERS & MOTION GRAPHIC HANDLERS
  // ==========================================================================
  const K4_DATA = {
    1: {
      step: 'Bước 1 / 4 · KHOANH VÙNG LỖI SAI',
      title: 'Chỉ đúng chỗ sai, tuyệt đối không nói chung chung "làm lại đi"',
      desc: '❌ Sai: <em>"Bài này nghe chán quá, viết lại đi."</em><br>✅ Đúng (Khoanh): <strong>"Câu mở đầu của đoạn 2 nghe quá quảng cáo và xa cách."</strong>'
    },
    2: {
      step: 'Bước 2 / 4 · NÊU RÕ KỲ VỌNG',
      title: 'Nói rõ bạn muốn kết quả mới trông như thế nào',
      desc: '✅ Kỳ vọng của chị Mai: <strong>"Mình muốn giọng nhẹ nhàng, ấm áp như đang nói chuyện trực tiếp với khách quen của tiệm Bếp Mai."</strong>'
    },
    3: {
      step: 'Bước 3 / 4 · KIỂM NGUYÊN NHÂN',
      title: 'Hỏi xem AI đã hiểu yêu cầu của bạn ra sao để phát hiện chỗ mình dặn thiếu',
      desc: '✅ Hỏi ngược lại AI: <strong>"Bạn hiểu yêu cầu của mình thế nào nên mới viết như vậy?"</strong> (Giúp bạn nhận ra mình đã quên dặn điều gì).'
    },
    4: {
      step: 'Bước 4 / 4 · KHÓA QUY TẮC VÀO PROJECT',
      title: 'Biến bài học thành quy tắc ngắn ghi vào Project để lần sau không bao giờ sai lại',
      desc: '✅ Khóa quy tắc: <strong>"Cho mình một quy tắc ngắn 1 dòng để ghi vào phần Hướng dẫn (Instructions) của Project (Chương 1)."</strong>'
    }
  };

  const PUZZLE_PRESETS = {
    bepmai: {
      role: 'chuyên gia marketing cho các tiệm nhỏ',
      context: 'tiệm bánh handmade ở Đà Nẵng, bán bánh ít đường, khách là mẹ bỉm 25 đến 40 tuổi quan tâm sức khỏe gia đình',
      task: 'viết 5 câu khẩu hiệu',
      result: 'Mỗi câu dưới 10 chữ, giọng ấm áp, gần gũi. Ghi thêm 1 dòng giải thích vì sao chọn câu đó'
    },
    creator: {
      role: 'đạo diễn nội dung và biên kịch video ngắn (TikTok / Reels)',
      context: 'kênh chia sẻ kỹ năng dựng phim & ứng dụng AI cho người mới, khán giả là freelancer và chủ shop nhỏ',
      task: 'lên 5 ý tưởng hook 3 giây đầu tiên cho chủ đề dùng AI làm phụ đề tự động',
      result: 'Trình bày dạng bảng gồm: Câu nói mở đầu, Cảnh quay minh hoạ, Lý do giữ chân người xem'
    },
    marketing: {
      role: 'cố vấn chiến lược thương hiệu cá nhân (Personal Branding Strategist)',
      context: 'chuyên gia 10 năm kinh nghiệm vận hành marketing cho SME, muốn xây kênh chia sẻ thực chiến không lý thuyết suông',
      task: 'xây dựng 3 trụ cột nội dung (Content Pillars) và 6 tiêu đề bài viết mở màn',
      result: 'Giọng văn sắc sảo, đi thẳng vào nỗi đau làm kênh nhiều nhưng không ra chuyển đổi'
    },
    shop: {
      role: 'chuyên gia chăm sóc khách hàng và chốt đơn qua tin nhắn',
      context: 'tiệm thời trang thiết kế tối giản cho nữ công sở 25 đến 35 tuổi tại TP.HCM',
      task: 'soạn 3 mẫu tin nhắn trả lời khi khách hỏi giá xong rồi im lặng',
      result: 'Ngắn gọn dưới 4 câu, tinh tế, khéo léo gợi ý phối đồ mà không gây cảm giác chèo kéo'
    }
  };

  const INTERVIEW_TURNS = [
    {
      q: '🤖 Claude hỏi (Câu 3/10): Bạn bán sản phẩm hoặc dịch vụ gì, giá khoảng bao nhiêu?',
      a: '👩🏻‍🍳 Chị Mai trả lời: Mình bán bánh chuối yến mạch, bánh biscotti ít đường, giá từ 45.000đ đến 180.000đ mỗi hộp, làm mới trong ngày và giao tận nhà ở Đà Nẵng.'
    },
    {
      q: '🤖 Claude hỏi (Câu 6/10): Bạn khác người cùng nghề ở điểm nào?',
      a: '👩🏻‍🍳 Chị Mai trả lời: Mình không dùng đường hóa học rẻ tiền, dùng vị ngọt thanh từ trái cây và luôn ghi rõ thành phần từng loại bánh.'
    },
    {
      q: '🤖 Claude hỏi (Câu 10/10): Giọng nói của bạn ra sao, điều gì bạn không bao giờ nói?',
      a: '👩🏻‍🍳 Chị Mai trả lời: Chân thật, ấm áp như người chị trong bếp, luôn xưng Mai và gọi khách là chị hoặc mẹ. Không bao giờ quảng cáo bánh giảm cân thần tốc.'
    }
  ];
  let interviewIdx = 0;

  const FOLDER_INFO = {
    1: {
      code: '01_Raw',
      title: 'Video gốc vừa quay',
      desc: 'Chứa toàn bộ footage gốc từ máy quay/điện thoại. <strong>Quy tắc bất khả xâm phạm trong CLAUDE.md:</strong> AI chỉ được đọc để tách âm thanh hoặc cắt cảnh, <em>tuyệt đối không bao giờ sửa, ghi đè hay xoá file trong 01_Raw</em>.'
    },
    2: {
      code: '02_Broll',
      title: 'Cảnh phụ chèn minh hoạ',
      desc: 'Chứa các cảnh quay cận sản phẩm, không gian tiệm bánh, thao tác nhào bột, đóng gói để chèn đè lên cảnh nói chính giúp video sinh động.'
    },
    3: {
      code: '03_Tham-chieu',
      title: 'Video mẫu học nhịp dựng & phong cách',
      desc: 'Chỉ dùng để Claude và bạn phân tích nhịp cắt, kiểu chữ, phong cách màu. <strong>Quy tắc:</strong> Tuyệt đối không cắt ghép cảnh trong thư mục này vào video thành phẩm.'
    },
    4: {
      code: '04_Brand-guideline',
      title: 'Hồ sơ thương hiệu (.md), Logo, Bảng màu, Font',
      desc: 'Nơi đặt file <code>ho-so-thuong-hieu.md</code> và Brand Guideline từ bài khảo sát 15 câu (Chương 3). Claude luôn đọc thư mục này trước khi tạo phụ đề hoặc chèn màu chữ.'
    },
    5: {
      code: '05_Sound-effect',
      title: 'Nhạc nền & Hiệu ứng âm thanh (SFX)',
      desc: 'Chứa nhạc nền không bản quyền và tiếng động (whoosh, pop, ding) đã có quyền sử dụng cho thương hiệu.'
    },
    6: {
      code: '06_Final',
      title: 'Video thành phẩm & Phụ đề (.srt) sẵn sàng đăng',
      desc: 'Mọi video đã cắt ghép xong hoặc file phụ đề <code>.srt</code> do Skill <code>/ekk-phu-de</code> tạo ra đều được xuất gọn gàng vào đây.'
    }
  };

  // Expose Public API on window.EbookApp
  window.EbookApp = {
    handleUnlock(e) {
      e.preventDefault();
      const input = document.getElementById('ebookPassInput');
      const group = document.getElementById('gateInputGroup');
      const feedback = document.getElementById('gateFeedback');
      const gate = document.getElementById('ebookLockGate');
      const val = (input.value || '').trim().toUpperCase().replace(/\s+/g, '');

      if (VALID_CODE_HASHES.has(sha256Hex(PASS_SALT + val))) {
        feedback.className = 'gate-feedback success';
        feedback.textContent = '✨ Xác thực thành công! Đang mở kho học liệu Motion Graphic...';
        gate.classList.add('unlocking');
        sessionStorage.setItem(STORAGE_KEY, '1');
        try { localStorage.setItem(STORAGE_KEY, '1'); } catch (err) {}

        setTimeout(() => {
          gate.style.display = 'none';
          gate.classList.remove('unlocking');
          const ws = document.getElementById('ebookUnlockedView');
          if (ws) ws.classList.add('unlocked');
          const floater = document.getElementById('ngaoBotFloatingWidget');
          if (floater) floater.style.display = 'flex';
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 420);
      } else {
        feedback.className = 'gate-feedback error';
        feedback.textContent = '❌ Mã PASS chưa đúng. Vui lòng nhập mã học viên đã được cấp hoặc liên hệ Hotline 0902 596 059.';
        group.classList.remove('shake');
        void group.offsetWidth;
        group.classList.add('shake');
      }
    },

    lockEbook() {
      sessionStorage.removeItem(STORAGE_KEY);
      try { localStorage.removeItem(STORAGE_KEY); } catch (err) {}
      const gate = document.getElementById('ebookLockGate');
      const ws = document.getElementById('ebookUnlockedView');
      const input = document.getElementById('ebookPassInput');
      const feedback = document.getElementById('gateFeedback');
      const floater = document.getElementById('ngaoBotFloatingWidget');
      const modal = document.getElementById('ngaoBotModalBackdrop');
      if (ws) ws.classList.remove('unlocked');
      if (gate) gate.style.display = 'block';
      if (floater) floater.style.display = 'flex'; // Vẫn giữ bot hiển thị trên toàn website để khách bấm hỏi
      if (modal) modal.classList.remove('active');
      if (input) input.value = '';
      if (feedback) feedback.textContent = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    toggleMobileToc(forceState) {
      const sb = document.getElementById('ebSidebar');
      const btn = document.getElementById('ebMobileTocToggle');
      if (!sb || !btn) return;
      const open = typeof forceState === 'boolean' ? forceState : !sb.classList.contains('toc-open');
      sb.classList.toggle('toc-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    },

    switchChapter(chapterId) {
      chapterId = LEGACY_CHAPTER_MAP[chapterId] || chapterId;
      if (!CHAPTERS.some(c => c.id === chapterId)) chapterId = 'prep';
      activeChapter = chapterId;
      visitedChapters.add(chapterId);

      // Persist active chapter & progress across reloads
      try {
        localStorage.setItem('NGAO_EBOOK_CHAPTER', chapterId);
        localStorage.setItem('NGAO_EBOOK_VISITED', JSON.stringify(Array.from(visitedChapters)));
      } catch (e) {}

      // Update mobile TOC current title & auto-close drawer
      const chapMeta = CHAPTERS.find(c => c.id === chapterId);
      const mobLabel = document.getElementById('ebMobileCurrentChapter');
      if (mobLabel && chapMeta) mobLabel.textContent = chapMeta.title;
      this.toggleMobileToc(false);

      // Update sidebar buttons
      document.querySelectorAll('.eb-chapter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.id === 'ebTab_' + chapterId);
      });

      // Update modules
      document.querySelectorAll('.eb-module').forEach(mod => {
        mod.classList.toggle('active', mod.id === 'ebMod_' + chapterId);
      });

      // Update progress bar
      const pct = Math.min(100, Math.round((visitedChapters.size / CHAPTERS.length) * 100));
      const fill = document.getElementById('ebProgressFill');
      const txt = document.getElementById('ebProgressText');
      if (fill) fill.style.width = pct + '%';
      if (txt) txt.textContent = `${visitedChapters.size} / ${CHAPTERS.length} mục (${pct}%)`;

      // Sync journey step highlight if applicable
      const stepMap = { lesson1: 1, lesson2: 1, lesson3: 2, lesson4: 3, lesson5: 4, lesson6: 5, lesson7: 6 };
      if (stepMap[chapterId]) {
        document.querySelectorAll('.eb-step-node').forEach(node => {
          node.classList.toggle('active', Number(node.dataset.step) === stepMap[chapterId]);
        });
      }

      const stage = document.getElementById('ebStageContainer');
      if (stage) {
        const rect = stage.getBoundingClientRect();
        if (rect.top < 80 || rect.top > 350) {
          stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },

    selectJourneyStep(stepNum, targetChapter) {
      document.querySelectorAll('.eb-step-node').forEach(node => {
        node.classList.toggle('active', Number(node.dataset.step) === stepNum);
      });
      const titles = {
        1: 'Đang xem: Bước 1 · Giao việc (4 mảnh) & Tìm hiểu thị trường',
        2: 'Đang xem: Bước 2 · Để AI phỏng vấn bạn (Trái tim hành trình ❤️)',
        3: 'Đang xem: Bước 3 · Khảo sát 15 câu: Xuất Brand Guideline 24 slide & File .md 🎨',
        4: 'Đang xem: Bước 4 · Tạo Project riêng (Cất hồ sơ & Brand Guideline)',
        5: 'Đang xem: Bước 5 · Làm trang web 1 câu lệnh & GitHub Pages',
        6: 'Đang xem: Bước 6 · Đóng gói Skill (Dạy Claude 1 lần, dùng mãi)'
      };
      const st = document.getElementById('journeyStatusText');
      if (st && titles[stepNum]) st.textContent = titles[stepNum];
      this.switchChapter(targetChapter);
    },

    selectBrandPreset(presetKey, btn) {
      document.querySelectorAll('.preset-card-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      const iconEl = document.getElementById('presetDetailIcon');
      const tagEl = document.getElementById('presetDetailTag');
      const descEl = document.getElementById('presetDetailDesc');
      const info = {
        B: {
          icon: '🏢',
          tag: 'PRESET B · CORPORATE CLEAN',
          desc: 'Tông màu xanh Navy (#0F2942), Slate & Trắng tuyết. Cặp font Sans-serif sắc sảo, khoảng trắng thoáng đãng, toát lên sự chuyên nghiệp và uy tín cho chuyên gia đào tạo, cố vấn tài chính, luật và doanh nhân.'
        },
        C: {
          icon: '📰',
          tag: 'PRESET C · EDITORIAL SPLIT',
          desc: 'Tông màu rượu vang Burgundy (#701A39) & Vàng ấm. Bố cục chia đôi 50/50 phong cách tạp chí nghệ thuật cao cấp, tôn vinh hình ảnh và thẩm mỹ cá nhân cho nhà thiết kế, thời trang & lifestyle.'
        },
        D: {
          icon: '🎬',
          tag: 'PRESET D · VISUAL FIRST',
          desc: 'Tông đen điện ảnh (#111111) & Điểm nhấn ánh sáng. Hình ảnh tràn viền 100%, tỷ lệ vàng điện ảnh, tạo ấn tượng thị giác cho Content Creator, Filmmaker, Đạo diễn và Nhiếp ảnh gia.'
        },
        E: {
          icon: '📐',
          tag: 'PRESET E · MODULAR GRID',
          desc: 'Tông vàng nghệ nghệ thuật (#E59B12) & Đen Bauhaus. Khung lưới phân chia khối chuẩn xác, cấu trúc thông tin kỷ luật và sắc sảo, tối ưu cho Tech Founder, Agency và Chuyên gia Công nghệ.'
        }
      }[presetKey];
      if (info && tagEl && descEl && iconEl) {
        iconEl.textContent = info.icon;
        tagEl.textContent = info.tag;
        descEl.textContent = info.desc;
      }
    },

    filterChapters(query) {
      const q = (query || '').trim().toLowerCase();
      document.querySelectorAll('#ebChapterList li').forEach(li => {
        const title = li.getAttribute('data-title') || '';
        li.style.display = !q || title.includes(q) ? '' : 'none';
      });
    },

    copyPrompt(elId, btn) {
      const el = document.getElementById(elId);
      if (!el) return;
      const raw = decodeURIComponent(el.getAttribute('data-raw') || '') || el.innerText;
      navigator.clipboard.writeText(raw).catch(() => {});
      const oldHTML = btn.innerHTML;
      btn.classList.add('copied');
      btn.innerHTML = '<span>✓ Đã chép câu lệnh!</span>';
      const toast = document.getElementById('ebCopyToast');
      if (toast) {
        toast.classList.add('show');
        clearTimeout(window.__ebToastTimer);
        window.__ebToastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
      }
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = oldHTML;
      }, 1800);
    },

    select4K(num, btn) {
      document.querySelectorAll('.k4-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      const info = K4_DATA[num];
      const stage = document.getElementById('k4DetailStage');
      if (stage && info) {
        stage.innerHTML = `
          <div style="font-size:12px;font-weight:850;color:var(--primary);text-transform:uppercase;margin-bottom:4px">${info.step}</div>
          <div style="font-size:15px;font-weight:800;color:var(--primary-dark);margin-bottom:6px">${info.title}</div>
          <p style="font-size:13.5px;color:var(--text-muted);margin:0">${info.desc}</p>
        `;
      }
    },

    loadPuzzlePreset(key, btn) {
      document.querySelectorAll('#ebMod_lesson1 .puzzle-preset-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      const p = PUZZLE_PRESETS[key];
      if (!p) return;
      document.getElementById('pzRole').value = p.role;
      document.getElementById('pzContext').value = p.context;
      document.getElementById('pzTask').value = p.task;
      document.getElementById('pzResult').value = p.result;
      this.updatePuzzleOutput();
    },

    updatePuzzleOutput() {
      const role = document.getElementById('pzRole').value.trim() || '[vai trò]';
      const ctx = document.getElementById('pzContext').value.trim() || '[bối cảnh]';
      const task = document.getElementById('pzTask').value.trim() || '[việc cần làm]';
      const res = document.getElementById('pzResult').value.trim() || '[kết quả mong muốn]';
      const out = document.getElementById('pzLiveOutput');
      if (out) {
        out.textContent = `Bạn là ${role}.\nTôi có ${ctx}.\nHãy ${task}.\nKết quả: ${res}.`;
      }
    },

    copyDynamicPuzzle(btn) {
      const out = document.getElementById('pzLiveOutput');
      if (!out) return;
      navigator.clipboard.writeText(out.textContent).catch(() => {});
      const old = btn.innerHTML;
      btn.classList.add('copied');
      btn.innerHTML = '<span>✓ Đã chép câu lệnh 4 mảnh!</span>';
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = old;
      }, 1800);
    },

    stepInterviewSim() {
      const box = document.getElementById('interviewNextTurn');
      if (!box) return;
      const turn = INTERVIEW_TURNS[interviewIdx % INTERVIEW_TURNS.length];
      interviewIdx++;
      box.innerHTML = `
        <div style="margin-bottom:8px"><strong style="color:var(--primary)">${turn.q}</strong></div>
        <div style="padding-top:8px;border-top:1px dashed #E5C5D2"><strong style="color:#1E7E48">${turn.a}</strong></div>
      `;
    },

    setContextLevel(level) {
      const fill = document.getElementById('ctxMeterFill');
      const box = document.getElementById('ctxAdviceBox');
      if (!fill || !box) return;
      fill.style.width = level + '%';
      if (level === 30) {
        fill.style.background = '#1E8E5A';
        box.innerHTML = `<strong style="color:#1E8E5A">🟢 Mức 30% Context: Bộ nhớ đang sạch và nhanh:</strong><p style="margin:4px 0 0;color:var(--text-muted)">Claude đang nhớ rất rõ hướng dẫn trong <code>CLAUDE.md</code>. Nếu Claude trả lời sai ở giai đoạn này, hãy gõ <code>/RE</code> (<code>/rewind</code>) để quay lại tin nhắn trước và sửa bằng công thức 4K.</p>`;
      } else if (level === 60) {
        fill.style.background = 'linear-gradient(90deg,#D89824,#C82061)';
        box.innerHTML = `<strong style="color:var(--primary-dark)">🟡 Mức 60% Context: Thời điểm vàng để Reset thủ công 4 bước:</strong><ol style="padding-left:20px;margin-top:6px;line-height:1.65"><li>Bảo Claude tóm tắt ngắn gọn những gì đã làm được.</li><li>Copy đoạn tóm tắt đó lại.</li><li>Gõ lệnh <code>/clear</code> để làm sạch hoàn toàn bàn làm việc.</li><li>Dán bản tóm tắt vào khung chat mới và tiếp tục làm việc mượt mà!</li></ol>`;
      } else {
        fill.style.background = '#D92D20';
        box.innerHTML = `<strong style="color:#B42318">🔴 Mức 95% Context: Nguy hiểm (Tránh để chạm ngưỡng này):</strong><p style="margin:4px 0 0;color:var(--text-muted)">Ở mức 95%, Claude sẽ tự động nén context và chất lượng câu trả lời thường giảm rõ rệt, dễ quên quy tắc cũ. Hãy dùng <code>/compact</code> hoặc chủ động reset ở mức 60%!</p>`;
      }
    },

    onSetupVideoPlay(os) {
      const other = document.getElementById(os === 'win' ? 'ekkVideoMac' : 'ekkVideoWin');
      if (other && !other.paused) other.pause();
    },

    scrollToSection(sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },

    openVideoTheater(mode) {
      const modal = document.getElementById('ekkVideoTheater');
      const player = document.getElementById('ekkTheaterPlayer');
      const driveWrap = document.getElementById('ekkTheaterDriveWrap');
      const driveFrame = document.getElementById('ekkTheaterDriveFrame');
      const title = document.getElementById('ekkTheaterTitle');
      if (!modal || !player) return;

      const winVid = document.getElementById('ekkVideoWin');
      const macVid = document.getElementById('ekkVideoMac');
      if (winVid && !winVid.paused) winVid.pause();
      if (macVid && !macVid.paused) macVid.pause();

      if (mode === 'web_ai') {
        player.pause();
        player.style.display = 'none';
        player.dataset.sourceMode = 'web_ai';
        delete player.dataset.sourceOs;

        const inlineDrive = document.getElementById('webAiDriveFrame');
        if (inlineDrive) inlineDrive.src = 'about:blank';

        if (driveWrap && driveFrame) {
          driveWrap.style.display = 'block';
          driveFrame.src = WEB_AI_DRIVE_EMBED_URL;
        }
        if (title) {
          title.textContent = '🎬 Video Thực Chiến: Tự Làm Website Bằng AI (23:02 · Full HD)';
        }
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
        return;
      }

      const os = mode;
      const inlineVid = document.getElementById(os === 'win' ? 'ekkVideoWin' : 'ekkVideoMac');
      const startTime = inlineVid ? inlineVid.currentTime : 0;

      if (driveWrap && driveFrame) {
        driveWrap.style.display = 'none';
        driveFrame.src = 'about:blank';
      }
      player.style.display = 'block';
      player.dataset.sourceMode = 'native';

      const src = os === 'win' ? 'assets/video/setup_win.mp4' : 'assets/video/setup_mac.mp4';
      const poster = os === 'win' ? 'assets/video/poster_win.jpg' : 'assets/video/poster_mac.jpg';
      if (title) {
        title.textContent = os === 'win'
          ? '🎬 Video Setup Windows (Full HD 1080p)'
          : '🎬 Video Setup macOS (Full HD 1080p)';
      }

      player.dataset.sourceOs = os;
      player.poster = poster;
      if (!player.src || !player.src.endsWith(src)) {
        player.src = src;
        player.load();
      }
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';

      const resume = () => {
        try { if (startTime > 0) player.currentTime = startTime; } catch (e) {}
        player.play().catch(() => {});
      };
      if (player.readyState >= 1) resume();
      else player.addEventListener('loadedmetadata', resume, { once: true });
    },

    closeVideoTheater() {
      const modal = document.getElementById('ekkVideoTheater');
      const player = document.getElementById('ekkTheaterPlayer');
      const driveWrap = document.getElementById('ekkTheaterDriveWrap');
      const driveFrame = document.getElementById('ekkTheaterDriveFrame');
      if (!modal || !player) return;

      if (player.dataset.sourceMode === 'web_ai') {
        if (driveFrame) driveFrame.src = 'about:blank';
        if (driveWrap) driveWrap.style.display = 'none';
        const inlineDrive = document.getElementById('webAiDriveFrame');
        if (inlineDrive) inlineDrive.src = WEB_AI_DRIVE_EMBED_URL;
      } else {
        const os = player.dataset.sourceOs;
        const inlineVid = os ? document.getElementById(os === 'win' ? 'ekkVideoWin' : 'ekkVideoMac') : null;
        if (inlineVid && player.currentTime > 0) {
          try { inlineVid.currentTime = player.currentTime; } catch (e) {}
        }
        player.pause();
      }
      modal.classList.remove('open');
      document.body.style.overflow = '';
    },

    switchOS(os, shouldScroll = false) {
      const winBtn = document.getElementById('osBtnWin');
      const macBtn = document.getElementById('osBtnMac');
      const bothBtn = document.getElementById('osBtnBoth');
      const winPane = document.getElementById('osPaneWin');
      const macPane = document.getElementById('osPaneMac');
      if (!winPane || !macPane) return;

      if (winBtn) winBtn.classList.toggle('active', os === 'win');
      if (macBtn) macBtn.classList.toggle('active', os === 'mac');
      if (bothBtn) bothBtn.classList.toggle('active', os === 'both');

      if (os === 'both') {
        winPane.style.display = 'block';
        macPane.style.display = 'block';
        macPane.style.marginTop = '22px';
      } else if (os === 'mac') {
        winPane.style.display = 'none';
        macPane.style.display = 'block';
        macPane.style.marginTop = '0';
      } else {
        winPane.style.display = 'block';
        macPane.style.display = 'none';
        macPane.style.marginTop = '0';
      }

      if (shouldScroll) {
        const target = document.getElementById('ekkPromptsSection');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },

    inspectFolder(num, btn) {
      document.querySelectorAll('.folder-node-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      const info = FOLDER_INFO[num];
      const box = document.getElementById('folderInspectBox');
      if (box && info) {
        box.innerHTML = `
          <strong style="color:var(--primary-dark)">📁 Thư mục <code>${info.code}</code>: ${info.title}:</strong>
          <p style="margin:4px 0 0;color:var(--text-muted)">${info.desc}</p>
        `;
      }
    },

    // ========================================================================
    // VIRTUAL AI BOT ASSISTANT LOGIC (MASCOT NGÁO CONTENT & MODAL POPUP)
    // ========================================================================
    // Voice TTS & Voice Input State
    isAutoVoice: false,
    activeRecognition: null,
    selectedVoice: (typeof localStorage !== 'undefined' && localStorage.getItem('NGAO_BOT_VOICE')) || 'female',
    currentAudio: null,

    changeVoice(v) {
      this.selectedVoice = v;
      try { localStorage.setItem('NGAO_BOT_VOICE', v); } catch(e){}
      this.stopSpeech();
    },

    toggleBotModal(show) {
      const modal = document.getElementById('ngaoBotModalBackdrop');
      if (!modal) return;
      if (typeof show === 'boolean') {
        if (show) modal.classList.add('active');
        else modal.classList.remove('active');
      } else {
        modal.classList.toggle('active');
      }
      if (modal.classList.contains('active')) {
        const sel = document.getElementById('ebBotVoiceSelect');
        if (sel) sel.value = this.selectedVoice || 'female';
        const inp = document.getElementById('ebBotInput');
        if (inp) setTimeout(() => inp.focus(), 250);
      } else {
        this.stopSpeech();
        if (this.activeRecognition) {
          try { this.activeRecognition.stop(); } catch(e){}
          this.activeRecognition = null;
        }
      }
    },

    handleBackdropClick(e) {
      if (e.target && e.target.id === 'ngaoBotModalBackdrop') {
        this.toggleBotModal(false);
      }
    },

    scrollToBot() {
      this.toggleBotModal(true);
    },

    toggleAutoVoice() {
      this.isAutoVoice = !this.isAutoVoice;
      const btn = document.getElementById('ebBotVoiceToggle');
      const txt = document.getElementById('ebVoiceToggleText');
      if (btn && txt) {
        btn.classList.toggle('active', this.isAutoVoice);
        txt.textContent = this.isAutoVoice ? 'Giọng nói: Bật' : 'Giọng nói: Tắt';
      }
      if (!this.isAutoVoice) {
        this.stopSpeech();
      }
    },

    stopSpeech() {
      if (this.currentAudio) {
        try {
          this.currentAudio.pause();
          this.currentAudio.currentTime = 0;
        } catch(e){}
        this.currentAudio = null;
      }
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch(e){}
      }
      document.querySelectorAll('.bot-voice-btn.speaking').forEach(btn => {
        btn.classList.remove('speaking');
        btn.innerHTML = '<span>🔊</span><span>Nghe lại câu trả lời</span>';
      });
      const wave = document.getElementById('ebBotHeaderWave');
      if (wave) wave.classList.remove('active');
    },

    speakAudioOrTTS(audioKey, text, btnElement) {
      if (btnElement && btnElement.classList.contains('speaking')) {
        this.stopSpeech();
        return;
      }

      this.stopSpeech();

      const wave = document.getElementById('ebBotHeaderWave');
      const voice = this.selectedVoice || 'female';

      if (voice !== 'system' && audioKey && audioKey !== 'kb_ebook_pass' && audioKey !== 'kb_fallback') {
        const audioSrc = `assets/audio/${voice}_${audioKey}.mp3?v=20261119_v2`;
        const audio = new Audio(audioSrc);
        this.currentAudio = audio;

        audio.onplay = () => {
          if (wave) wave.classList.add('active');
          if (btnElement) {
            btnElement.classList.add('speaking');
            btnElement.innerHTML = `
              <span class="bot-soundwave"><span></span><span></span><span></span></span>
              <span>Đang đọc giọng AI... (Bấm dừng)</span>
            `;
          }
        };

        audio.onended = () => {
          if (wave) wave.classList.remove('active');
          if (btnElement) {
            btnElement.classList.remove('speaking');
            btnElement.innerHTML = '<span>🔊</span><span>Nghe lại câu trả lời</span>';
          }
          this.currentAudio = null;
        };

        audio.onerror = () => {
          this.currentAudio = null;
          this.speakText(text, btnElement);
        };

        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            this.currentAudio = null;
            this.speakText(text, btnElement);
          });
        }
      } else {
        this.speakText(text, btnElement);
      }
    },

    speakText(text, btnElement) {
      if (!('speechSynthesis' in window)) {
        alert('Trình duyệt của bạn chưa bật Web Speech API. Bạn hãy mở trên Google Chrome hoặc Safari để nghe giọng nói nhé!');
        return;
      }

      // Clean text for natural speech reading
      let clean = (text || '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\[[^\]]+\]/g, ' ')
        .replace(/[#*`_~—–]/g, ' ').replace(/\s+-\s+/g, ', ')
        .replace(/https?:\/\/\S+/g, 'đường dẫn liên kết')
        .replace(/\s+/g, ' ')
        .trim();

      if (clean.length > 450) {
        clean = clean.substring(0, 450) + '... Bạn có thể xem chi tiết trong bài học nhé.';
      }

      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = 'vi-VN';
      utterance.rate = 0.96;
      utterance.pitch = 1.02;

      // Select Vietnamese voice with priority for natural voices
      try {
        const voices = window.speechSynthesis.getVoices();
        const viVoice = voices.find(v => (v.lang === 'vi-VN' || v.lang.startsWith('vi')) && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Linh')))
          || voices.find(v => v.lang === 'vi-VN' || v.lang.startsWith('vi'));
        if (viVoice) utterance.voice = viVoice;
      } catch(e){}

      const wave = document.getElementById('ebBotHeaderWave');

      utterance.onstart = () => {
        if (wave) wave.classList.add('active');
        if (btnElement) {
          btnElement.classList.add('speaking');
          btnElement.innerHTML = `
            <span class="bot-soundwave"><span></span><span></span><span></span></span>
            <span>Đang đọc... (Bấm dừng)</span>
          `;
        }
      };

      utterance.onend = () => {
        if (wave) wave.classList.remove('active');
        if (btnElement) {
          btnElement.classList.remove('speaking');
          btnElement.innerHTML = '<span>🔊</span><span>Nghe lại câu trả lời</span>';
        }
      };

      utterance.onerror = () => {
        if (wave) wave.classList.remove('active');
        if (btnElement) {
          btnElement.classList.remove('speaking');
          btnElement.innerHTML = '<span>🔊</span><span>Nghe đọc câu trả lời</span>';
        }
      };

      window.speechSynthesis.speak(utterance);
    },

    speakGreeting(btn) {
      const text = 'Xin chào bạn! Mình là Ngáo Bot, trợ lý AI của khoá học Personal Branding Mastery. Bạn có thể hỏi mình mọi thông tin về lịch học ngày mười hai tháng mười hai, địa điểm WORK X Điện Biên Phủ, học phí hai triệu ba trăm chín mươi ba ngàn, hai giảng viên Ngọc Tâm và Nguyễn Hoà, bài trắc nghiệm mười lăm câu, hoặc cẩm nang Ebook thực chiến. Hãy bấm các câu hỏi gợi ý hoặc nói qua micro nhé!';
      this.speakAudioOrTTS('greeting', text, btn);
    },

    speakMessage(btn) {
      if (!btn) return;
      const audioKey = btn.getAttribute('data-audio-key');
      const rawEncoded = btn.getAttribute('data-speech');
      const text = rawEncoded ? decodeURIComponent(rawEncoded) : '';
      if (!text && !audioKey) return;
      this.speakAudioOrTTS(audioKey, text, btn);
    },

    toggleVoiceInput() {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        alert('Trình duyệt của bạn chưa hỗ trợ nhận diện giọng nói (Microphone). Bạn hãy mở trên Google Chrome hoặc Edge để sử dụng nhé!');
        return;
      }

      const micBtn = document.getElementById('ebBotMicBtn');
      const inp = document.getElementById('ebBotInput');

      if (this.activeRecognition) {
        try { this.activeRecognition.stop(); } catch(e){}
        this.activeRecognition = null;
        if (micBtn) micBtn.classList.remove('listening');
        return;
      }

      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'vi-VN';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
          if (micBtn) micBtn.classList.add('listening');
          if (inp) inp.placeholder = 'Đang lắng nghe bạn nói... Hãy nói câu hỏi của bạn nhé! 🎙️';
        };

        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          if (inp) {
            inp.value = transcript;
            inp.placeholder = 'Hỏi Bot về bất kỳ nội dung nào trên web (hoặc bấm 🎙️ để nói)...';
          }
          const matched = this.findBestAnswer(transcript);
          this.appendBotConversation(transcript, matched);
        };

        recognition.onerror = (event) => {
          console.warn('Speech recognition error:', event.error);
          if (micBtn) micBtn.classList.remove('listening');
          if (inp) inp.placeholder = 'Hỏi Bot về bất kỳ nội dung nào trên web (hoặc bấm 🎙️ để nói)...';
          this.activeRecognition = null;
        };

        recognition.onend = () => {
          if (micBtn) micBtn.classList.remove('listening');
          if (inp) inp.placeholder = 'Hỏi Bot về bất kỳ nội dung nào trên web (hoặc bấm 🎙️ để nói)...';
          this.activeRecognition = null;
        };

        this.activeRecognition = recognition;
        recognition.start();
      } catch (err) {
        console.error('Voice recognition error:', err);
        if (micBtn) micBtn.classList.remove('listening');
      }
    },

    jumpToPart(partId) {
      if (typeof window.goToPart === 'function') {
        window.goToPart(partId);
      }
      this.toggleBotModal(false);
    },

    openEbookChapter(chapterId) {
      if (typeof window.goToPart === 'function') {
        window.goToPart('ebook');
      }
      const isUnlocked = (
        (typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY) === '1') ||
        sessionStorage.getItem(STORAGE_KEY) === '1'
      );
      if (!isUnlocked) {
        alert('Nội dung này nằm trong Ebook thực chiến dành riêng cho học viên. Vui lòng nhập mã PASS học viên để mở khóa học liệu nhé!');
        this.toggleBotModal(false);
        return;
      }
      this.switchChapter(chapterId);
      this.toggleBotModal(false);
    },

    askBotPreset(kbId) {
      this.toggleBotModal(true);
      const item = BOT_KNOWLEDGE.find(k => k.id === kbId);
      if (!item) return;
      this.appendBotConversation(item.question, item);
    },

    handleBotSubmit(e) {
      e.preventDefault();
      const inp = document.getElementById('ebBotInput');
      if (!inp) return;
      const q = inp.value.trim();
      if (!q) return;
      inp.value = '';
      const matched = this.findBestAnswer(q);
      this.appendBotConversation(q, matched);
    },

    findBestAnswer(query) {
      const qLower = query.toLowerCase();
      let bestItem = null;
      let bestScore = 0;

      for (const item of BOT_KNOWLEDGE) {
        let score = 0;
        for (const kw of item.keywords) {
          if (qLower.includes(kw.toLowerCase())) {
            score += kw.length + 3;
          }
        }
        if (item.question.toLowerCase().includes(qLower)) score += 5;
        if (score > bestScore) {
          bestScore = score;
          bestItem = item;
        }
      }

      if (bestItem && bestScore > 0) return bestItem;

      // Fallback comprehensive guide response grounded in whole website
      return {
        id: 'kb_fallback',
        targetPart: 'overview',
        targetLabel: 'Xem Tổng quan trên Website',
        answer: `Cảm ơn bạn đã hỏi Ngáo Bot!<br><br>Để tìm hiểu thông tin chi tiết, bạn có thể tham khảo các phần chính sau trên website:<br>
• **Phần 1 (Tổng quan):** Định vị *"Hiểu Nhân cho rõ, Xây Hiệu cho lâu"*. Giải quyết câu chuyện bóc tách năng lực thực chất.<br>
• **Phần 2 (Nội dung lớp học):** 3 Trục tư duy: Bản sắc độc bản, Phễu truyền thông đa kênh, AI & Vibe Coding thực chiến.<br>
• **Phần 3 (Quyền lợi):** 1 ngày offline + 14 ngày đồng hành + 2 record + 1 Zoom sửa bài.<br>
• **Phần 4 (Giảng viên):** Gặp gỡ Trainer Ngọc Tâm (12+ năm KN) & Trainer Nguyễn Hoà (Edit Không Khó).<br>
• **Phần 5 (Địa điểm & Học phí):** WORK X, 182 Điện Biên Phủ (12/12/2026), giá gốc 4.569.000đ giảm còn 2.393.000đ khi đăng ký trước 08/12.<br>
• **Phần 6 (Đăng ký & QR):** Quét QR thanh toán hoặc gọi Hotline 0902 596 059.<br>
• **Phần 7 (Ebook Học Viên):** Cẩm nang Ebook 4 làm web & video bằng Claude AI (Dành riêng cho học viên có mã PASS).<br><br>
👉 Bạn cũng có thể bấm vào các câu hỏi gợi ý bên trên hoặc nói trực tiếp qua micro 🎙️ nhé!`
      };
    },

    appendBotConversation(userText, kbItem) {
      const box = document.getElementById('ebBotMessages');
      if (!box) return;

      // 1. User message bubble
      const userRow = document.createElement('div');
      userRow.className = 'bot-msg-row user';
      userRow.innerHTML = `<div class="bot-msg-bubble">${userText.replace(/</g, '&lt;')}</div>`;
      box.appendChild(userRow);
      box.scrollTop = box.scrollHeight;

      // 2. Bot response with citation + speech button + prompt + jump button
      setTimeout(() => {
        const botRow = document.createElement('div');
        botRow.className = 'bot-msg-row bot';
        const promptHTML = kbItem.prompt
          ? renderPromptCard('Câu lệnh thực chiến từ Ebook', kbItem.prompt)
          : '';
        const formattedAnswer = (kbItem.answer || '')
          .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
          .replace(/\*([^*]+)\*/g, '<em>$1</em>')
          .replace(/`([^`]+)`/g, '<code style="background:#FFF0F5;color:#9A1144;padding:2px 6px;border-radius:5px;font-weight:700">$1</code>');

        const rawSpeechText = (kbItem.answer || '')
          .replace(/<[^>]+>/g, ' ')
          .replace(/[#*`_~—–]/g, ' ').replace(/\s+-\s+/g, ', ')
          .replace(/https?:\/\/\S+/g, 'đường dẫn liên kết')
          .replace(/\s+/g, ' ')
          .trim();
        const encodedSpeech = encodeURIComponent(rawSpeechText);

        let citeText = '💡 Giải đáp chính thức từ Website';
        if (kbItem.targetLabel) {
          citeText = `📍 ${kbItem.targetLabel}`;
        } else if (kbItem.chapterName) {
          citeText = `📖 Nguồn Ebook: ${kbItem.chapterName}`;
        }

        let navBtnHTML = '';
        if (kbItem.targetPart) {
          navBtnHTML = `
            <button type="button" class="bot-jump-btn" onclick="window.EbookApp.jumpToPart('${kbItem.targetPart}')">
              <span>📍 ${kbItem.targetLabel || 'Xem trên Website'}</span>
              <span>→</span>
            </button>
          `;
        } else if (kbItem.targetUrl) {
          navBtnHTML = `
            <a href="${kbItem.targetUrl}" target="_blank" rel="noopener noreferrer" class="bot-jump-btn" style="text-decoration:none">
              <span>🔗 ${kbItem.targetLabel || 'Mở liên kết'}</span>
              <span>↗</span>
            </a>
          `;
        } else if (kbItem.chapter) {
          navBtnHTML = `
            <button type="button" class="bot-jump-btn" onclick="window.EbookApp.openEbookChapter('${kbItem.chapter}')">
              <span>📖 Mở xem chi tiết "${kbItem.chapterName || 'bài học'}"</span>
              <span>→</span>
            </button>
          `;
        }

        botRow.innerHTML = `
          <div class="bot-msg-bubble">
            <div class="bot-cite-tag">${citeText}</div>
            <div>${formattedAnswer}</div>
            ${promptHTML}
            <div class="eb-bot-voice-actions">
              <button type="button" class="bot-voice-btn" data-audio-key="${kbItem.id || ''}" data-speech="${encodedSpeech}" onclick="window.EbookApp.speakMessage(this)">
                <span>🔊</span>
                <span>Nghe đọc câu trả lời</span>
              </button>
              ${navBtnHTML}
            </div>
          </div>
        `;
        box.appendChild(botRow);
        box.scrollTop = box.scrollHeight;

        // Auto speak if enabled
        if (window.EbookApp.isAutoVoice) {
          const vBtn = botRow.querySelector('.bot-voice-btn');
          if (vBtn) window.EbookApp.speakMessage(vBtn);
        }
      }, 240);
    }
  };

  // Close open modals (Video Theater & Bot Modal) on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const theater = document.getElementById('ekkVideoTheater');
      if (theater && theater.classList.contains('open')) {
        window.EbookApp.closeVideoTheater();
        return;
      }
      const modal = document.getElementById('ngaoBotModalBackdrop');
      if (modal && modal.classList.contains('active')) {
        window.EbookApp.toggleBotModal(false);
      }
    }
  });

  // Setup UX polish: Back-to-top button visibility & auto-hide Bot speech bubble so it never blocks UI
  function initGlobalUxPolish() {
    const bubble = document.getElementById('ngaoBotBubble');
    if (bubble) {
      setTimeout(() => bubble.classList.add('is-hidden'), 4500);
    }
    const scrollBtn = document.getElementById('ngaoScrollTopBtn');
    if (scrollBtn && !window.__ngaoScrollBound) {
      window.__ngaoScrollBound = true;
      window.addEventListener('scroll', () => {
        scrollBtn.classList.toggle('visible', window.scrollY > 420);
      }, { passive: true });
    }
  }

  // Preload voices for speech synthesis
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      try { window.speechSynthesis.getVoices(); } catch(e){}
    };
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      mountGlobalBot();
      initEbookSection();
      initGlobalUxPolish();
    });
  } else {
    mountGlobalBot();
    initEbookSection();
    initGlobalUxPolish();
  }
})();
