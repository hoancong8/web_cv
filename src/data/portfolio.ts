import type { Language } from '../context/LanguageContext';

export interface NavRoute {
  index: string;
  label: string;
  path: string;
}

export interface SubProject {
  id: string;
  title: string;
  stack: string[];
  responsibilities: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  isCurrent?: boolean;
  summary: string;
  responsibilities?: string[];
  projects?: SubProject[];
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  role: string;
  duration: string;
  summary: string;
  features: {
    id: string;
    title: string;
    detail: string;
    layer: string;
  }[];
  techStack: string[];
  githubUrl: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  subtitle: string;
  items: {
    name: string;
    context: string;
    levelTag: string;
  }[];
}

export interface PortfolioContent {
  profile: {
    name: string;
    displayName: string;
    monogram: string;
    role: string;
    navSubtitle: string;
    tagline: string;
    location: string;
    shortLocation: string;
    district: string;
    email: string;
    phone: string;
    github: string;
    githubHandle: string;
    availability: string;
    aboutParagraphs: [string, string];
    education: {
      degree: string;
      institution: string;
      period: string;
      major: string;
      note: string;
    };
    certification: {
      title: string;
      date: string;
    };
    interests: string[];
    additionalNote: string;
  };
  nav: NavRoute[];
  ui: {
    navigating: string;
    loading: string;
    homeCtaWork: string;
    homeCtaContact: string;
    scrollExplore: string;
    focusEyebrow: string;
    focusTitle: string;
    moreAboutMe: string;
    aboutHeaderEyebrow: string;
    interestsLabel: string;
    educationLabel: string;
    certificationLabel: string;
    majorLabel: string;
    trajectoryEyebrow: string;
    trajectoryTitle: string;
    inspectTimeline: string;
    expEyebrow: string;
    expTitle: string;
    expSubtitle: string;
    currentRole: string;
    projectBreakdown: string;
    allProjects: string;
    project1Tab: string;
    project2Tab: string;
    projectsEyebrow: string;
    projectsTitle: string;
    projectsSubtitle: string;
    blueprintLabel: string;
    blueprintSub: string;
    rolePrefix: string;
    projectDetailsBtn: string;
    viewGitHubBtn: string;
    prodEyebrow: string;
    prodTitle: string;
    prodDesc: string;
    openTimelineBtn: string;
    modalFeaturesTitle: string;
    modalStackTitle: string;
    modalCloseBtn: string;
    modalGitHubBtn: string;
    skillsEyebrow: string;
    skillsTitle: string;
    skillsSubtitle: string;
    allCapabilities: string;
    itemsCountLabel: string;
    contactEyebrow: string;
    contactTitle: string;
    contactSubtitle: string;
    emailLabel: string;
    copyEmail: string;
    phoneLabel: string;
    copyPhone: string;
    copied: string;
    githubLabel: string;
    locationLabel: string;
    quickMsgEyebrow: string;
    quickMsgTitle: string;
    quickMsgHint: string;
    formNameLabel: string;
    formNamePlaceholder: string;
    formSubjectLabel: string;
    formSubjectPlaceholder: string;
    formMessageLabel: string;
    formMessagePlaceholder: string;
    formSubmitBtn: string;
  };
  craftPillars: {
    index: string;
    title: string;
    detail: string;
    route: string;
    cta: string;
  }[];
  stats: {
    value: number;
    suffix: string;
    label: string;
    detail: string;
  }[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
}

const SHARED_CONTACTS = {
  monogram: 'NCH',
  email: 'conghoan1182004@gmail.com',
  phone: '0399063596',
  github: 'https://github.com/hoancong8',
  githubHandle: 'github.com/hoancong8',
} as const;

const CONTENT_BY_LANG: Record<Language, PortfolioContent> = {
  en: {
    profile: {
      ...SHARED_CONTACTS,
      name: 'NGUYEN CONG HOAN',
      displayName: 'Nguyen Cong Hoan',
      role: 'Mobile Application Developer',
      navSubtitle: 'Mobile Developer',
      tagline: 'Building digital experiences through clean code and thoughtful design.',
      location: 'Hoang Mai, Hanoi, Vietnam.',
      shortLocation: 'Hanoi, Vietnam.',
      district: 'Hoang Mai District',
      availability: 'Available Full-Time',
      aboutParagraphs: [
        'I am a Mobile Developer with hands-on experience building Flutter and React Native applications. I have experience integrating REST APIs, authentication, role-based permissions, Firebase, booking systems, QR-based features, debugging, and Android application releases.',
        'I enjoy building practical mobile applications and continuously improving my technical skills.',
      ],
      education: {
        degree: 'Bachelor of Information Technology',
        institution: 'Hanoi Open University',
        period: '2022 – Now',
        major: 'Information Technology',
        note: 'Actively engaged in learning and self-study to improve technical skills.',
      },
      certification: {
        title: 'Flutter Zero To Hero - Complete Crash Course For Beginners',
        date: 'June 16, 2025',
      },
      interests: ['Sports (Football & Badminton)', 'Travel', 'Cars'],
      additionalNote:
        'Available to work full time and always eager to learn and adapt to new technologies such as Dart, and more.',
    },
    nav: [
      { index: '01', label: 'Home', path: '/' },
      { index: '02', label: 'About', path: '/about' },
      { index: '03', label: 'Experience', path: '/experience' },
      { index: '04', label: 'Projects', path: '/projects' },
      { index: '05', label: 'Skills', path: '/skills' },
      { index: '06', label: 'Contact', path: '/contact' },
    ],
    ui: {
      navigating: 'Navigating',
      loading: 'Loading',
      homeCtaWork: 'Explore My Work',
      homeCtaContact: 'Contact Me',
      scrollExplore: 'Scroll to explore',
      focusEyebrow: 'Engineering Focus',
      focusTitle: 'Crafted for real-world mobile systems.',
      moreAboutMe: 'More about me',
      aboutHeaderEyebrow: 'About Me',
      interestsLabel: 'Interests',
      educationLabel: 'Education',
      certificationLabel: 'Certification & Readiness',
      majorLabel: 'Major',
      trajectoryEyebrow: 'Career Trajectory',
      trajectoryTitle: 'Experience Timeline',
      inspectTimeline: 'Inspect Full Timeline',
      expEyebrow: 'Work Experience',
      expTitle: 'Professional Timeline',
      expSubtitle:
        'Shipping Flutter modules, React Native UIs, RESTful API integrations, and production Super App workflows.',
      currentRole: 'Current Role',
      projectBreakdown: 'Interactive Project Breakdown',
      allProjects: 'All Projects',
      project1Tab: 'Project 1: C12',
      project2Tab: 'Project 2: TTCP',
      projectsEyebrow: 'Selected Work',
      projectsTitle: 'Featured Project',
      projectsSubtitle:
        'Cross-platform mobile engineering combining clean Flutter UI, Firebase cloud services, and predictable state management.',
      blueprintLabel: 'Interactive Architecture Blueprint',
      blueprintSub: 'Bedsit Rental App · Module Explorer',
      rolePrefix: 'Role',
      projectDetailsBtn: 'Project Details',
      viewGitHubBtn: 'View on GitHub',
      prodEyebrow: 'Production Systems',
      prodTitle: 'Looking for C12 & Government Inspectorate (TTCP) Super App work?',
      prodDesc:
        'Enterprise modules developed at TPV and React Native features at BitB Technology are detailed in the interactive timeline.',
      openTimelineBtn: 'Open Experience Timeline',
      modalFeaturesTitle: 'Documented Application Features',
      modalStackTitle: 'Technology Stack',
      modalCloseBtn: 'Close',
      modalGitHubBtn: 'Open GitHub Repository',
      skillsEyebrow: 'Technical Stack',
      skillsTitle: 'Skills & Capabilities',
      skillsSubtitle:
        'Mobile frameworks, relational & cloud databases, developer tooling, and core engineering workflows.',
      allCapabilities: 'All Capabilities',
      itemsCountLabel: 'items',
      contactEyebrow: 'Contact',
      contactTitle: "Let's Build Something Amazing Together.",
      contactSubtitle:
        'Available for full-time Mobile Developer opportunities in Flutter and React Native.',
      emailLabel: 'Email',
      copyEmail: 'Copy Email',
      phoneLabel: 'Phone',
      copyPhone: 'Copy Phone',
      copied: 'Copied',
      githubLabel: 'GitHub',
      locationLabel: 'Location',
      quickMsgEyebrow: 'Quick Message',
      quickMsgTitle: 'Send an Email',
      quickMsgHint: 'Opens your default mail app pre-addressed to',
      formNameLabel: 'Your Name',
      formNamePlaceholder: 'Recruiter / Collaborator',
      formSubjectLabel: 'Subject',
      formSubjectPlaceholder: 'Flutter Developer Opportunity',
      formMessageLabel: 'Message',
      formMessagePlaceholder: 'Share details about your mobile project or role...',
      formSubmitBtn: 'Open in Email Client',
    },
    craftPillars: [
      {
        index: '01',
        title: 'Flutter & Super App Architecture',
        detail:
          'Building modular Flutter features, integrating RESTful APIs, case workflows, and role-based permissions inside enterprise Super App ecosystems.',
        route: '/experience',
        cta: 'View Experience',
      },
      {
        index: '02',
        title: 'Cross-Platform & Firebase Apps',
        detail:
          'Delivering end-to-end Flutter and React Native apps backed by Firebase Authentication, Cloud Firestore, Storage, Provider state, and Google services.',
        route: '/projects',
        cta: 'Inspect Bedsit App',
      },
      {
        index: '03',
        title: 'API Reliability & Android Delivery',
        detail:
          'Structured request/response parsing, loading and error states, debugging stability issues, and supporting Android application releases.',
        route: '/skills',
        cta: 'Explore Capabilities',
      },
    ],
    stats: [
      {
        value: 2,
        suffix: '',
        label: 'Technology Companies',
        detail: 'BitB Technology & TPV Green Tech',
      },
      {
        value: 3,
        suffix: '',
        label: 'Documented Mobile Products',
        detail: 'C12, TTCP Super App & Bedsit Rental App',
      },
      {
        value: 2,
        suffix: '',
        label: 'Cross-Platform Frameworks',
        detail: 'Flutter & React Native',
      },
      {
        value: 2022,
        suffix: '',
        label: 'IT Studies Started',
        detail: 'Hanoi Open University',
      },
    ],
    experiences: [
      {
        id: 'tpv',
        company: 'CÔNG TY TNHH GIẢI PHÁP CÔNG NGHỆ VÀ CHUYỂN ĐỔI XANH TPV',
        role: 'Mobile Developer',
        period: 'April 2026 – Present',
        isCurrent: true,
        summary:
          'Building production Flutter modules and full-featured mobile applications across enterprise and Super App ecosystems.',
        projects: [
          {
            id: 'c12',
            title: 'Project 1: C12',
            stack: ['Flutter', 'Dart', 'RESTful APIs', 'Android Release'],
            responsibilities: [
              'Developed and maintained Flutter mobile application features.',
              'Integrated RESTful APIs and implemented business logic.',
              'Developed mobile interfaces and functional modules.',
              'Fixed bugs and optimized application performance.',
              'Supported application releases.',
            ],
          },
          {
            id: 'ttcp',
            title: 'Project 2: Government Inspectorate Explanation Management System (TTCP)',
            stack: ['Flutter Modules', 'Super App Integration', 'RESTful APIs', 'RBAC'],
            responsibilities: [
              'Developed Flutter modules integrated into an existing Super App.',
              'Integrated RESTful APIs for explanation request intake and case processing workflows.',
              'Implemented case management, document handling, and workflow processing.',
              'Implemented role-based access permissions.',
              'Handled API responses and errors.',
              'Collaborated with backend and Super App teams.',
            ],
          },
        ],
      },
      {
        id: 'bitb',
        company: 'BITB TECHNOLOGY',
        role: 'Frontend Developer',
        period: 'November 2025 – February 2026',
        isCurrent: false,
        summary:
          'Engineered React Native mobile interfaces, resilient API integrations, and Google service integrations.',
        responsibilities: [
          'Developed and maintained mobile UI features using React Native.',
          'Integrated REST APIs, including request handling, loading states, error handling, and response parsing.',
          'Integrated Google services.',
          'Contributed to debugging and application stability.',
          'Collaborated with the development team.',
        ],
      },
    ],
    projects: [
      {
        id: 'bedsit-rental-app',
        code: 'PROJECT 01',
        title: 'BEDSIT RENTAL APP',
        role: 'Flutter Developer',
        duration: 'October 2025 – November 2025',
        summary:
          'A cross-platform rental property application designed with modern mobile UI, real-time Firebase backend services, and Provider state management.',
        features: [
          {
            id: 'listing',
            title: 'Property Listing',
            detail:
              'Create and publish rental room listings with property details and media uploads via Firebase Storage.',
            layer: 'Storage + Firestore',
          },
          {
            id: 'browse',
            title: 'Browse Available Properties',
            detail:
              'Clean feed exploring available bedsit properties with responsive mobile cards and live Firestore queries.',
            layer: 'Cloud Firestore',
          },
          {
            id: 'auth',
            title: 'User Authentication',
            detail: 'Account registration and sign-in workflows powered by Firebase Authentication.',
            layer: 'Firebase Auth',
          },
          {
            id: 'search',
            title: 'Search and Filter',
            detail:
              'Fast search and property filtering across listings to help users narrow down rental options.',
            layer: 'Provider State',
          },
          {
            id: 'manage',
            title: 'Property Management',
            detail:
              'Dedicated management flow allowing owners to inspect, update, and maintain their posted listings.',
            layer: 'Flutter UI',
          },
          {
            id: 'ui',
            title: 'Modern Mobile UI',
            detail:
              'Cross-platform Flutter interface engineered for smooth mobile navigation and clear readability.',
            layer: 'Dart / Material',
          },
        ],
        techStack: [
          'Flutter',
          'Dart',
          'Firebase Authentication',
          'Firestore Database',
          'Firebase Storage',
          'Provider',
        ],
        githubUrl: 'https://github.com/hoancong8/bedsit_project',
      },
    ],
    skillGroups: [
      {
        id: 'mobile',
        category: 'Mobile Development',
        subtitle: 'Cross-platform & Native Android foundations',
        items: [
          {
            name: 'Flutter',
            context: 'Production modules, Super App integration & cross-platform UI',
            levelTag: 'Primary Stack',
          },
          {
            name: 'Dart',
            context: 'Application business logic, async API parsing & state flows',
            levelTag: 'Primary Stack',
          },
          {
            name: 'React Native',
            context: 'Mobile UI features, REST integration & Google services',
            levelTag: 'Production Exp',
          },
          {
            name: 'Java',
            context: 'Native Android fundamentals & object-oriented architecture',
            levelTag: 'Native Android',
          },
          {
            name: 'Kotlin (Basic)',
            context: 'Native Android ecosystem familiarity & integration',
            levelTag: 'Foundational',
          },
        ],
      },
      {
        id: 'database',
        category: 'Database',
        subtitle: 'Relational schemas & real-time cloud persistence',
        items: [
          {
            name: 'SQL Server',
            context: 'Relational database querying and structured data modeling',
            levelTag: 'Relational',
          },
          {
            name: 'MySQL',
            context: 'Backend database management and local XAMPP testing',
            levelTag: 'Relational',
          },
          {
            name: 'Firebase / Firestore',
            context: 'Authentication, Firestore Database & Storage sync',
            levelTag: 'Cloud / Realtime',
          },
        ],
      },
      {
        id: 'tools',
        category: 'Tools',
        subtitle: 'Version control, API verification & local environments',
        items: [
          {
            name: 'Git',
            context: 'Branching workflows, team collaboration & clean commits',
            levelTag: 'Workflow',
          },
          {
            name: 'GitHub',
            context: 'Repository hosting, code review & project publishing',
            levelTag: 'Collaboration',
          },
          {
            name: 'Postman',
            context: 'RESTful API testing, payload validation & response checks',
            levelTag: 'API Testing',
          },
          {
            name: 'XAMPP',
            context: 'Local server & MySQL development environment',
            levelTag: 'Local Stack',
          },
        ],
      },
      {
        id: 'additional',
        category: 'Additional',
        subtitle: 'Core mobile engineering capabilities',
        items: [
          {
            name: 'REST API Integration',
            context: 'Request handling, loading/error states & JSON parsing',
            levelTag: 'Core Skill',
          },
          {
            name: 'Authentication',
            context: 'Token/session flows & Firebase user authentication',
            levelTag: 'Security',
          },
          {
            name: 'Role-Based Access Control',
            context: 'Permission-gated views and enterprise workflow access',
            levelTag: 'RBAC',
          },
          {
            name: 'State Management',
            context: 'Predictable UI updates with Provider and reactive flows',
            levelTag: 'Architecture',
          },
          {
            name: 'Application Debugging',
            context: 'Root-cause bug fixing, stability & performance tuning',
            levelTag: 'Reliability',
          },
          {
            name: 'Android Release',
            context: 'Production build preparation and release support',
            levelTag: 'Delivery',
          },
        ],
      },
    ],
  },

  vi: {
    profile: {
      ...SHARED_CONTACTS,
      name: 'NGUYỄN CÔNG HOÀN',
      displayName: 'Nguyễn Công Hoàn',
      role: 'Lập trình viên Ứng dụng Di động',
      navSubtitle: 'Lập trình viên Di động',
      tagline: 'Kiến tạo trải nghiệm số bằng mã nguồn sạch và thiết kế chỉn chu.',
      location: 'Hoàng Mai, Hà Nội, Việt Nam.',
      shortLocation: 'Hà Nội, Việt Nam.',
      district: 'Quận Hoàng Mai',
      availability: 'Sẵn sàng Full-Time',
      aboutParagraphs: [
        'Tôi là Lập trình viên Di động với kinh nghiệm thực tế xây dựng các ứng dụng Flutter và React Native. Tôi có kinh nghiệm tích hợp REST API, xác thực người dùng, phân quyền theo vai trò, Firebase, hệ thống đặt lịch, tính năng quét QR, gỡ lỗi và phát hành ứng dụng Android.',
        'Tôi yêu thích việc phát triển những sản phẩm di động thiết thực và không ngừng nâng cao năng lực kỹ thuật mỗi ngày.',
      ],
      education: {
        degree: 'Cử nhân Công nghệ Thông tin',
        institution: 'Đại học Mở Hà Nội',
        period: '2022 – Hiện tại',
        major: 'Công nghệ Thông tin',
        note: 'Chủ động học hỏi và tự nghiên cứu để nâng cao kỹ năng chuyên môn.',
      },
      certification: {
        title: 'Flutter Zero To Hero - Complete Crash Course For Beginners',
        date: '16/06/2025',
      },
      interests: ['Thể thao (Bóng đá & Cầu lông)', 'Du lịch', 'Ô tô'],
      additionalNote:
        'Sẵn sàng làm việc toàn thời gian, luôn cầu tiến và thích nghi nhanh với các công nghệ mới như Dart và nhiều nền tảng khác.',
    },
    nav: [
      { index: '01', label: 'Trang chủ', path: '/' },
      { index: '02', label: 'Giới thiệu', path: '/about' },
      { index: '03', label: 'Kinh nghiệm', path: '/experience' },
      { index: '04', label: 'Dự án', path: '/projects' },
      { index: '05', label: 'Kỹ năng', path: '/skills' },
      { index: '06', label: 'Liên hệ', path: '/contact' },
    ],
    ui: {
      navigating: 'Đang chuyển trang',
      loading: 'Đang tải',
      homeCtaWork: 'Xem Dự Án',
      homeCtaContact: 'Liên Hệ',
      scrollExplore: 'Cuộn để khám phá',
      focusEyebrow: 'Trọng Tâm Kỹ Thuật',
      focusTitle: 'Xây dựng cho các hệ thống di động thực tế.',
      moreAboutMe: 'Tìm hiểu thêm về tôi',
      aboutHeaderEyebrow: 'Giới Thiệu',
      interestsLabel: 'Sở thích',
      educationLabel: 'Học vấn',
      certificationLabel: 'Chứng chỉ & Sẵn sàng',
      majorLabel: 'Chuyên ngành',
      trajectoryEyebrow: 'Lộ Trình Nghề Nghiệp',
      trajectoryTitle: 'Tóm Tắt Kinh Nghiệm',
      inspectTimeline: 'Xem Timeline Chi Tiết',
      expEyebrow: 'Kinh Nghiệm Làm Việc',
      expTitle: 'Timeline Kinh Nghiệm',
      expSubtitle:
        'Phát triển module Flutter, giao diện React Native, tích hợp RESTful API và quy trình nghiệp vụ trong Super App.',
      currentRole: 'Hiện tại',
      projectBreakdown: 'Chi tiết Dự án Tương tác',
      allProjects: 'Tất cả dự án',
      project1Tab: 'Dự án 1: C12',
      project2Tab: 'Dự án 2: TTCP',
      projectsEyebrow: 'Dự Án Tiêu Biểu',
      projectsTitle: 'Dự Án Nổi Bật',
      projectsSubtitle:
        'Ứng dụng di động đa nền tảng kết hợp giao diện Flutter hiện đại, dịch vụ đám mây Firebase và quản lý trạng thái Provider.',
      blueprintLabel: 'Bản Thiết Kế Kiến Trúc Tương Tác',
      blueprintSub: 'Bedsit Rental App · Khám phá Module',
      rolePrefix: 'Vai trò',
      projectDetailsBtn: 'Chi Tiết Dự Án',
      viewGitHubBtn: 'Xem trên GitHub',
      prodEyebrow: 'Dự Án Doanh Nghiệp',
      prodTitle: 'Bạn muốn xem các dự án C12 & Hệ thống Giải trình TTCP?',
      prodDesc:
        'Các module doanh nghiệp tại TPV và tính năng React Native tại BitB Technology được trình bày chi tiết tại timeline kinh nghiệm.',
      openTimelineBtn: 'Mở Timeline Kinh Nghiệm',
      modalFeaturesTitle: 'Các Tính Năng Đã Triển Khai',
      modalStackTitle: 'Công Nghệ Sử Dụng',
      modalCloseBtn: 'Đóng',
      modalGitHubBtn: 'Mở GitHub Repository',
      skillsEyebrow: 'Năng Lực Kỹ Thuật',
      skillsTitle: 'Kỹ Năng & Công Nghệ',
      skillsSubtitle:
        'Framework di động, cơ sở dữ liệu quan hệ & cloud, công cụ phát triển và kỹ năng kỹ thuật cốt lõi.',
      allCapabilities: 'Tất cả kỹ năng',
      itemsCountLabel: 'mục',
      contactEyebrow: 'Liên Hệ',
      contactTitle: 'Hãy Cùng Tạo Nên Những Sản Phẩm Tuyệt Vời.',
      contactSubtitle:
        'Sẵn sàng cho các cơ hội Lập trình viên Di động toàn thời gian với Flutter và React Native.',
      emailLabel: 'Email',
      copyEmail: 'Sao chép Email',
      phoneLabel: 'Điện thoại',
      copyPhone: 'Sao chép SĐT',
      copied: 'Đã sao chép',
      githubLabel: 'GitHub',
      locationLabel: 'Địa điểm',
      quickMsgEyebrow: 'Nhắn Nhanh',
      quickMsgTitle: 'Gửi Email Trực Tiếp',
      quickMsgHint: 'Mở ứng dụng email mặc định gửi sẵn tới',
      formNameLabel: 'Tên của bạn',
      formNamePlaceholder: 'Nhà tuyển dụng / Đối tác',
      formSubjectLabel: 'Tiêu đề',
      formSubjectPlaceholder: 'Cơ hội Flutter Developer',
      formMessageLabel: 'Nội dung',
      formMessagePlaceholder: 'Chia sẻ thông tin về dự án hoặc vị trí tuyển dụng...',
      formSubmitBtn: 'Mở ứng dụng Email',
    },
    craftPillars: [
      {
        index: '01',
        title: 'Kiến trúc Flutter & Super App',
        detail:
          'Phát triển module Flutter tích hợp vào Super App, kết nối RESTful API, xử lý hồ sơ và phân quyền người dùng theo vai trò.',
        route: '/experience',
        cta: 'Xem Kinh Nghiệm',
      },
      {
        index: '02',
        title: 'Ứng dụng Đa nền tảng & Firebase',
        detail:
          'Xây dựng ứng dụng Flutter và React Native hoàn chỉnh với Firebase Authentication, Cloud Firestore, Storage, Provider và dịch vụ Google.',
        route: '/projects',
        cta: 'Xem Bedsit App',
      },
      {
        index: '03',
        title: 'Ổn định API & Phát hành Android',
        detail:
          'Xử lý luồng request/response chuẩn xác, trạng thái tải/lỗi, gỡ lỗi tối ưu hiệu năng và hỗ trợ phát hành ứng dụng Android.',
        route: '/skills',
        cta: 'Khám Phá Kỹ Năng',
      },
    ],
    stats: [
      {
        value: 2,
        suffix: '',
        label: 'Công ty Công nghệ',
        detail: 'BitB Technology & TPV Green Tech',
      },
      {
        value: 3,
        suffix: '',
        label: 'Sản phẩm Di động Thực tế',
        detail: 'C12, TTCP Super App & Bedsit Rental App',
      },
      {
        value: 2,
        suffix: '',
        label: 'Framework Đa nền tảng',
        detail: 'Flutter & React Native',
      },
      {
        value: 2022,
        suffix: '',
        label: 'Năm Bắt Đầu Học CNTT',
        detail: 'Đại học Mở Hà Nội',
      },
    ],
    experiences: [
      {
        id: 'tpv',
        company: 'CÔNG TY TNHH GIẢI PHÁP CÔNG NGHỆ VÀ CHUYỂN ĐỔI XANH TPV',
        role: 'Lập trình viên Di động (Mobile Developer)',
        period: 'Tháng 4/2026 – Hiện tại',
        isCurrent: true,
        summary:
          'Phát triển module Flutter và các ứng dụng di động hoàn chỉnh phục vụ hệ thống doanh nghiệp và nền tảng Super App.',
        projects: [
          {
            id: 'c12',
            title: 'Dự án 1: C12',
            stack: ['Flutter', 'Dart', 'RESTful APIs', 'Android Release'],
            responsibilities: [
              'Phát triển và bảo trì các tính năng ứng dụng di động bằng Flutter.',
              'Tích hợp RESTful API và triển khai logic nghiệp vụ ứng dụng.',
              'Xây dựng giao diện di động và các module chức năng theo yêu cầu dự án.',
              'Sửa lỗi và tối ưu hóa hiệu năng ứng dụng.',
              'Hỗ trợ quy trình phát hành ứng dụng.',
            ],
          },
          {
            id: 'ttcp',
            title: 'Dự án 2: Hệ thống Quản lý Giải trình Thanh tra Chính phủ (TTCP)',
            stack: ['Flutter Modules', 'Super App Integration', 'RESTful APIs', 'RBAC'],
            responsibilities: [
              'Phát triển các module Flutter tích hợp vào nền tảng Super App hiện có.',
              'Tích hợp RESTful API cho quy trình tiếp nhận yêu cầu giải trình và xử lý hồ sơ.',
              'Triển khai tính năng quản lý hồ sơ, xử lý tài liệu và luồng quy trình công việc.',
              'Triển khai phân quyền truy cập theo vai trò (RBAC).',
              'Xử lý dữ liệu phản hồi và ngoại lệ từ API.',
              'Phối hợp chặt chẽ cùng đội ngũ backend và Super App.',
            ],
          },
        ],
      },
      {
        id: 'bitb',
        company: 'BITB TECHNOLOGY',
        role: 'Lập trình viên Frontend (Frontend Developer)',
        period: 'Tháng 11/2025 – Tháng 2/2026',
        isCurrent: false,
        summary:
          'Phát triển giao diện di động bằng React Native, tích hợp REST API chuẩn xác và các dịch vụ của Google.',
        responsibilities: [
          'Phát triển và bảo trì các tính năng giao diện di động bằng React Native.',
          'Tích hợp REST API bao gồm gửi request, xử lý trạng thái tải, bắt lỗi và phân tích response.',
          'Tích hợp các dịch vụ của Google.',
          'Tham gia gỡ lỗi và cải thiện độ ổn định của ứng dụng.',
          'Phối hợp cùng đội ngũ phát triển để bàn giao và bảo trì tính năng.',
        ],
      },
    ],
    projects: [
      {
        id: 'bedsit-rental-app',
        code: 'DỰ ÁN 01',
        title: 'BEDSIT RENTAL APP',
        role: 'Flutter Developer',
        duration: 'Tháng 10/2025 – Tháng 11/2025',
        summary:
          'Ứng dụng thuê phòng trọ đa nền tảng với giao diện di động hiện đại, backend thời gian thực trên Firebase và quản lý trạng thái bằng Provider.',
        features: [
          {
            id: 'listing',
            title: 'Đăng Tin Cho Thuê',
            detail:
              'Tạo và đăng tin phòng trọ kèm thông tin chi tiết và tải ảnh lên qua Firebase Storage.',
            layer: 'Storage + Firestore',
          },
          {
            id: 'browse',
            title: 'Duyệt Phòng Hiện Có',
            detail:
              'Hiển thị danh sách phòng trọ đang trống với thẻ giao diện mượt mà và truy vấn Firestore trực tiếp.',
            layer: 'Cloud Firestore',
          },
          {
            id: 'auth',
            title: 'Xác Thực Người Dùng',
            detail: 'Luồng đăng ký và đăng nhập tài khoản bảo mật bằng Firebase Authentication.',
            layer: 'Firebase Auth',
          },
          {
            id: 'search',
            title: 'Tìm Kiếm & Bộ Lọc',
            detail:
              'Tìm kiếm nhanh và lọc tin đăng theo nhu cầu để người dùng chọn phòng phù hợp.',
            layer: 'Provider State',
          },
          {
            id: 'manage',
            title: 'Quản Lý Tin Đăng',
            detail:
              'Giao diện quản lý giúp chủ trọ theo dõi, cập nhật và quản trị các tin đã đăng.',
            layer: 'Flutter UI',
          },
          {
            id: 'ui',
            title: 'Giao Diện Hiện Đại',
            detail:
              'Thiết kế giao diện Flutter đa nền tảng tối ưu trải nghiệm điều hướng và hiển thị trên di động.',
            layer: 'Dart / Material',
          },
        ],
        techStack: [
          'Flutter',
          'Dart',
          'Firebase Authentication',
          'Firestore Database',
          'Firebase Storage',
          'Provider',
        ],
        githubUrl: 'https://github.com/hoancong8/bedsit_project',
      },
    ],
    skillGroups: [
      {
        id: 'mobile',
        category: 'Phát triển Di động',
        subtitle: 'Nền tảng đa nền tảng & Android gốc',
        items: [
          {
            name: 'Flutter',
            context: 'Phát triển module thực tế, tích hợp Super App & giao diện đa nền tảng',
            levelTag: 'Công nghệ chính',
          },
          {
            name: 'Dart',
            context: 'Xử lý logic nghiệp vụ, bất đồng bộ API & luồng trạng thái',
            levelTag: 'Công nghệ chính',
          },
          {
            name: 'React Native',
            context: 'Tính năng giao diện di động, tích hợp REST API & dịch vụ Google',
            levelTag: 'Kinh nghiệm thực tế',
          },
          {
            name: 'Java',
            context: 'Nền tảng Android gốc & lập trình hướng đối tượng',
            levelTag: 'Android gốc',
          },
          {
            name: 'Kotlin (Basic)',
            context: 'Hiểu biết cơ bản và làm việc với hệ sinh thái Android hiện đại',
            levelTag: 'Cơ bản',
          },
        ],
      },
      {
        id: 'database',
        category: 'Cơ sở dữ liệu',
        subtitle: 'Hệ quản trị quan hệ & lưu trữ cloud thời gian thực',
        items: [
          {
            name: 'SQL Server',
            context: 'Truy vấn cơ sở dữ liệu quan hệ và mô hình hóa dữ liệu',
            levelTag: 'Quan hệ',
          },
          {
            name: 'MySQL',
            context: 'Quản trị dữ liệu backend và kiểm thử cục bộ trên XAMPP',
            levelTag: 'Quan hệ',
          },
          {
            name: 'Firebase / Firestore',
            context: 'Xác thực người dùng, Firestore Database & đồng bộ Storage',
            levelTag: 'Cloud / Realtime',
          },
        ],
      },
      {
        id: 'tools',
        category: 'Công cụ',
        subtitle: 'Quản lý mã nguồn, kiểm thử API & môi trường cục bộ',
        items: [
          {
            name: 'Git',
            context: 'Quản lý nhánh, làm việc nhóm và kiểm soát phiên bản',
            levelTag: 'Quy trình',
          },
          {
            name: 'GitHub',
            context: 'Lưu trữ mã nguồn, review code và chia sẻ dự án',
            levelTag: 'Cộng tác',
          },
          {
            name: 'Postman',
            context: 'Kiểm thử RESTful API, kiểm tra payload và dữ liệu trả về',
            levelTag: 'Kiểm thử API',
          },
          {
            name: 'XAMPP',
            context: 'Môi trường máy chủ cục bộ và MySQL phục vụ phát triển',
            levelTag: 'Môi trường Local',
          },
        ],
      },
      {
        id: 'additional',
        category: 'Kỹ năng Bổ trợ',
        subtitle: 'Năng lực kỹ thuật di động cốt lõi',
        items: [
          {
            name: 'REST API Integration',
            context: 'Xử lý request, trạng thái tải/lỗi và phân tích dữ liệu JSON',
            levelTag: 'Kỹ năng cốt lõi',
          },
          {
            name: 'Authentication',
            context: 'Luồng phiên đăng nhập & xác thực người dùng Firebase',
            levelTag: 'Bảo mật',
          },
          {
            name: 'Role-Based Access Control',
            context: 'Phân quyền giao diện và luồng xử lý theo vai trò người dùng',
            levelTag: 'Phân quyền RBAC',
          },
          {
            name: 'State Management',
            context: 'Quản lý trạng thái dự đoán được với Provider và luồng phản hồi',
            levelTag: 'Kiến trúc',
          },
          {
            name: 'Application Debugging',
            context: 'Tìm nguyên nhân gốc, sửa lỗi ổn định và tối ưu hiệu năng',
            levelTag: 'Độ ổn định',
          },
          {
            name: 'Android Release',
            context: 'Chuẩn bị bản build sản phẩm và hỗ trợ phát hành ứng dụng',
            levelTag: 'Bàn giao',
          },
        ],
      },
    ],
  },
};

export function getPortfolioContent(lang: Language): PortfolioContent {
  return CONTENT_BY_LANG[lang];
}
