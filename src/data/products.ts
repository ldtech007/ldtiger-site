import type { Lang } from '../i18n/ui';

export interface ProductLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: string;
  platform: string;
  description: string;
  features: string[];
  screenshot?: string;
  primaryUrl: string;
  primaryLabel: string;
  appStoreUrl?: string;
  legalLinks: ProductLink[];
}

const PRODUCTS_ZH: Product[] = [
  {
    id: 'finderx',
    name: 'FinderX',
    tagline: 'macOS 右键菜单增强工具',
    category: '桌面效率',
    platform: 'macOS',
    description:
      '弥补 macOS 原生 Finder 右键菜单的不足，将多步文件操作简化为一步直达，提升日常开发与办公效率。',
    features: [
      '原生级“剪切”与移动文件',
      '快速新建 Markdown / Python / Swift / JSON 等文件',
      '一键在 Terminal、iTerm2 或 VS Code 打开当前目录',
      '内置局域网快传，手机扫码极速下载文件',
    ],
    screenshot: '/img/finderx_screenshot.jpg',
    primaryUrl: 'https://finderx.ldtiger.com/',
    primaryLabel: '访问产品官网',
    appStoreUrl: 'https://apps.apple.com/cn/app/finderx-right-click-menu/id6761462916',
    legalLinks: [
      { label: '隐私政策', href: '/finderx-privacy.html' },
      { label: '技术支持', href: '/finderx-support.html' },
    ],
  },
  {
    id: 'airplayx',
    name: 'AirPlayX（投屏了么）',
    tagline: '超低延迟屏幕镜像与浏览器投屏',
    category: '音视频投屏',
    platform: 'iOS / iPadOS',
    description:
      '专为 iOS 设计的高性能屏幕镜像与流媒体投射应用，支持现代浏览器免客户端接收画面。',
    features: [
      '超低延迟 iPhone / iPad 实时屏幕镜像',
      '无线高清摄像头模式',
      '4K 照片与视频一键投射',
      '支持 Chrome / Safari / Edge 浏览器免客户端接收',
    ],
    screenshot: '/img/airplayx_screenshot.jpg',
    primaryUrl: 'https://airplayx.ldtiger.com/',
    primaryLabel: '访问产品官网',
    appStoreUrl: 'https://apps.apple.com/cn/app/airplayx-screen-mirroring/id6761013060',
    legalLinks: [
      { label: '隐私政策', href: '/privacy-policy.html' },
      { label: '服务条款', href: '/screenmirroring_TermsOfService.html' },
      { label: '技术支持', href: '/screenmirroring_support.html' },
    ],
  },
  {
    id: 'sublive',
    name: '随译 SubLive',
    tagline: '实时视频双语字幕与离线翻译',
    category: 'AI 字幕翻译',
    platform: 'iOS / iPadOS',
    description:
      '提供端侧实时语音识别与离线翻译字幕功能，适合外语视频学习、会议记录与直播观看。',
    features: [
      '端侧实时语音识别，低延迟出字',
      '多语种双语字幕实时翻译',
      '支持画中画与悬浮窗体验',
    ],
    screenshot: '/img/sublive_screenshot.jpg',
    primaryUrl: 'https://sublive.ldtiger.com/',
    primaryLabel: '访问产品官网',
    appStoreUrl: 'https://apps.apple.com/cn/app/id6836255871',
    legalLinks: [
      { label: '隐私政策', href: '/subtitle_privacy-policy.html' },
      { label: '服务条款', href: '/subtitle_terms-of-service.html' },
    ],
  },
  {
    id: 'tmirror',
    name: 'TMirror',
    tagline: 'Tesla 车载浏览器无线投屏',
    category: '车载投屏',
    platform: 'iOS / iPadOS',
    description:
      '无需额外硬件接收器，通过手机个人热点即可将 iPhone / iPad 屏幕实时投射到特斯拉中控浏览器。',
    features: [
      '特斯拉车载浏览器即开即用',
      '个人热点无线低延迟传输',
      '免硬件、轻量化连接体验',
    ],
    screenshot: '/img/tmirror_screenshot.jpg',
    primaryUrl: 'https://tmirror.ldtiger.com/',
    primaryLabel: '访问产品官网',
    appStoreUrl: 'https://apps.apple.com/us/app/id6764506782',
    legalLinks: [
      { label: '隐私政策', href: '/tmirror_privacy.html' },
      { label: '服务条款', href: '/tmirror_terms.html' },
    ],
  },
  {
    id: 'shrinkkit',
    name: 'ShrinkKit',
    tagline: '本地视频与照片高效压缩工具',
    category: '媒体工具',
    platform: 'iOS',
    description:
      '在设备本地快速压缩大体积视频与照片，显著释放手机存储空间，兼顾画质与数据隐私。',
    features: [
      '大体积视频高效压缩瘦身',
      '批量照片压缩与空间释放',
      '纯本地端侧处理，保护个人隐私',
    ],
    screenshot: '/img/shrinkkit_screenshot.jpg',
    primaryUrl: 'https://shrinkkit.ldtiger.com/',
    primaryLabel: '访问产品官网',
    appStoreUrl: 'https://apps.apple.com/us/app/id6839039627',
    legalLinks: [
      { label: '隐私政策', href: '/shrinkkit_privacy-policy.html' },
      { label: '技术支持', href: '/shrinkkit_support.html' },
    ],
  },
  {
    id: 'snapid',
    name: '随拍证件照 SnapID',
    tagline: '智能护照与各类证件照制作',
    category: '图像处理',
    platform: 'iOS',
    description:
      '一键智能人像抠图换底色，内置全球主流护照、签证及考试证件照尺寸模板，本地安全处理。',
    features: [
      'AI 人像抠图与标准底色替换',
      '覆盖一寸/二寸/护照/签证等规格',
      '本地处理，不上传个人照片',
    ],
    screenshot: '/img/snapid_screenshot.jpg',
    primaryUrl: 'https://snapid.ldtiger.com/',
    primaryLabel: '访问产品官网',
    appStoreUrl: 'https://apps.apple.com/cn/app/id6838270628',
    legalLinks: [
      { label: '隐私政策', href: '/snapid_privacy-policy.html' },
      { label: '服务条款', href: '/snapid_terms-of-service.html' },
    ],
  },
  {
    id: 'studfinder',
    name: 'StudFinder（金属磁场探测仪）',
    tagline: '磁场探测、水平仪与随身测量工具箱',
    category: '实用工具',
    platform: 'iOS',
    description:
      '融合磁场金属探测、水平仪、屏幕标尺、角度测量与带水印相机于一体的随身 DIY 工具箱。',
    features: [
      '高精度磁场变化金属探测',
      '水平仪 / 气泡仪与角度测量',
      '屏幕直尺与工程水印相机',
    ],
    screenshot: '/img/studfinder_screenshot.jpg',
    primaryUrl: 'https://apps.apple.com/cn/app/id6832561749',
    primaryLabel: 'App Store 查看',
    appStoreUrl: 'https://apps.apple.com/cn/app/id6832561749',
    legalLinks: [
      { label: '隐私政策', href: '/studfinder_privacy-policy.html' },
      { label: '服务条款', href: '/studfinder_terms-of-service.html' },
    ],
  },
  {
    id: 'oneoffer',
    name: 'OneOffer',
    tagline: '校招面经随手记与题库平台',
    category: '求职效率',
    platform: 'Web',
    description:
      '专为校招与技术求职者设计的面试题目管理与面经记录平台，与算法最优解专栏深度联动。',
    features: [
      '高频校招面经结构化记录',
      '按公司、岗位与知识点高效检索',
      '与 101 篇力扣 Hot100/Blind75 题解联动',
    ],
    screenshot: '/img/oneoffer_screenshot.jpg',
    primaryUrl: 'https://oneoffer.vip',
    primaryLabel: '访问 OneOffer',
    legalLinks: [],
  },
];

const PRODUCTS_EN: Product[] = [
  {
    id: 'finderx',
    name: 'FinderX',
    tagline: 'Supercharge Your Mac Finder Right-Click Menu',
    category: 'Productivity',
    platform: 'macOS',
    description:
      'Brings essential power actions directly to your macOS Finder context menu, turning multi-step file workflows into a single click.',
    features: [
      'Native-feel Cut & Move for files',
      'Instant new file creation (Markdown, Python, Swift, JSON)',
      'Open current folder in Terminal, iTerm2, or VS Code',
      'Built-in LAN QR transfer for instant phone downloads',
    ],
    screenshot: '/img/finderx_screenshot.jpg',
    primaryUrl: 'https://finderx.ldtiger.com/',
    primaryLabel: 'Visit Product Site',
    appStoreUrl: 'https://apps.apple.com/us/app/finderx-right-click-menu/id6761462916',
    legalLinks: [
      { label: 'Privacy Policy', href: '/finderx-privacy.html' },
      { label: 'Support', href: '/finderx-support.html' },
    ],
  },
  {
    id: 'airplayx',
    name: 'AirPlayX',
    tagline: 'Ultra-Low-Latency Screen Mirroring to Any Browser',
    category: 'Casting & Media',
    platform: 'iOS / iPadOS',
    description:
      'High-performance wireless screen mirroring and media casting for iPhone and iPad — received directly in Chrome, Safari, or Edge with zero client installs.',
    features: [
      'Real-time iPhone & iPad screen mirroring',
      'Wireless HD camera streaming mode',
      'One-tap 4K photo and video casting',
      'Zero-install browser receiver (Chrome / Safari / Edge)',
    ],
    screenshot: '/img/airplayx_screenshot.jpg',
    primaryUrl: 'https://airplayx.ldtiger.com/',
    primaryLabel: 'Visit Product Site',
    appStoreUrl: 'https://apps.apple.com/us/app/airplayx-screen-mirroring/id6761013060',
    legalLinks: [
      { label: 'Privacy Policy', href: '/privacy-policy.html' },
      { label: 'Terms of Service', href: '/screenmirroring_TermsOfService.html' },
      { label: 'Support', href: '/screenmirroring_support.html' },
    ],
  },
  {
    id: 'sublive',
    name: 'SubLive',
    tagline: 'Real-Time Bilingual Video Subtitles & Offline Translation',
    category: 'AI Subtitles',
    platform: 'iOS / iPadOS',
    description:
      'On-device speech recognition and offline subtitle translation for watching foreign videos, livestreams, and online courses.',
    features: [
      'Low-latency on-device speech recognition',
      'Real-time bilingual subtitle translation',
      'Picture-in-Picture & floating overlay support',
    ],
    screenshot: '/img/sublive_screenshot.jpg',
    primaryUrl: 'https://sublive.ldtiger.com/',
    primaryLabel: 'Visit Product Site',
    appStoreUrl: 'https://apps.apple.com/us/app/id6836255871',
    legalLinks: [
      { label: 'Privacy Policy', href: '/subtitle_privacy-policy.html' },
      { label: 'Terms of Service', href: '/subtitle_terms-of-service.html' },
    ],
  },
  {
    id: 'tmirror',
    name: 'TMirror',
    tagline: 'Wireless Screen Mirroring for Tesla In-Car Browser',
    category: 'In-Car Casting',
    platform: 'iOS / iPadOS',
    description:
      'Mirror your iPhone or iPad screen straight to your Tesla center display browser over Personal Hotspot — no extra hardware dongles required.',
    features: [
      'Works directly in the built-in Tesla browser',
      'Low-latency streaming over Personal Hotspot',
      'Zero external hardware or adapters needed',
    ],
    screenshot: '/img/tmirror_screenshot.jpg',
    primaryUrl: 'https://tmirror.ldtiger.com/',
    primaryLabel: 'Visit Product Site',
    appStoreUrl: 'https://apps.apple.com/us/app/id6764506782',
    legalLinks: [
      { label: 'Privacy Policy', href: '/tmirror_privacy.html' },
      { label: 'Terms of Service', href: '/tmirror_terms.html' },
    ],
  },
  {
    id: 'shrinkkit',
    name: 'ShrinkKit',
    tagline: 'On-Device Video & Photo Compressor for iPhone',
    category: 'Media Utility',
    platform: 'iOS',
    description:
      'Reclaim gigabytes of iPhone storage by compressing large videos and photos locally on your device — fast, crisp, and private.',
    features: [
      'High-efficiency video compression',
      'Batch photo compression & storage cleanup',
      '100% on-device processing for privacy',
    ],
    screenshot: '/img/shrinkkit_screenshot.jpg',
    primaryUrl: 'https://shrinkkit.ldtiger.com/',
    primaryLabel: 'Visit Product Site',
    appStoreUrl: 'https://apps.apple.com/us/app/id6839039627',
    legalLinks: [
      { label: 'Privacy Policy', href: '/shrinkkit_privacy-policy.html' },
      { label: 'Support', href: '/shrinkkit_support.html' },
    ],
  },
  {
    id: 'snapid',
    name: 'SnapID',
    tagline: 'Passport & ID Photo Studio on iPhone',
    category: 'Photo Studio',
    platform: 'iOS',
    description:
      'Create compliant passport, visa, and ID photos in seconds with AI background removal and official global size templates — processed locally.',
    features: [
      'AI portrait cutout & compliant background colors',
      'Global passport, visa & ID size presets',
      'Private on-device processing with no uploads',
    ],
    screenshot: '/img/snapid_screenshot.jpg',
    primaryUrl: 'https://snapid.ldtiger.com/',
    primaryLabel: 'Visit Product Site',
    appStoreUrl: 'https://apps.apple.com/us/app/id6838270628',
    legalLinks: [
      { label: 'Privacy Policy', href: '/snapid_privacy-policy.html' },
      { label: 'Terms of Service', href: '/snapid_terms-of-service.html' },
    ],
  },
  {
    id: 'studfinder',
    name: 'StudFinder',
    tagline: 'Magnetometer, Spirit Level & Pocket Measurement Toolkit',
    category: 'Utility Toolkit',
    platform: 'iOS',
    description:
      'An all-in-one DIY measurement toolkit combining magnetic metal detection, spirit level, screen ruler, protractor, and watermarked camera.',
    features: [
      'Precision magnetic field metal detection',
      'Spirit level & angle protractor',
      'On-screen ruler & field-note camera',
    ],
    screenshot: '/img/studfinder_screenshot.jpg',
    primaryUrl: 'https://apps.apple.com/us/app/id6832561749',
    primaryLabel: 'View on App Store',
    appStoreUrl: 'https://apps.apple.com/us/app/id6832561749',
    legalLinks: [
      { label: 'Privacy Policy', href: '/studfinder_privacy-policy.html' },
      { label: 'Terms of Service', href: '/studfinder_terms-of-service.html' },
    ],
  },
  {
    id: 'oneoffer',
    name: 'OneOffer',
    tagline: 'Campus Interview Prep & Experience Tracker',
    category: 'Career Tools',
    platform: 'Web',
    description:
      'A structured interview question and experience tracker built for software engineering candidates, paired with our algorithm solutions archive.',
    features: [
      'Structured interview experience notes',
      'Filter by company, role & topic',
      'Linked with 101 LeetCode Hot 100 / Blind 75 guides',
    ],
    screenshot: '/img/oneoffer_screenshot.jpg',
    primaryUrl: 'https://oneoffer.vip',
    primaryLabel: 'Visit OneOffer',
    legalLinks: [],
  },
];

export function getProducts(lang: Lang): Product[] {
  return lang === 'en' ? PRODUCTS_EN : PRODUCTS_ZH;
}

export const PRODUCTS = PRODUCTS_ZH;
