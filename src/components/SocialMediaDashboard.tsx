import React, { useState, useMemo } from 'react';
import { 
  MessageSquare, 
  Share2, 
  MessageCircle, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  ThumbsUp, 
  Activity, 
  Filter, 
  ArrowUpRight,
  ShieldCheck,
  Send,
  HelpCircle,
  AlertTriangle,
  Copy,
  Check,
  BarChart3,
  Layers,
  Sparkles,
  Info,
  ExternalLink,
  Eye,
  EyeOff,
  Lightbulb,
  Target
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell, 
  PieChart, 
  Pie, 
  LineChart, 
  Line, 
  CartesianGrid, 
  Legend 
} from 'recharts';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { SocialMediaData, MonthlySocialMediaRow, SocialMediaTopicsData } from '../types';
import { DEFAULT_SOCIAL_MEDIA_DATA, DEFAULT_SOCIAL_MEDIA_TOPICS } from '../lib/sheets';

export interface SocialMediaDashboardProps {
  searchTerm?: string;
  socialData?: SocialMediaData;
}

// Official Social Media SVG Logos
function InstagramLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <defs>
        <radialGradient id="ig-grad-share" cx="20%" cy="100%" r="120%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-grad-share)" />
      <rect x="5.5" y="5.5" width="13" height="13" rx="3.5" stroke="#ffffff" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.2" stroke="#ffffff" strokeWidth="1.8" />
      <circle cx="15.8" cy="8.2" r="0.9" fill="#ffffff" />
    </svg>
  );
}

function FacebookLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="#1877F2" />
      <path d="M14.5 12.5H12.5V19H9.8V12.5H8.5V10.2H9.8V8.7C9.8 7.3 10.5 6 12.8 6H14.8V8.3H13.4C12.7 8.3 12.5 8.7 12.5 9.2V10.2H14.8L14.5 12.5Z" fill="#ffffff" />
    </svg>
  );
}

function WhatsAppLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="#25D366" />
      <path d="M17.2 14.5C16.9 14.3 15.5 13.6 15.2 13.5C14.9 13.4 14.7 13.4 14.5 13.7C14.3 14 13.7 14.7 13.5 14.9C13.3 15.1 13.1 15.1 12.8 15C12.5 14.8 11.5 14.5 10.4 13.5C9.5 12.7 8.9 11.7 8.7 11.4C8.5 11.1 8.7 11 8.8 10.8C9 10.7 9.1 10.5 9.3 10.3C9.4 10.1 9.5 10 9.6 9.8C9.7 9.6 9.6 9.4 9.5 9.3C9.4 9.2 8.8 7.7 8.6 7.1C8.3 6.5 8.1 6.6 8 6.6H7.5C7.3 6.6 6.9 6.7 6.6 7C6.3 7.3 5.5 8.1 5.5 9.6C5.5 11.1 6.6 12.6 6.8 12.8C6.9 13 9 16.3 12.3 17.6C15.1 18.7 15.6 18.3 16.2 18.2C16.8 18.1 17.9 17.5 18.1 16.8C18.4 16.1 18.4 15.5 18.3 15.4C18.2 15.3 17.5 14.8 17.2 14.5Z" fill="#ffffff" />
    </svg>
  );
}

function XLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="#000000" />
      <path d="M16.5 6H18.5L14.1 11L19.2 18H15.1L11.9 13.7L8.2 18H6.2L10.8 12.7L6 6H10.2L13.1 9.9L16.5 6ZM15.8 16.7H16.9L9.4 7.2H8.2L15.8 16.7Z" fill="#ffffff" />
    </svg>
  );
}

function TikTokLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="#010101" />
      <path d="M15.8 9.2C15.1 9.2 14.5 8.9 14 8.5V14.1C14 16.3 12.2 18 10 18C7.8 18 6 16.2 6 14C6 11.8 7.8 10 10 10C10.2 10 10.4 10 10.6 10.1V12.2C10.4 12.1 10.2 12.1 10 12.1C8.9 12.1 8 13 8 14.1C8 15.2 8.9 16.1 10 16.1C11.1 16.1 12 15.2 12 14.1V6H14.1C14.2 7.1 15 8 16.1 8.1V9.2C16 9.2 15.9 9.2 15.8 9.2Z" fill="#25F4EE" />
      <path d="M16.1 8.8C15.3 8.8 14.6 8.5 14.1 8V14C14 16.2 12.2 18 10 18C8.8 18 7.7 17.5 7 16.7C7.8 17.3 8.8 17.7 9.8 17.7C12 17.7 13.8 15.9 13.8 13.7V6.2C14.5 7.1 15.5 7.7 16.7 7.8V6.8C15.7 6.6 14.9 5.8 14.8 4.8H12.7V12.8C12.4 12.4 11.9 12.1 11.3 12.1C10.2 12.1 9.3 13 9.3 14.1C9.3 15 9.9 15.7 10.7 16C10.2 15.8 9.8 15.3 9.8 14.6C9.8 13.5 10.7 12.6 11.8 12.6C12.3 12.6 12.7 12.8 13 13.1V6.2H14.8C14.9 7.2 15.7 8 16.7 8.2V8.8C16.5 8.8 16.3 8.8 16.1 8.8Z" fill="#FE2C55" opacity="0.85" />
    </svg>
  );
}

function YouTubeLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="#FF0000" />
      <path d="M18.8 9.2C18.7 8.6 18.2 8.1 17.6 7.9C16.5 7.6 12 7.6 12 7.6C12 7.6 7.5 7.6 6.4 7.9C5.8 8.1 5.3 8.6 5.2 9.2C4.9 10.3 4.9 12 4.9 12C4.9 12 4.9 13.7 5.2 14.8C5.3 15.4 5.8 15.9 6.4 16.1C7.5 16.4 12 16.4 12 16.4C12 16.4 16.5 16.4 17.6 16.1C18.2 15.9 18.7 15.4 18.8 14.8C19.1 13.7 19.1 12 19.1 12C19.1 12 19.1 10.3 18.8 9.2ZM10.5 14.1V9.9L14.2 12L10.5 14.1Z" fill="#ffffff" />
    </svg>
  );
}

function EmailLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="#F59E0B" />
      <path d="M6 8.5C6 7.7 6.7 7 7.5 7H16.5C17.3 7 18 7.7 18 8.5V15.5C18 16.3 17.3 17 16.5 17H7.5C6.7 17 6 16.3 6 15.5V8.5Z" stroke="#ffffff" strokeWidth="1.5" />
      <path d="M6.5 8.5L12 12.5L17.5 8.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ThreadsLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 192 192" fill="none">
      <rect width="192" height="192" rx="44" fill="#000000" />
      <path 
        fill="#ffffff" 
        d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4148 44.745 97.2678 44.745 97.1207 44.745C83.8436 44.745 72.8252 50.1517 65.0441 60.4704C57.4819 70.4984 53.6493 84.819 53.9452 101.996C54.2492 119.537 60.1037 133.407 70.9231 142.235C80.2031 149.809 92.5192 153.284 106.666 152.282C118.892 151.415 129.549 146.953 137.409 139.38C143.766 133.254 147.886 125.132 149.336 115.824H135.041C133.447 122.251 130.34 127.674 125.803 131.791C120.088 136.968 112.569 139.756 103.58 140.108C91.4398 140.584 81.3325 137.381 74.2255 130.793C66.1966 123.352 61.9427 111.455 61.6841 95.8327C61.4542 81.9366 64.9123 70.4357 71.9546 61.9798C77.4087 55.4344 85.3414 51.5204 95.0347 51.5204C111.432 51.5204 121.758 61.916 123.003 81.6508C117.848 79.5229 111.752 78.431 104.838 78.431C86.7458 78.431 74.9392 88.9469 74.9392 105.158C74.9392 119.789 84.7954 129.538 98.7107 129.538C111.236 129.538 120.738 123.003 124.646 111.39C127.358 116.143 131.026 119.897 135.539 122.508C137.892 123.869 140.569 124.965 143.518 125.688C143.766 126.315 144.041 126.934 144.343 127.534C147.284 133.376 151.725 137.947 157.348 140.852V127.087C154.218 125.044 151.815 122.029 150.365 118.275C148.824 114.285 148.016 109.43 148.016 103.883C148.016 102.321 148.077 100.744 148.199 99.1673C148.337 97.4116 148.537 95.6637 148.799 93.9317H141.537V88.9883ZM110.158 119.988C101.583 119.988 95.8427 114.153 95.8427 105.776C95.8427 96.9531 102.368 91.247 111.691 91.247C116.035 91.247 120.047 92.0124 123.471 93.475C122.518 110.519 116.892 119.988 110.158 119.988Z"
      />
    </svg>
  );
}

// Custom VIKA (Voice Interaktif JKN) Voice Assistant SVG Logo
function VikaLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vika-badge-grad" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="50%" stopColor="#0d9488" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="vika-shine" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="8.5" fill="url(#vika-badge-grad)" />
      <rect x="1.5" y="1.5" width="29" height="29" rx="8" stroke="url(#vika-shine)" strokeWidth="1" />
      {/* Headset / Voice Assistant Arch & Mic */}
      <rect x="13.25" y="7.5" width="5.5" height="9.5" rx="2.75" fill="#ffffff" />
      <path d="M10.5 14.5C10.5 17.5376 12.9624 20 16 20C19.0376 20 21.5 17.5376 21.5 14.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 20V23.5M12.75 23.5H19.25" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      {/* Interactive Soundwave Bars */}
      <path d="M7.2 12.5V16.5" stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round" />
      <path d="M24.8 12.5V16.5" stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round" />
      <path d="M4.5 13.8V15.2" stroke="#d1fae5" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M27.5 13.8V15.2" stroke="#d1fae5" strokeWidth="1.8" strokeLinecap="round" />
      {/* Interactive Sparkle Accent */}
      <path d="M24.5 6.2L25.1 7.7L26.6 8.3L25.1 8.9L24.5 10.4L23.9 8.9L22.4 8.3L23.9 7.7L24.5 6.2Z" fill="#fde68a" />
    </svg>
  );
}

function VikaWatermark({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="13" y="6.5" width="6" height="10.5" rx="3" stroke="#ffffff" strokeWidth="1.8" />
      <path d="M9.5 14.5C9.5 18.0899 12.4101 21 16 21C19.5899 21 22.5 18.0899 22.5 14.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 21V25M12 25H20" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6.2 11.5V17.5M3.2 13.2V15.8M25.8 11.5V17.5M28.8 13.2V15.8" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// Map Official Social Media Accounts
const SOCIAL_ACCOUNTS: Record<string, { account: string; Logo: React.ComponentType<{ className?: string }> }> = {
  instagram: {
    account: '@bpjskesehatan_ri',
    Logo: InstagramLogo
  },
  facebook: {
    account: '@BPJSKesehatanRI',
    Logo: FacebookLogo
  },
  whatsapp: {
    account: '0811-10-165-165',
    Logo: WhatsAppLogo
  },
  x: {
    account: '@BPJSKesehatanRI',
    Logo: XLogo
  },
  tiktok: {
    account: '@bpjskesehatan_ri',
    Logo: TikTokLogo
  },
  youtube: {
    account: 'BPJS Kesehatan',
    Logo: YouTubeLogo
  },
  email: {
    account: 'carecenter@bpjs-kesehatan.co.id',
    Logo: EmailLogo
  },
  threads: {
    account: '@bpjskesehatan_ri',
    Logo: ThreadsLogo
  }
};

export function SocialMediaDashboard({ 
  searchTerm = '', 
  socialData = DEFAULT_SOCIAL_MEDIA_DATA 
}: SocialMediaDashboardProps) {
  const [selectedChannel, setSelectedChannel] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'all' | 'social' | 'vika'>('all');
  const [copied, setCopied] = useState(false);
  const [topicCategory, setTopicCategory] = useState<'all' | 'informasi' | 'pengaduan'>('all');
  const [showDetailTable, setShowDetailTable] = useState<boolean>(true);

  const topicsData = socialData.topics || DEFAULT_SOCIAL_MEDIA_TOPICS;
  const maxInfoPct = Math.max(...topicsData.informasi.map(i => i.persenVal), 1);
  const maxPengaduanPct = Math.max(...topicsData.pengaduan.map(i => i.persenVal), 1);
  const topInfo = topicsData.informasi[0];
  const topPengaduan = topicsData.pengaduan[0];

  // Filter months by search query
  const filteredMonthly = useMemo(() => {
    if (!searchTerm.trim()) return socialData.monthly;
    const q = searchTerm.toLowerCase().trim();
    return socialData.monthly.filter(item => 
      item.bulan.toLowerCase().includes(q)
    );
  }, [socialData.monthly, searchTerm]);

  // Aggregate metrics based on filtered months
  const filteredTotals = useMemo(() => {
    const isFiltered = filteredMonthly.length !== socialData.monthly.length;
    if (!isFiltered) {
      return socialData.totals;
    }

    const fb = filteredMonthly.reduce((s, m) => s + m.facebook, 0);
    const ig = filteredMonthly.reduce((s, m) => s + m.instagram, 0);
    const x = filteredMonthly.reduce((s, m) => s + m.x, 0);
    const tiktok = filteredMonthly.reduce((s, m) => s + m.tiktok, 0);
    const threads = filteredMonthly.reduce((s, m) => s + m.threads, 0);
    const email = filteredMonthly.reduce((s, m) => s + m.email, 0);
    const youtube = filteredMonthly.reduce((s, m) => s + m.youtube, 0);
    const wa = filteredMonthly.reduce((s, m) => s + m.whatsapp, 0);
    const jumlah = fb + ig + x + tiktok + threads + email + youtube + wa;

    const vikaStatus = filteredMonthly.reduce((s, m) => s + m.vikaStatusKepesertaan, 0);
    const vikaTagihan = filteredMonthly.reduce((s, m) => s + m.vikaTagihanIuran, 0);
    const vikaTotal = vikaStatus + vikaTagihan;

    const totalSeconds = filteredMonthly.reduce((s, m) => s + m.responTimeSeconds, 0);
    const avgSec = filteredMonthly.length > 0 ? Math.round(totalSeconds / filteredMonthly.length) : 0;
    const mins = Math.floor(avgSec / 60);
    const secs = avgSec % 60;
    const avgResponTime = `0:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    return {
      facebook: fb,
      instagram: ig,
      x,
      tiktok,
      threads,
      email,
      youtube,
      whatsapp: wa,
      jumlah,
      avgResponTime,
      avgResponTimeSeconds: avgSec,
      vikaStatusKepesertaan: vikaStatus,
      vikaTagihanIuran: vikaTagihan,
      vikaTotal,
      grandTotalDigital: jumlah + vikaTotal
    };
  }, [filteredMonthly, socialData]);

  // Format response time string like "0:06:35" to human-readable "6m 35s"
  const formatResponTimeHuman = (rtStr: string) => {
    if (!rtStr) return '0s';
    const parts = rtStr.split(':');
    if (parts.length === 3) {
      const h = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10);
      const s = parseInt(parts[2], 10);
      if (h > 0) return `${h}j ${m}m ${s}s`;
      return `${m}m ${s}s`;
    }
    return rtStr;
  };

  const handleCopyTable = () => {
    const headers = [
      'No', 'Bulan', 'Facebook', 'Instagram', 'X (Twitter)', 'TikTok', 'Threads', 'Email', 
      'YouTube', 'WhatsApp', 'Jumlah Medsos', 'Respon Time'
    ];
    const rows = filteredMonthly.map((m, idx) => [
      idx + 1, m.bulan, m.facebook, m.instagram, m.x, m.tiktok, m.threads, m.email,
      m.youtube, m.whatsapp, m.jumlah, m.responTime
    ].join('\t'));
    const tsv = [headers.join('\t'), ...rows].join('\n');
    navigator.clipboard.writeText(tsv);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Pie chart data for social channels
  const pieData = useMemo(() => {
    return socialData.channelSummary.map(ch => ({
      name: ch.name,
      value: ch.count,
      pct: ch.pct,
      color: ch.color
    }));
  }, [socialData.channelSummary]);

  // VIKA Pie data
  const vikaPieData = useMemo(() => {
    return [
      { name: 'Status Kepesertaan', value: filteredTotals.vikaStatusKepesertaan, color: '#2563eb', pct: socialData.percentages.vikaStatusKepesertaan },
      { name: 'Tagihan Iuran', value: filteredTotals.vikaTagihanIuran, color: '#10b981', pct: socialData.percentages.vikaTagihanIuran },
    ];
  }, [filteredTotals, socialData.percentages]);

  // Dynamic Summary metrics for Media Sosial & VIKA
  const summaryMetrics = useMemo(() => {
    const activeMonths = filteredMonthly.filter((m) => m.jumlah > 0 || m.vikaTotal > 0);
    const months = activeMonths.length > 0 ? activeMonths : filteredMonthly;
    const monthCount = months.length || 1;

    const firstBulan = months[0]?.bulan?.trim() || 'Januari 2026';
    const lastBulan = months[months.length - 1]?.bulan?.trim() || firstBulan;
    const shortMap: Record<string, string> = {
      januari: 'Jan', februari: 'Feb', maret: 'Mar', april: 'Apr',
      mei: 'Mei', juni: 'Jun', juli: 'Jul', agustus: 'Agu',
      september: 'Sep', oktober: 'Okt', november: 'Nov', desember: 'Des'
    };
    const firstParts = firstBulan.split(/\s+/);
    const lastParts = lastBulan.split(/\s+/);
    const firstMonth = firstParts[0] || firstBulan;
    const lastMonth = lastParts[0] || lastBulan;
    const year = lastParts[1] || firstParts[1] || '2026';
    const firstShort = shortMap[firstMonth.toLowerCase()] || firstMonth.slice(0, 3);
    const lastShort = shortMap[lastMonth.toLowerCase()] || lastMonth.slice(0, 3);
    const periodShort = firstBulan === lastBulan ? firstBulan : `${firstShort} - ${lastShort} ${year}`;
    const periodFull = firstBulan === lastBulan ? firstBulan : `${firstMonth} – ${lastMonth} ${year}`;
    const periodSd = firstBulan === lastBulan ? firstBulan : `${firstMonth} s.d. ${lastMonth} ${year}`;

    const medsosMonths = months.filter((m) => m.jumlah > 0);
    const peakMedsosMonth = (medsosMonths.length > 0 ? medsosMonths : months).reduce((prev, curr) =>
      curr.jumlah > prev.jumlah ? curr : prev
    , (medsosMonths[0] || months[0]));
    const lowestMedsosMonth = (medsosMonths.length > 0 ? medsosMonths : months).reduce((prev, curr) =>
      curr.jumlah < prev.jumlah ? curr : prev
    , (medsosMonths[0] || months[0]));

    const vikaMonths = months.filter((m) => m.vikaTotal > 0);
    const peakVikaMonth = (vikaMonths.length > 0 ? vikaMonths : months).reduce((prev, curr) =>
      curr.vikaTotal > prev.vikaTotal ? curr : prev
    , (vikaMonths[0] || months[0]));

    const responMonths = months.filter((m) => m.responTimeSeconds > 0);
    const fastestResponMonth = (responMonths.length > 0 ? responMonths : months).reduce((prev, curr) =>
      curr.responTimeSeconds < prev.responTimeSeconds ? curr : prev
    , (responMonths[0] || months[0]));

    const sortedChannels = [...socialData.channelSummary].sort((a, b) => b.count - a.count);
    const topChannel = sortedChannels[0];
    const secondChannel = sortedChannels[1];
    const thirdChannel = sortedChannels[2];
    const top3PctVal = (topChannel?.pctVal || 0) + (secondChannel?.pctVal || 0) + (thirdChannel?.pctVal || 0);

    const grandTotal = filteredTotals.grandTotalDigital || (filteredTotals.jumlah + filteredTotals.vikaTotal);
    const medsosSharePct = grandTotal > 0
      ? ((filteredTotals.jumlah / grandTotal) * 100).toFixed(2).replace('.', ',') + '%'
      : '0,00%';
    const vikaSharePct = grandTotal > 0
      ? ((filteredTotals.vikaTotal / grandTotal) * 100).toFixed(2).replace('.', ',') + '%'
      : '0,00%';

    const formatPctComma = (pct: string) => pct.replace('.', ',');

    return {
      monthCount,
      periodShort,
      periodFull,
      periodSd,
      avgMonthlyDigital: Math.round(grandTotal / monthCount),
      avgMonthlyMedsos: Math.round(filteredTotals.jumlah / monthCount),
      avgMonthlyVika: Math.round(filteredTotals.vikaTotal / monthCount),
      peakMedsosMonth,
      lowestMedsosMonth,
      peakVikaMonth,
      fastestResponMonth,
      topChannel,
      secondChannel,
      thirdChannel,
      top3Pct: top3PctVal.toFixed(2).replace('.', ',') + '%',
      medsosSharePct,
      vikaSharePct,
      vikaStatusPct: formatPctComma(socialData.percentages.vikaStatusKepesertaan || '0%'),
      vikaTagihanPct: formatPctComma(socialData.percentages.vikaTagihanIuran || '0%'),
      formatPctComma
    };
  }, [filteredMonthly, filteredTotals, socialData.channelSummary, socialData.percentages]);

  return (
    <div className="space-y-6">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total interaksi Media Sosial */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between hover:border-blue-300 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                Total interaksi Media Sosial
              </span>
              <p className="text-3xl font-bold mt-1 text-slate-800">
                {new Intl.NumberFormat('id-ID').format(filteredTotals.jumlah)}
              </p>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Share2 size={22} />
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
            <span className="text-slate-500">Kanal Media Sosial Paling Diminati:</span>
            <span className="font-bold text-pink-600 shrink-0">
              {summaryMetrics.topChannel?.name || 'Instagram'} ({summaryMetrics.formatPctComma(summaryMetrics.topChannel?.pct || '0%')})
            </span>
          </div>
        </div>

        {/* Rata-Rata Respon Time */}
        <div className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-blue-700 p-5 rounded-2xl shadow-lg text-white flex flex-col justify-between overflow-hidden relative">
          <div className="relative z-10">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-100">
              Rata-Rata Respon Time
            </span>
            <p className="text-3xl font-bold mt-1">
              {formatResponTimeHuman(filteredTotals.avgResponTime)}
            </p>
          </div>
          <div className="relative z-10 mt-3 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-indigo-100">
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              Waktu Respon Rata-rata
            </span>
            <span className="font-bold bg-white/20 px-2 py-0.5 rounded text-[11px]">
              {filteredTotals.avgResponTime}
            </span>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10 scale-125 transform rotate-12 pointer-events-none">
            <Clock size={110} />
          </div>
        </div>

        {/* Total VIKA (Voice Interaktif JKN) */}
        <div className="bg-gradient-to-br from-emerald-700 via-teal-700 to-emerald-600 p-5 rounded-2xl shadow-lg text-white flex flex-col justify-between overflow-hidden relative">
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-100">
                Total VIKA (Voice Interaktif JKN)
              </span>
              <p className="text-3xl font-bold mt-1">
                {new Intl.NumberFormat('id-ID').format(filteredTotals.vikaTotal)}
              </p>
            </div>
            <div className="p-1.5 rounded-xl bg-white/15 backdrop-blur-xs border border-white/25 shadow-sm shrink-0">
              <VikaLogo className="w-8 h-8" />
            </div>
          </div>
          <div className="relative z-10 mt-3 pt-3 border-t border-white/15 flex flex-col gap-1 text-[11px] text-emerald-100">
            <div className="flex items-center justify-between gap-2">
              <span>Informasi Status Kepesertaan:</span>
              <span className="font-bold text-white shrink-0">
                {new Intl.NumberFormat('id-ID').format(filteredTotals.vikaStatusKepesertaan)} ({summaryMetrics.vikaStatusPct})
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Informasi Tagihan Iuran:</span>
              <span className="font-bold text-white shrink-0">
                {new Intl.NumberFormat('id-ID').format(filteredTotals.vikaTagihanIuran)} ({summaryMetrics.vikaTagihanPct})
              </span>
            </div>
          </div>
          <div className="absolute -right-3 -bottom-3 opacity-15 transform rotate-6 pointer-events-none">
            <VikaWatermark className="w-28 h-28" />
          </div>
        </div>

        {/* Grand Total Layanan Digital */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between hover:border-emerald-300 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                Grand Total Layanan Digital
              </span>
              <p className="text-3xl font-bold mt-1 text-emerald-600">
                {new Intl.NumberFormat('id-ID').format(filteredTotals.grandTotalDigital)}
              </p>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Activity size={22} />
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
            <span>Media Sosial dan VIKA (Voice Interaktif JKN)</span>
            <span className="font-bold text-slate-700 shrink-0">Periode {summaryMetrics.monthCount} Bulan</span>
          </div>
        </div>
      </div>

      {/* View Filter Toggles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
          <button
            onClick={() => setViewMode('all')}
            className={cn(
              "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer",
              viewMode === 'all'
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            Semua Layanan (Medsos &amp; VIKA)
          </button>
          <button
            onClick={() => setViewMode('social')}
            className={cn(
              "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer",
              viewMode === 'social'
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            Media Sosial (8 Kanal)
          </button>
          <button
            onClick={() => setViewMode('vika')}
            className={cn(
              "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer",
              viewMode === 'vika'
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <VikaLogo className="w-4 h-4 shrink-0" />
            <span>VIKA (Voice Interaktif JKN)</span>
          </button>
          <a
            href="https://bpjskscc.jasnita.co.id/wallboard-sosmed"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer text-slate-700 hover:text-red-600 hover:bg-white hover:shadow-xs border border-transparent hover:border-slate-200 group"
            title="Buka Wallboard Live Report Media Sosial CC 165"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <Activity size={14} className="text-red-500" />
            <span className="capitalize">live report</span>
            <ExternalLink size={12} className="text-slate-400 group-hover:text-red-500 transition-colors" />
          </a>
        </div>

        {searchTerm && (
          <div className="text-xs text-slate-500 px-2 flex items-center gap-1.5">
            <span>Filter bulan aktif:</span>
            <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              "{searchTerm}"
            </span>
          </div>
        )}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Main Chart: Tren Interaksi Bulanan */}
        <div className="lg:col-span-8 bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm sm:text-base">
                {viewMode === 'all' ? (
                  <BarChart3 size={18} className="text-blue-600" />
                ) : (
                  <TrendingUp size={18} className={viewMode === 'social' ? "text-blue-600" : "text-emerald-600"} />
                )}
                {viewMode === 'all' 
                  ? 'Tren Interaksi Media Sosial & VIKA' 
                  : viewMode === 'social' 
                    ? 'Tren Interaksi Media Sosial (8 Kanal) per Bulan' 
                    : 'Tren Interaksi VIKA (Voice Interaktif JKN) per Bulan'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Data resmi Care Center 165 ({summaryMetrics.periodSd})
              </p>
            </div>
          </div>

          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              {viewMode === 'all' ? (
                <BarChart data={filteredMonthly} margin={{ top: 10, right: 15, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="bulan" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fill: '#64748b' }} 
                    dy={8}
                    tickFormatter={(v) => v.replace(' 2026', '')}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    tickFormatter={(val) => new Intl.NumberFormat('id-ID').format(val)}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number, name: string) => [
                      new Intl.NumberFormat('id-ID').format(value),
                      name
                    ]}
                  />
                  <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '11px' }} />
                  <Bar dataKey="jumlah" name="Total Medsos" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="vikaTotal" name="Total VIKA" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : viewMode === 'social' ? (
                <LineChart data={filteredMonthly} margin={{ top: 10, right: 15, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="bulan" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fill: '#64748b' }} 
                    dy={8}
                    tickFormatter={(v) => v.replace(' 2026', '')}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    tickFormatter={(val) => new Intl.NumberFormat('id-ID').format(val)}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number, name: string) => [
                      new Intl.NumberFormat('id-ID').format(value),
                      name
                    ]}
                  />
                  <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '11px' }} />
                  <Line type="monotone" dataKey="instagram" name="Instagram" stroke="#e1306c" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  <Line type="monotone" dataKey="facebook" name="Facebook" stroke="#1877f2" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  <Line type="monotone" dataKey="whatsapp" name="WhatsApp" stroke="#25d366" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  <Line type="monotone" dataKey="x" name="X (Twitter)" stroke="#0f172a" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  <Line type="monotone" dataKey="tiktok" name="TikTok" stroke="#0891b2" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  <Line type="monotone" dataKey="threads" name="Threads" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  <Line type="monotone" dataKey="email" name="Email" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  <Line type="monotone" dataKey="youtube" name="YouTube" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                </LineChart>
              ) : (
                <LineChart data={filteredMonthly} margin={{ top: 10, right: 15, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="bulan" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fill: '#64748b' }} 
                    dy={8}
                    tickFormatter={(v) => v.replace(' 2026', '')}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    tickFormatter={(val) => new Intl.NumberFormat('id-ID').format(val)}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number, name: string) => [
                      new Intl.NumberFormat('id-ID').format(value),
                      name
                    ]}
                  />
                  <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '11px' }} />
                  <Line type="monotone" dataKey="vikaStatusKepesertaan" name="Status Kepesertaan" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="vikaTagihanIuran" name="Tagihan Iuran" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="vikaTotal" name="Total VIKA" stroke="#0d9488" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3 }} activeDot={{ r: 5 }} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Share Kanal Media Sosial (Proporsi 8 Kanal) */}
        <div className="lg:col-span-4 bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm sm:text-base">
                <Share2 size={18} className="text-pink-600" /> Share Kanal Medsos
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-pink-50 text-pink-700 border border-pink-200">
                8 Kanal
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Proporsi interaksi per kanal dari total {new Intl.NumberFormat('id-ID').format(filteredTotals.jumlah)} interaksi
            </p>

            <div className="space-y-2.5">
              {socialData.channelSummary.map((ch, idx) => {
                const meta = SOCIAL_ACCOUNTS[ch.key];
                const LogoComponent = meta?.Logo;

                return (
                  <div 
                    key={idx} 
                    className="p-2 rounded-xl bg-slate-50/70 border border-slate-100 hover:border-slate-200 hover:bg-slate-50/90 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {LogoComponent && (
                          <div className="shrink-0 w-6 h-6 rounded-md overflow-hidden shadow-xs flex items-center justify-center">
                            <LogoComponent className="w-6 h-6" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-bold text-slate-800 leading-tight">
                              {ch.name}
                            </span>
                            {meta && (
                              <span className="text-[10px] font-mono text-slate-600 bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-2xs shrink-0">
                                {meta.account}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="font-bold text-slate-900 text-xs">
                          {ch.pct}
                        </span>
                        <div className="text-[10px] text-slate-400 font-mono">
                          {new Intl.NumberFormat('id-ID').format(ch.count)}
                        </div>
                      </div>
                    </div>

                    <div className="w-full h-1.5 bg-slate-200/60 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-500" 
                        style={{ width: ch.pct, backgroundColor: ch.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between gap-2">
            <span>Kanal Media Sosial Paling Diminati:</span>
            <span className="font-bold text-pink-600 shrink-0">
              {summaryMetrics.topChannel?.name || 'Instagram'} ({new Intl.NumberFormat('id-ID').format(summaryMetrics.topChannel?.count || 0)} / {summaryMetrics.formatPctComma(summaryMetrics.topChannel?.pct || '0%')})
            </span>
          </div>
        </div>

      </div>

      {/* Second Row: Kecepatan Respon Time & VIKA Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Grafik Respon Time Bulanan */}
        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm sm:text-base">
                <Clock size={18} className="text-indigo-600" /> Tren Kecepatan Respon Time (Medsos)
              </h3>
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full">
                Rata-rata: {filteredTotals.avgResponTime}
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Waktu rata-rata penanganan tiket per bulan ({summaryMetrics.periodSd})
            </p>

            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={filteredMonthly} margin={{ top: 10, right: 15, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="bulan" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fill: '#64748b' }} 
                    dy={8}
                    tickFormatter={(v) => v.replace(' 2026', '')}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    tickFormatter={(s) => `${Math.floor(s / 60)}m`}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(_val: any, _name: string, props: any) => [
                      props.payload.responTime,
                      'Respon Time'
                    ]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="responTimeSeconds" 
                    name="Respon Time" 
                    stroke="#6366f1" 
                    strokeWidth={3}
                    dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                    activeDot={{ r: 6, fill: '#6366f1' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Respon Tercepat:</span>
            <span className="font-bold text-emerald-600">
              {summaryMetrics.fastestResponMonth?.bulan} ({formatResponTimeHuman(summaryMetrics.fastestResponMonth?.responTime || '0:00:00')})
            </span>
          </div>
        </div>

        {/* VIKA Breakdown: Status Kepesertaan vs Tagihan Iuran */}
        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-bold text-slate-800 flex items-center gap-2.5 text-sm sm:text-base">
                <span className="inline-flex items-center justify-center rounded-lg shadow-xs shrink-0">
                  <VikaLogo className="w-7 h-7" />
                </span>
                <span>VIKA (Voice Interaktif JKN)</span>
              </h3>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                Total: {new Intl.NumberFormat('id-ID').format(filteredTotals.vikaTotal)}
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Layanan interaktif otomasi suara untuk pengecekan status dan informasi tagihan iuran
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              {/* Status Kepesertaan */}
              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200/80">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-blue-700 uppercase">
                    Informasi Status Kepesertaan
                  </span>
                  <span className="font-bold bg-blue-200/70 px-2 py-0.5 rounded text-blue-900 text-xs">
                    {summaryMetrics.vikaStatusPct}
                  </span>
                </div>
                <p className="text-2xl font-bold text-blue-900 mt-2">
                  {new Intl.NumberFormat('id-ID').format(filteredTotals.vikaStatusKepesertaan)}
                </p>
              </div>

              {/* Tagihan Iuran */}
              <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-emerald-700 uppercase">
                    Informasi Tagihan Iuran
                  </span>
                  <span className="font-bold bg-emerald-200/70 px-2 py-0.5 rounded text-emerald-900 text-xs">
                    {summaryMetrics.vikaTagihanPct}
                  </span>
                </div>
                <p className="text-2xl font-bold text-emerald-900 mt-2">
                  {new Intl.NumberFormat('id-ID').format(filteredTotals.vikaTagihanIuran)}
                </p>
              </div>
            </div>

            {/* Proportion Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-600 font-semibold">
                <span>Distribusi Layanan VIKA:</span>
                <span>{summaryMetrics.vikaStatusPct} vs {summaryMetrics.vikaTagihanPct}</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden flex">
                <div 
                  className="bg-blue-600 h-full" 
                  style={{ width: socialData.percentages.vikaStatusKepesertaan }} 
                  title={`Informasi Status Kepesertaan: ${summaryMetrics.vikaStatusPct}`} 
                />
                <div 
                  className="bg-emerald-500 h-full" 
                  style={{ width: socialData.percentages.vikaTagihanIuran }} 
                  title={`Informasi Tagihan Iuran: ${summaryMetrics.vikaTagihanPct}`} 
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  Informasi Status Kepesertaan ({new Intl.NumberFormat('id-ID').format(filteredTotals.vikaStatusKepesertaan)})
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Informasi Tagihan Iuran ({new Intl.NumberFormat('id-ID').format(filteredTotals.vikaTagihanIuran)})
                </span>
              </div>
            </div>

          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Bulan Tertinggi VIKA:</span>
            <span className="font-bold text-emerald-600">
              {summaryMetrics.peakVikaMonth?.bulan} ({new Intl.NumberFormat('id-ID').format(summaryMetrics.peakVikaMonth?.vikaTotal || 0)} interaksi)
            </span>
          </div>
        </div>

      </div>

      {/* Top 5 Topik Layanan Media Sosial */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 border border-amber-500/20">
                <Sparkles size={18} />
              </div>
              <h3 className="font-bold text-slate-800 text-sm sm:text-base">
                Top 5 Topik Layanan Media Sosial
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                Data Resmi Medsos
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Daftar topik paling sering diajukan peserta melalui kanal media sosial untuk kategori Permintaan Informasi dan Pengaduan
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl self-start sm:self-auto shrink-0">
            <button
              onClick={() => setTopicCategory('all')}
              className={cn(
                "px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                topicCategory === 'all'
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              Semua (2 Kategori)
            </button>
            <button
              onClick={() => setTopicCategory('informasi')}
              className={cn(
                "px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                topicCategory === 'informasi'
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              Informasi (Top 5)
            </button>
            <button
              onClick={() => setTopicCategory('pengaduan')}
              className={cn(
                "px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                topicCategory === 'pengaduan'
                  ? "bg-rose-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              Pengaduan (Top 5)
            </button>
          </div>
        </div>

        {/* 2-column Grid for Top 5 Informasi & Top 5 Pengaduan */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Card 1: Top 5 Topik Informasi */}
          {(topicCategory === 'all' || topicCategory === 'informasi') && (
            <div className={cn(
              "bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between",
              topicCategory === 'informasi' && "lg:col-span-2"
            )}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                    <h4 className="font-bold text-slate-800 text-sm sm:text-base">
                      Top 5 Permintaan Informasi
                    </h4>
                  </div>
                  <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                    Kategori Informasi
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  Topik informasi dengan volume interaksi tertinggi dari peserta di seluruh kanal media sosial
                </p>

                <div className="space-y-3">
                  {topicsData.informasi.map((item) => (
                    <div 
                      key={item.rank}
                      className="p-3 rounded-xl bg-slate-50/70 border border-slate-100 hover:border-blue-200 hover:bg-blue-50/20 transition-all"
                    >
                      <div className="flex items-start justify-between gap-3 text-xs mb-2">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className={cn(
                            "shrink-0 w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shadow-2xs",
                            item.rank === 1 ? "bg-amber-400 text-amber-950 border border-amber-300" :
                            item.rank === 2 ? "bg-slate-200 text-slate-800 border border-slate-300" :
                            item.rank === 3 ? "bg-amber-100 text-amber-900 border border-amber-200" :
                            "bg-slate-100 text-slate-600 border border-slate-200"
                          )}>
                            {item.rank}
                          </span>
                          <span className="font-semibold text-slate-800 leading-snug">
                            {item.topik}
                          </span>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-bold text-blue-900 text-xs bg-blue-100/70 px-2 py-0.5 rounded-md border border-blue-200/80">
                            {item.persen}
                          </span>
                          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                            {item.formattedJumlah} interaksi
                          </div>
                        </div>
                      </div>

                      <div className="w-full h-1.5 bg-slate-200/70 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500" 
                          style={{ width: `${Math.min(100, (item.persenVal / maxInfoPct) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between gap-2">
                <span className="shrink-0">Topik Informasi Terbanyak:</span>
                {topInfo && (
                  <span className="font-bold text-blue-700 text-right">
                    {topInfo.topik} ({topInfo.formattedJumlah} / {topInfo.persen})
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Card 2: Top 5 Topik Pengaduan */}
          {(topicCategory === 'all' || topicCategory === 'pengaduan') && (
            <div className={cn(
              "bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between",
              topicCategory === 'pengaduan' && "lg:col-span-2"
            )}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <h4 className="font-bold text-slate-800 text-sm sm:text-base">
                      Top 5 Pengaduan Peserta
                    </h4>
                  </div>
                  <span className="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full">
                    Kategori Pengaduan
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  Keluhan dan kendala teknis yang paling banyak disampaikan peserta melalui media sosial
                </p>

                <div className="space-y-3">
                  {topicsData.pengaduan.map((item) => (
                    <div 
                      key={item.rank}
                      className="p-3 rounded-xl bg-slate-50/70 border border-slate-100 hover:border-rose-200 hover:bg-rose-50/20 transition-all"
                    >
                      <div className="flex items-start justify-between gap-3 text-xs mb-2">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className={cn(
                            "shrink-0 w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shadow-2xs",
                            item.rank === 1 ? "bg-rose-500 text-white border border-rose-600" :
                            item.rank === 2 ? "bg-slate-200 text-slate-800 border border-slate-300" :
                            item.rank === 3 ? "bg-amber-100 text-amber-900 border border-amber-200" :
                            "bg-slate-100 text-slate-600 border border-slate-200"
                          )}>
                            {item.rank}
                          </span>
                          <span className="font-semibold text-slate-800 leading-snug">
                            {item.topik}
                          </span>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-bold text-rose-900 text-xs bg-rose-100/70 px-2 py-0.5 rounded-md border border-rose-200/80">
                            {item.persen}
                          </span>
                          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                            {item.formattedJumlah} interaksi
                          </div>
                        </div>
                      </div>

                      <div className="w-full h-1.5 bg-slate-200/70 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-rose-500 to-red-600 transition-all duration-500" 
                          style={{ width: `${Math.min(100, (item.persenVal / maxPengaduanPct) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between gap-2">
                <span className="shrink-0">Keluhan Paling Dominan:</span>
                {topPengaduan && (
                  <span className="font-bold text-rose-700 text-right">
                    {topPengaduan.topik} ({topPengaduan.formattedJumlah} / {topPengaduan.persen})
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabel Rinci Pemanfaatan Media Sosial */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className={cn(
          "p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70",
          showDetailTable && "border-b border-slate-200"
        )}>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-800 text-sm sm:text-base">
                Tabel Rinci Pemanfaatan Media Sosial
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200">
                8 Kanal Medsos
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Rincian interaksi 8 kanal media sosial dan waktu respon per bulan ({summaryMetrics.periodSd})
            </p>
          </div>

          <div className="flex items-center gap-2">
            {showDetailTable && (
              <button
                type="button"
                onClick={handleCopyTable}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer shadow-2xs"
                title="Salin tabel ke clipboard (format TSV/Excel)"
              >
                {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                <span>{copied ? 'Tersalin!' : 'Salin Data'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowDetailTable(!showDetailTable)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer shadow-2xs"
              aria-expanded={showDetailTable}
              title={showDetailTable ? 'Sembunyikan Tabel Rinci Pemanfaatan Media Sosial' : 'Tampilkan Tabel Rinci Pemanfaatan Media Sosial'}
            >
              {showDetailTable ? <EyeOff size={14} className="text-slate-500" /> : <Eye size={14} className="text-blue-600" />}
              <span>{showDetailTable ? 'Sembunyikan' : 'Tampilkan'}</span>
            </button>
          </div>
        </div>

        {showDetailTable && (
          <>

        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-left text-xs border-collapse">
            <thead className="bg-slate-100 text-slate-700 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="w-[3.5%] py-2.5 px-1.5 text-center border-r border-slate-200">No</th>
                <th className="w-[11.5%] py-2.5 px-2 border-r border-slate-200">Bulan</th>
                <th className="w-[8.5%] py-2.5 px-1.5 text-right">Facebook</th>
                <th className="w-[10%] py-2.5 px-1.5 text-right font-bold text-pink-700 bg-pink-50/50">Instagram</th>
                <th className="w-[8.5%] py-2.5 px-1.5 text-right">X (Twitter)</th>
                <th className="w-[8%] py-2.5 px-1.5 text-right">TikTok</th>
                <th className="w-[7.5%] py-2.5 px-1.5 text-right">Threads</th>
                <th className="w-[7.5%] py-2.5 px-1.5 text-right">Email</th>
                <th className="w-[7.5%] py-2.5 px-1.5 text-right">YouTube</th>
                <th className="w-[8.5%] py-2.5 px-1.5 text-right font-semibold text-emerald-700">WhatsApp</th>
                <th className="w-[10.5%] py-2.5 px-2 text-right font-bold text-blue-900 bg-blue-50/60 border-l border-r border-slate-200">Jumlah</th>
                <th className="w-[9%] py-2.5 px-1.5 text-center">Respon Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[11px] sm:text-xs">
              {filteredMonthly.map((m, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-2.5 px-1.5 text-center text-slate-400 font-mono border-r border-slate-100">
                    {idx + 1}
                  </td>
                  <td className="py-2.5 px-2 font-semibold text-slate-800 border-r border-slate-100 truncate">
                    {m.bulan}
                  </td>
                  <td className="py-2.5 px-1.5 text-right font-mono text-slate-700">
                    {new Intl.NumberFormat('id-ID').format(m.facebook)}
                  </td>
                  <td className="py-2.5 px-1.5 text-right font-mono font-bold text-pink-700 bg-pink-50/20">
                    {new Intl.NumberFormat('id-ID').format(m.instagram)}
                  </td>
                  <td className="py-2.5 px-1.5 text-right font-mono text-slate-700">
                    {new Intl.NumberFormat('id-ID').format(m.x)}
                  </td>
                  <td className="py-2.5 px-1.5 text-right font-mono text-slate-700">
                    {new Intl.NumberFormat('id-ID').format(m.tiktok)}
                  </td>
                  <td className="py-2.5 px-1.5 text-right font-mono text-slate-700">
                    {m.threads > 0 ? new Intl.NumberFormat('id-ID').format(m.threads) : '-'}
                  </td>
                  <td className="py-2.5 px-1.5 text-right font-mono text-slate-700">
                    {new Intl.NumberFormat('id-ID').format(m.email)}
                  </td>
                  <td className="py-2.5 px-1.5 text-right font-mono text-slate-700">
                    {new Intl.NumberFormat('id-ID').format(m.youtube)}
                  </td>
                  <td className="py-2.5 px-1.5 text-right font-mono font-semibold text-emerald-700">
                    {new Intl.NumberFormat('id-ID').format(m.whatsapp)}
                  </td>
                  <td className="py-2.5 px-2 text-right font-mono font-bold text-blue-900 bg-blue-50/40 border-l border-r border-slate-100">
                    {new Intl.NumberFormat('id-ID').format(m.jumlah)}
                  </td>
                  <td className="py-2.5 px-1.5 text-center font-mono font-medium text-indigo-700">
                    {m.responTime}
                  </td>
                </tr>
              ))}

              {/* Total / Rata-Rata Row */}
              <tr className="bg-slate-900 text-white font-bold border-t-2 border-slate-700 text-[11px] sm:text-xs">
                <td className="py-3 px-1.5 text-center text-slate-400 font-mono border-r border-slate-800">
                  Σ
                </td>
                <td className="py-3 px-2 font-bold border-r border-slate-800 truncate">
                  Total / Rata-Rata
                </td>
                <td className="py-3 px-1.5 text-right font-mono">
                  {new Intl.NumberFormat('id-ID').format(filteredTotals.facebook)}
                </td>
                <td className="py-3 px-1.5 text-right font-mono text-pink-300">
                  {new Intl.NumberFormat('id-ID').format(filteredTotals.instagram)}
                </td>
                <td className="py-3 px-1.5 text-right font-mono">
                  {new Intl.NumberFormat('id-ID').format(filteredTotals.x)}
                </td>
                <td className="py-3 px-1.5 text-right font-mono">
                  {new Intl.NumberFormat('id-ID').format(filteredTotals.tiktok)}
                </td>
                <td className="py-3 px-1.5 text-right font-mono">
                  {new Intl.NumberFormat('id-ID').format(filteredTotals.threads)}
                </td>
                <td className="py-3 px-1.5 text-right font-mono">
                  {new Intl.NumberFormat('id-ID').format(filteredTotals.email)}
                </td>
                <td className="py-3 px-1.5 text-right font-mono">
                  {new Intl.NumberFormat('id-ID').format(filteredTotals.youtube)}
                </td>
                <td className="py-3 px-1.5 text-right font-mono text-emerald-300">
                  {new Intl.NumberFormat('id-ID').format(filteredTotals.whatsapp)}
                </td>
                <td className="py-3 px-2 text-right font-mono text-blue-300 bg-slate-800 border-l border-r border-slate-700">
                  {new Intl.NumberFormat('id-ID').format(filteredTotals.jumlah)}
                </td>
                <td className="py-3 px-1.5 text-center font-mono text-indigo-300">
                  {filteredTotals.avgResponTime}
                </td>
              </tr>

              {/* Persentase (%) Row */}
              <tr className="bg-slate-100/90 text-slate-700 font-semibold text-[10px] sm:text-[11px] border-b border-slate-200">
                <td className="py-2.5 px-1.5 text-center text-slate-400 font-mono border-r border-slate-200">
                  %
                </td>
                <td className="py-2.5 px-2 font-bold border-r border-slate-200 truncate">
                  Persentase
                </td>
                <td className="py-2.5 px-1.5 text-right font-mono">
                  {socialData.percentages.facebook}
                </td>
                <td className="py-2.5 px-1.5 text-right font-mono font-bold text-pink-700">
                  {socialData.percentages.instagram}
                </td>
                <td className="py-2.5 px-1.5 text-right font-mono">
                  {socialData.percentages.x}
                </td>
                <td className="py-2.5 px-1.5 text-right font-mono">
                  {socialData.percentages.tiktok}
                </td>
                <td className="py-2.5 px-1.5 text-right font-mono">
                  {socialData.percentages.threads}
                </td>
                <td className="py-2.5 px-1.5 text-right font-mono">
                  {socialData.percentages.email}
                </td>
                <td className="py-2.5 px-1.5 text-right font-mono">
                  {socialData.percentages.youtube}
                </td>
                <td className="py-2.5 px-1.5 text-right font-mono text-emerald-700 font-bold">
                  {socialData.percentages.whatsapp}
                </td>
                <td className="py-2.5 px-2 text-right font-mono font-bold text-blue-900 bg-blue-100/60 border-l border-r border-slate-200">
                  100%
                </td>
                <td className="py-2.5 px-1.5 text-center text-slate-400 font-mono">
                  -
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer info note */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Info size={14} className="text-blue-600 shrink-0" />
            <span>
              Menampilkan {filteredMonthly.length} bulan data pemanfaatan 8 kanal media sosial dan waktu respon.
            </span>
          </div>
          <span className="text-[11px] text-slate-400">
            Data Resmi Care Center 165
          </span>
        </div>
          </>
        )}
      </div>

      {/* Summary Section - Media Sosial & VIKA */}
      <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-4 sm:px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-600 text-white rounded-lg">
              <Sparkles size={15} />
            </div>
            <h3 className="font-bold text-slate-800 text-sm sm:text-base">
              Summary — Pemanfaatan Media Sosial &amp; Layanan Digital
            </h3>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">
            {summaryMetrics.periodSd} ({summaryMetrics.monthCount} Bulan)
          </span>
        </div>

        {/* Highlight Strip */}
        <div className="px-4 sm:px-5 pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Total Interaksi Digital
            </span>
            <p className="text-lg font-extrabold text-slate-900 mt-0.5">
              {new Intl.NumberFormat('id-ID').format(filteredTotals.grandTotalDigital)}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Rata-rata {new Intl.NumberFormat('id-ID').format(summaryMetrics.avgMonthlyDigital)} / bulan
            </p>
          </div>

          <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200/70">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
              Proporsi Media Sosial vs VIKA
            </span>
            <p className="text-lg font-extrabold text-blue-900 mt-0.5">
              {summaryMetrics.medsosSharePct} <span className="text-xs font-semibold text-slate-500">vs</span> {summaryMetrics.vikaSharePct}
            </p>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Media Sosial {new Intl.NumberFormat('id-ID').format(filteredTotals.jumlah)} • VIKA {new Intl.NumberFormat('id-ID').format(filteredTotals.vikaTotal)}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-pink-50/50 border border-pink-200/70">
            <span className="text-[10px] font-bold uppercase tracking-wider text-pink-700">
              Kanal Media Sosial Paling Diminati
            </span>
            <p className="text-lg font-extrabold text-pink-900 mt-0.5">
              {summaryMetrics.topChannel?.name || 'Instagram'} ({summaryMetrics.formatPctComma(summaryMetrics.topChannel?.pct || '0%')})
            </p>
            <p className="text-[11px] text-slate-600 mt-0.5">
              {new Intl.NumberFormat('id-ID').format(summaryMetrics.topChannel?.count || 0)} interaksi sepanjang {summaryMetrics.periodShort}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-200/70">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">
              Rata-Rata Respon Time
            </span>
            <p className="text-lg font-extrabold text-indigo-900 mt-0.5">
              {formatResponTimeHuman(filteredTotals.avgResponTime)}
            </p>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Tercepat: {summaryMetrics.fastestResponMonth?.bulan} ({formatResponTimeHuman(summaryMetrics.fastestResponMonth?.responTime || '0:00:00')})
            </p>
          </div>
        </div>

        {/* 2-Column Insights & Results */}
        <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-amber-50/40 border border-amber-200/70">
            <div className="flex items-center gap-2 mb-2.5 pb-2 border-b border-amber-200/60">
              <Lightbulb size={15} className="text-amber-600 shrink-0" />
              <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
                Key Insights
              </h4>
            </div>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                <span>
                  <strong>Trafik Media Sosial ({summaryMetrics.periodFull}):</strong> Total{' '}
                  <strong className="text-slate-900">{new Intl.NumberFormat('id-ID').format(filteredTotals.jumlah)}</strong> interaksi di 8 kanal (rata-rata{' '}
                  <strong>{new Intl.NumberFormat('id-ID').format(summaryMetrics.avgMonthlyMedsos)}/bln</strong>); puncak pada{' '}
                  <strong>{summaryMetrics.peakMedsosMonth?.bulan}</strong> ({new Intl.NumberFormat('id-ID').format(summaryMetrics.peakMedsosMonth?.jumlah || 0)}) dan terendah pada{' '}
                  <strong>{summaryMetrics.lowestMedsosMonth?.bulan}</strong> ({new Intl.NumberFormat('id-ID').format(summaryMetrics.lowestMedsosMonth?.jumlah || 0)}).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                <span>
                  <strong>Konsentrasi 3 Kanal Teratas ({summaryMetrics.top3Pct}):</strong>{' '}
                  <strong>{summaryMetrics.topChannel?.name}</strong> ({summaryMetrics.formatPctComma(summaryMetrics.topChannel?.pct || '0%')}),{' '}
                  <strong>{summaryMetrics.secondChannel?.name}</strong> ({summaryMetrics.formatPctComma(summaryMetrics.secondChannel?.pct || '0%')}), dan{' '}
                  <strong>{summaryMetrics.thirdChannel?.name}</strong> ({summaryMetrics.formatPctComma(summaryMetrics.thirdChannel?.pct || '0%')}) menjadi kontributor utama interaksi media sosial.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                <span>
                  <strong>Topik Informasi &amp; Pengaduan:</strong> Permintaan informasi tertinggi pada{' '}
                  <em>{topInfo?.topik}</em> (<strong>{topInfo?.formattedJumlah}</strong> / <strong>{topInfo?.persen}</strong>), sedangkan pengaduan paling dominan pada{' '}
                  <em>{topPengaduan?.topik}</em> (<strong>{topPengaduan?.formattedJumlah}</strong> / <strong>{topPengaduan?.persen}</strong>).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                <span>
                  <strong>Pemanfaatan VIKA:</strong> Sebanyak{' '}
                  <strong>{new Intl.NumberFormat('id-ID').format(filteredTotals.vikaTotal)}</strong> interaksi dilayani otomatis (puncak{' '}
                  <strong>{summaryMetrics.peakVikaMonth?.bulan}</strong> sebanyak{' '}
                  <strong>{new Intl.NumberFormat('id-ID').format(summaryMetrics.peakVikaMonth?.vikaTotal || 0)}</strong>), dengan dominasi pengecekan{' '}
                  <em>Status Kepesertaan</em> sebesar <strong>{summaryMetrics.vikaStatusPct}</strong>.
                </span>
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/40 border border-emerald-200/70">
            <div className="flex items-center gap-2 mb-2.5 pb-2 border-b border-emerald-200/60">
              <Target size={15} className="text-emerald-600 shrink-0" />
              <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
                Key Results
              </h4>
            </div>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Performa Waktu Respon:</strong> Rata-rata respon time penanganan media sosial terjaga di{' '}
                  <strong className="text-emerald-800">{formatResponTimeHuman(filteredTotals.avgResponTime)}</strong> ({filteredTotals.avgResponTime}), dengan capaian tercepat di{' '}
                  <strong>{summaryMetrics.fastestResponMonth?.bulan}</strong> ({formatResponTimeHuman(summaryMetrics.fastestResponMonth?.responTime || '0:00:00')}).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Efektivitas Layanan Mandiri (VIKA):</strong> Kanal otomatis VIKA menampung{' '}
                  <strong className="text-emerald-800">{summaryMetrics.vikaSharePct}</strong> total layanan digital ({new Intl.NumberFormat('id-ID').format(filteredTotals.vikaStatusKepesertaan)} status kepesertaan &amp;{' '}
                  {new Intl.NumberFormat('id-ID').format(filteredTotals.vikaTagihanIuran)} informasi tagihan iuran).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Jangkauan Multi-Kanal:</strong> Seluruh 8 kanal media sosial aktif melayani{' '}
                  <strong>{new Intl.NumberFormat('id-ID').format(filteredTotals.jumlah)}</strong> interaksi peserta sepanjang periode {summaryMetrics.periodShort}.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Rekomendasi Tindak Lanjut:</strong> Perbaikan stabilitas registrasi &amp; antrean Mobile JKN untuk menekan keluhan utama (<strong>{topPengaduan?.persen}</strong>) serta edukasi informasi kanal layanan secara proaktif.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
