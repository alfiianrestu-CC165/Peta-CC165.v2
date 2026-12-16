import React, { useState, useMemo } from 'react';
import { 
  DataRow, 
  CategoryBreakdownData, 
  RegionalData, 
  ParticipantSegmentData,
  SatisfactionSurveyData
} from '../types';
import { 
  Database, 
  PhoneCall, 
  PhoneIncoming, 
  Activity, 
  CheckCircle2, 
  ShieldCheck, 
  Clock,
  FileSpreadsheet,
  Globe2,
  BarChart3,
  Layers,
  Users,
  Lightbulb,
  Target,
  Sparkles,
  TrendingUp,
  Award,
  ExternalLink,
  Eye,
  EyeOff
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart,
  Line,
  CartesianGrid, 
  Cell 
} from 'recharts';
import { cn } from '../lib/utils';
import { CategoryBreakdown } from './CategoryBreakdown';
import { RegionalBreakdown } from './RegionalBreakdown';
import { ParticipantSegmentBreakdown } from './ParticipantSegmentBreakdown';
import { SatisfactionSurveySection } from './SatisfactionSurveySection';

export interface LogItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  time: Date;
}

export interface VoiceDashboardProps {
  data: DataRow[];
  loading: boolean;
  filteredData: DataRow[];
  chartData: (DataRow & { persenDijawabVal: number; persenTuntasVal: number })[];
  categoryStackedData: {
    chartData: any[];
    info: number;
    req: number;
    comp: number;
    other?: number;
    mainTotal?: number;
    total: number;
    infoPct: number;
    reqPct: number;
    compPct: number;
    otherPct?: number;
  };
  categoryData: CategoryBreakdownData;
  totalMasuk: number;
  persenDijawab: string;
  rataTuntas: string;
  logs: LogItem[];
  setLogs: React.Dispatch<React.SetStateAction<LogItem[]>>;
  regionalData: RegionalData;
  segmentData: ParticipantSegmentData;
  surveyData: SatisfactionSurveyData;
}

export function VoiceDashboard({
  data,
  loading,
  filteredData,
  chartData,
  categoryStackedData,
  categoryData,
  totalMasuk,
  persenDijawab,
  rataTuntas,
  logs,
  setLogs,
  regionalData,
  segmentData,
  surveyData,
}: VoiceDashboardProps) {
  const [showFullTable, setShowFullTable] = useState(true);
  const [voiceSubTab, setVoiceSubTab] = useState<'ringkasan' | 'segmen' | 'kedeputian'>('ringkasan');

  // Dapatkan data Rata-rata Waktu Layanan dari baris Total/Rata-Rata (Cell E9 Google Sheets)
  const summaryRow = useMemo(() => {
    return data.find(item => item.bulan.toLowerCase().includes('total') || item.bulan.toLowerCase().includes('rata-rata'));
  }, [data]);

  const isFiltered = filteredData.length !== data.length;

  const avgHandleTime = useMemo(() => {
    if (!isFiltered && summaryRow?.rataWaktu) {
      const raw = summaryRow.rataWaktu.trim();
      const parts = raw.split(':');
      if (parts.length === 3) {
        return parts.map(p => p.padStart(2, '0')).join(':');
      }
      return raw;
    }
    if (chartData.length > 0 && chartData[0]?.rataWaktu) {
      const raw = chartData[0].rataWaktu.trim();
      const parts = raw.split(':');
      if (parts.length === 3) {
        return parts.map(p => p.padStart(2, '0')).join(':');
      }
      return raw;
    }
    return '00:04:02';
  }, [summaryRow, isFiltered, chartData]);

  const totalDijawab = useMemo(() => {
    if (!isFiltered && summaryRow && summaryRow.panggilanDijawab) return summaryRow.panggilanDijawab;
    return chartData.reduce((acc, curr) => acc + (curr.panggilanDijawab || 0), 0);
  }, [summaryRow, isFiltered, chartData]);

  const totalTuntas = useMemo(() => {
    if (!isFiltered && summaryRow && summaryRow.tuntas) return summaryRow.tuntas;
    return chartData.reduce((acc, curr) => acc + (curr.tuntas || 0), 0);
  }, [summaryRow, isFiltered, chartData]);

  const totalTidakTerjawab = useMemo(() => {
    if (!isFiltered && summaryRow && typeof summaryRow.panggilanTidakTerjawab === 'number') {
      return summaryRow.panggilanTidakTerjawab;
    }
    return chartData.reduce((acc, curr) => acc + (curr.panggilanTidakTerjawab || 0), 0);
  }, [summaryRow, isFiltered, chartData]);

  // Data Tidak Terselesaikan pada Layanan CC 165
  const disposisiInfo = useMemo(() => {
    if (!isFiltered && summaryRow) {
      const persen = summaryRow.persenDisposisi ? summaryRow.persenDisposisi.trim() : '0,38%';
      const count = typeof summaryRow.disposisi === 'number' && !isNaN(summaryRow.disposisi)
        ? new Intl.NumberFormat('id-ID').format(summaryRow.disposisi)
        : '5.114';
      return `${persen} (${count} Tiket)`;
    }
    if (chartData.length > 0) {
      const totalDisposisi = chartData.reduce((acc, curr) => acc + (curr.disposisi || 0), 0);
      const totalLayanan = chartData.reduce((acc, curr) => acc + (curr.total || 0), 0);
      const pct = totalLayanan > 0 ? ((totalDisposisi / totalLayanan) * 100).toFixed(2).replace('.', ',') + '%' : '0,38%';
      return `${pct} (${new Intl.NumberFormat('id-ID').format(totalDisposisi)} Tiket)`;
    }
    return '0,38% (5.114 Tiket)';
  }, [summaryRow, isFiltered, chartData]);

  // Dynamic period label from traffic call monthly rows
  const periodInfo = useMemo(() => {
    const monthlyRows = chartData.filter(
      (item) => !(item.bulan.toLowerCase().includes('total') || item.bulan.toLowerCase().includes('rata-rata'))
    );
    if (monthlyRows.length === 0) {
      return {
        full: 'Januari - November 2026',
        short: 'Jan - Nov 2026',
        sd: 'Januari sd November 2026'
      };
    }
    const first = monthlyRows[0].bulan.trim();
    const last = monthlyRows[monthlyRows.length - 1].bulan.trim();
    if (first === last) {
      return { full: first, short: first, sd: first };
    }
    const firstParts = first.split(/\s+/);
    const lastParts = last.split(/\s+/);
    const firstMonth = firstParts[0] || first;
    const lastMonth = lastParts[0] || last;
    const year = lastParts[1] || firstParts[1] || '2026';
    const shortMap: Record<string, string> = {
      januari: 'Jan', februari: 'Feb', maret: 'Mar', april: 'Apr',
      mei: 'Mei', juni: 'Jun', juli: 'Jul', agustus: 'Agu',
      september: 'Sep', oktober: 'Okt', november: 'Nov', desember: 'Des'
    };
    const firstShort = shortMap[firstMonth.toLowerCase()] || firstMonth.slice(0, 3);
    const lastShort = shortMap[lastMonth.toLowerCase()] || lastMonth.slice(0, 3);
    return {
      full: `${firstMonth} - ${lastMonth} ${year}`,
      short: `${firstShort} - ${lastShort} ${year}`,
      sd: `${firstMonth} sd ${lastMonth} ${year}`
    };
  }, [chartData]);

  // Format persentase 2 digit desimal (koma)
  const formatPct = (val: number) => {
    return (Number(val) || 0).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const infoPctFormatted = formatPct(categoryStackedData.infoPct);
  const reqPctFormatted = formatPct(categoryStackedData.reqPct);
  const compPctFormatted = formatPct(categoryStackedData.compPct);
  const otherPctFormatted = formatPct(categoryStackedData.otherPct ?? 0);
  const compositionTotal =
    (categoryStackedData.info || 0) +
    (categoryStackedData.req || 0) +
    (categoryStackedData.comp || 0) +
    (categoryStackedData.other || 0);

  // Dynamic Insight & Result Metrics for Ringkasan & Kategori
  const insightMetrics = useMemo(() => {
    const monthlyRows = chartData.filter(
      (item) => !(item.bulan.toLowerCase().includes('total') || item.bulan.toLowerCase().includes('rata-rata'))
    );
    const monthCount = monthlyRows.length || 10;
    const avgMonthlyCalls = totalMasuk > 0 ? Math.round(totalMasuk / monthCount) : 153375;

    let peakMonth = { bulan: 'Februari 2026', panggilanMasuk: 220195 };
    let lowestMonth = { bulan: 'Agustus 2026', panggilanMasuk: 123202 };

    if (monthlyRows.length > 0) {
      peakMonth = monthlyRows.reduce((prev, curr) =>
        (curr.panggilanMasuk || 0) > (prev.panggilanMasuk || 0) ? curr : prev
      , monthlyRows[0]);
      lowestMonth = monthlyRows.reduce((prev, curr) =>
        (curr.panggilanMasuk || 0) < (prev.panggilanMasuk || 0) ? curr : prev
      , monthlyRows[0]);
    }

    const slaKurang20 = summaryRow?.dijawabKurang20 || '89,44%';
    const topInfo = categoryData.informasi?.[0] || {
      topik: 'Perbaikan data identitas peserta (NIK, nama, tanggal lahir, jenis kelamin dan alamat)',
      jumlah: 218266,
      persen: '18,61%',
    };
    const secondInfo = categoryData.informasi?.[1] || {
      topik: 'Prosedur Perubahan Segmen Kepesertaan',
      jumlah: 167878,
      persen: '14,32%',
    };
    const topReq = categoryData.permintaan?.[0] || {
      topik: 'Perubahan Identitas (No Hp)',
      jumlah: 44599,
      persen: '28,17%',
    };
    const secondReq = categoryData.permintaan?.[1] || {
      topik: 'Perubahan Segmen',
      jumlah: 30388,
      persen: '19,20%',
    };
    const topComp = categoryData.pengaduan?.[0] || {
      topik: 'Aplikasi Mobile JKN sulit diakses (registrasi)',
      jumlah: 4003,
      persen: '31,04%',
    };
    const secondComp = categoryData.pengaduan?.[1] || {
      topik: 'Gangguan antrean melalui aplikasi mobile JKN',
      jumlah: 1969,
      persen: '15,27%',
    };

    const mobileJknCompSum = (categoryData.pengaduan || [])
      .filter((item) => item.topik.toLowerCase().includes('mobile jkn'))
      .reduce((sum, item) => sum + (item.persenVal || 0), 0);
    const mobileJknCompPct =
      mobileJknCompSum > 0
        ? mobileJknCompSum.toLocaleString('id-ID', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) + '%'
        : '46,31%';

    const avgSurveyPct = surveyData?.summary
      ? ((surveyData.summary.persenKecepatanVal + surveyData.summary.persenKeramahanVal + surveyData.summary.persenKebutuhanVal) / 3).toLocaleString('id-ID', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }) + '%'
      : '91,79%';

    const minMonthlyAvg = surveyData?.monthly?.length
      ? Math.min(
          ...surveyData.monthly.map(
            (m) => ((m.persenKecepatanVal || 0) + (m.persenKeramahanVal || 0) + (m.persenKebutuhanVal || 0)) / 3
          )
        )
      : 90.47;
    const minSurveyFloorPct = `${Math.floor(minMonthlyAvg)}%`;

    return {
      monthCount,
      avgMonthlyCalls,
      peakMonth,
      lowestMonth,
      slaKurang20,
      topInfo,
      secondInfo,
      topReq,
      secondReq,
      topComp,
      secondComp,
      mobileJknCompPct,
      avgSurveyPct,
      minSurveyFloorPct,
    };
  }, [chartData, totalMasuk, summaryRow, categoryData, surveyData]);

  return (
    <div className="space-y-4">
      {/* Sub-menu Tabs for Voice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-2 rounded-xl border border-slate-200 shadow-2xs">
        <div className="flex flex-wrap items-center p-1 bg-slate-100/90 rounded-lg border border-slate-200 gap-1">
          <button
            onClick={() => setVoiceSubTab('ringkasan')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer",
              voiceSubTab === 'ringkasan'
                ? "bg-white text-blue-700 shadow-xs border border-slate-200/80"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            )}
          >
            <BarChart3 size={14} className={voiceSubTab === 'ringkasan' ? "text-blue-600" : "text-slate-500"} />
            <span>Ringkasan & Kategori</span>
          </button>

          <button
            onClick={() => setVoiceSubTab('segmen')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer",
              voiceSubTab === 'segmen'
                ? "bg-white text-blue-700 shadow-xs border border-slate-200/80"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            )}
          >
            <Users size={14} className={voiceSubTab === 'segmen' ? "text-blue-600" : "text-slate-500"} />
            <span>Segmen Peserta</span>
            <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-1.5 py-0.5 rounded-full">
              7 Segmen
            </span>
          </button>

          <button
            onClick={() => setVoiceSubTab('kedeputian')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer",
              voiceSubTab === 'kedeputian'
                ? "bg-white text-blue-700 shadow-xs border border-slate-200/80"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            )}
          >
            <Globe2 size={14} className={voiceSubTab === 'kedeputian' ? "text-blue-600" : "text-slate-500"} />
            <span>Pemanfaatan per Wilayah</span>
            <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-1.5 py-0.5 rounded-full">
              12 Wilayah
            </span>
          </button>

          <a
            href="https://bpjskscc.jasnita.co.id/wallboard-voice"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer text-slate-700 hover:text-red-600 hover:bg-white hover:shadow-xs border border-transparent hover:border-slate-200 group"
            title="Buka Wallboard Live Report Voice CC 165"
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

        <div className="hidden sm:flex items-center gap-2 pr-3 text-xs text-slate-500 font-medium">
          <Layers size={13} className="text-slate-400" />
          <span>Layanan Voice CC 165</span>
        </div>
      </div>

      {voiceSubTab === 'segmen' ? (
        <ParticipantSegmentBreakdown segmentData={segmentData} />
      ) : voiceSubTab === 'kedeputian' ? (
        <RegionalBreakdown
          regionalData={regionalData}
          loading={loading}
        />
      ) : (
        <>
          {/* Top Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 1. Total Panggilan Masuk */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50/90 via-sky-50/50 to-white p-5 shadow-xs border border-blue-200/80 flex flex-col justify-between transition-all duration-200 hover:shadow-md hover:border-blue-300 group">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                      Total Panggilan Masuk
                    </h3>
                  </div>
                  <p className="text-3xl sm:text-4xl font-extrabold mt-2 text-slate-900 tracking-tight">
                    {loading && data.length === 0 ? '...' : new Intl.NumberFormat('id-ID').format(totalMasuk)}
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Total interaksi masuk ke Call Center 165
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-blue-100/80 text-blue-700 border border-blue-200/60 shadow-2xs shrink-0 group-hover:scale-105 transition-transform">
                  <PhoneCall size={22} />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-blue-100/80 flex items-center justify-between text-xs">
                <span className="text-slate-500 text-[11px]">Periode Data</span>
                <span className="inline-flex items-center gap-1 font-bold bg-blue-100/70 text-blue-800 px-2.5 py-0.5 rounded-full border border-blue-200/60 text-[11px]">
                  {periodInfo.full}
                </span>
              </div>
            </div>

            {/* 2. % Dijawab Petugas */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50/90 via-teal-50/50 to-white p-5 shadow-xs border border-emerald-200/80 flex flex-col justify-between transition-all duration-200 hover:shadow-md hover:border-emerald-300 group">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <h3 className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                      % Dijawab Petugas
                    </h3>
                  </div>
                  <p className="text-3xl sm:text-4xl font-extrabold mt-2 text-emerald-950 tracking-tight">
                    {loading && data.length === 0 ? '...' : persenDijawab}
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Dijawab Petugas: <span className="font-bold text-emerald-800">{loading && data.length === 0 ? '...' : new Intl.NumberFormat('id-ID').format(totalDijawab)}</span> panggilan
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-emerald-100/80 text-emerald-700 border border-emerald-200/60 shadow-2xs shrink-0 group-hover:scale-105 transition-transform">
                  <PhoneIncoming size={22} />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-emerald-100/80 flex items-center justify-between text-xs">
                <span className="text-slate-500 text-[11px] flex items-center gap-1">
                  <Clock size={12} className="text-emerald-600" /> Avg. Handle Time
                </span>
                <span className="inline-flex items-center gap-1 font-bold bg-emerald-100/70 text-emerald-800 px-2.5 py-0.5 rounded-full border border-emerald-200/60 text-[11px]">
                  {loading && data.length === 0 ? '...' : `${avgHandleTime} Menit`}
                </span>
              </div>
            </div>

            {/* 3. % Tuntas pada CC 165 */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-50/90 via-indigo-50/50 to-white p-5 shadow-xs border border-purple-200/80 flex flex-col justify-between transition-all duration-200 hover:shadow-md hover:border-purple-300 group">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    <h3 className="text-xs font-bold text-purple-900 uppercase tracking-wider">
                      % Tuntas pada CC 165
                    </h3>
                  </div>
                  <p className="text-3xl sm:text-4xl font-extrabold mt-2 text-purple-950 tracking-tight">
                    {loading && data.length === 0 ? '...' : rataTuntas}
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Tuntas pada Layanan CC 165: <span className="font-bold text-purple-800">{loading && data.length === 0 ? '...' : new Intl.NumberFormat('id-ID').format(totalTuntas)}</span> tiket
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-purple-100/80 text-purple-700 border border-purple-200/60 shadow-2xs shrink-0 group-hover:scale-105 transition-transform">
                  <CheckCircle2 size={22} />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-purple-100/80 flex items-center justify-between gap-2 text-xs">
                <span className="text-slate-500 text-[11px]">Tidak Terselesaikan pada Layanan CC 165</span>
                <span className="inline-flex items-center gap-1 font-bold bg-purple-100/70 text-purple-800 px-2.5 py-0.5 rounded-full border border-purple-200/60 text-[11px] shrink-0">
                  {loading && data.length === 0 ? '...' : disposisiInfo}
                </span>
              </div>
            </div>
          </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Komposisi Kategori Layanan Card */}
        <div className="lg:col-span-5 bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-bold text-slate-800 flex items-center gap-1.5 text-xs sm:text-sm">
                  <Database size={16} className="text-blue-600" />
                  <span>Komposisi Kategori Layanan</span>
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Distribusi pemanfaatan dari 4 kategori layanan ({periodInfo.short})
                </p>
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full border border-blue-100/80 shrink-0">
                Total: {new Intl.NumberFormat('id-ID').format(compositionTotal || categoryStackedData.total || 1634605)}
              </span>
            </div>

            {/* 100% Horizontal Proportion Bar */}
            <div className="my-3">
              <div className="flex justify-between items-center text-[11px] text-slate-500 font-medium mb-1.5">
                <span>Distribusi Proporsional</span>
                <span className="text-slate-700 font-semibold">100% Akumulasi</span>
              </div>

              <div className="w-full h-8 bg-slate-100 rounded-xl overflow-hidden flex p-1 border border-slate-200/80 gap-1 shadow-inner">
                {/* Informasi Segment */}
                <div 
                  style={{ width: `${Math.max(categoryStackedData.infoPct, 5)}%` }}
                  className="bg-blue-600 rounded-lg flex items-center justify-center text-white text-[11px] font-bold shadow-2xs transition-all hover:brightness-110 cursor-pointer relative group"
                  title={`Informasi: ${infoPctFormatted}% (${new Intl.NumberFormat('id-ID').format(categoryStackedData.info)})`}
                >
                  <span className="truncate px-1.5">{infoPctFormatted}%</span>
                </div>

                {/* Permintaan Segment */}
                <div 
                  style={{ width: `${Math.max(categoryStackedData.reqPct, 4)}%` }}
                  className="bg-emerald-600 rounded-lg flex items-center justify-center text-white text-[11px] font-bold shadow-2xs transition-all hover:brightness-110 cursor-pointer relative group"
                  title={`Permintaan: ${reqPctFormatted}% (${new Intl.NumberFormat('id-ID').format(categoryStackedData.req)})`}
                >
                  <span className="truncate px-1">{reqPctFormatted}%</span>
                </div>

                {/* Pengaduan Segment */}
                <div 
                  style={{ width: `${Math.max(categoryStackedData.compPct, 3)}%` }}
                  className="bg-amber-500 rounded-lg flex items-center justify-center text-white text-[10px] font-bold shadow-2xs transition-all hover:brightness-110 cursor-pointer relative group"
                  title={`Pengaduan: ${compPctFormatted}% (${new Intl.NumberFormat('id-ID').format(categoryStackedData.comp)})`}
                >
                  <span className="truncate px-0.5">{compPctFormatted}%</span>
                </div>

                {/* Kategori Lainnya Segment */}
                <div 
                  style={{ width: `${Math.max(categoryStackedData.otherPct ?? 0, 4)}%` }}
                  className="bg-slate-600 rounded-lg flex items-center justify-center text-white text-[11px] font-bold shadow-2xs transition-all hover:brightness-110 cursor-pointer relative group"
                  title={`Kategori Lainnya : Salah Sambung, Empty Call, OOT (out off topic) dll: ${otherPctFormatted}% (${new Intl.NumberFormat('id-ID').format(categoryStackedData.other ?? 0)})`}
                >
                  <span className="truncate px-1">{otherPctFormatted}%</span>
                </div>
              </div>
            </div>

            {/* Structured Proportional Category Cards */}
            <div className="space-y-2 mt-3.5">
              {/* Informasi */}
              <div className="p-2.5 rounded-xl border border-blue-100 bg-blue-50/40 hover:bg-blue-50/70 transition-colors">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 ring-2 ring-blue-200"></span>
                    <span className="text-xs font-bold text-slate-800">Informasi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      {new Intl.NumberFormat('id-ID').format(categoryStackedData.info)}
                    </span>
                    <span className="text-[11px] font-bold text-blue-700 bg-blue-100/90 px-1.5 py-0.5 rounded">
                      {infoPctFormatted}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-blue-100/60 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-600 h-full rounded-full" 
                    style={{ width: `${categoryStackedData.infoPct}%` }}
                  />
                </div>
              </div>

              {/* Permintaan */}
              <div className="p-2.5 rounded-xl border border-emerald-100 bg-emerald-50/40 hover:bg-emerald-50/70 transition-colors">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 ring-2 ring-emerald-200"></span>
                    <span className="text-xs font-bold text-slate-800">Permintaan</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      {new Intl.NumberFormat('id-ID').format(categoryStackedData.req)}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100/90 px-1.5 py-0.5 rounded">
                      {reqPctFormatted}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-emerald-100/60 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-emerald-600 h-full rounded-full" 
                    style={{ width: `${categoryStackedData.reqPct}%` }}
                  />
                </div>
              </div>

              {/* Pengaduan */}
              <div className="p-2.5 rounded-xl border border-amber-100 bg-amber-50/40 hover:bg-amber-50/70 transition-colors">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 ring-2 ring-amber-200"></span>
                    <span className="text-xs font-bold text-slate-800">Pengaduan</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      {new Intl.NumberFormat('id-ID').format(categoryStackedData.comp)}
                    </span>
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-100/90 px-1.5 py-0.5 rounded">
                      {compPctFormatted}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-amber-100/60 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-amber-500 h-full rounded-full" 
                    style={{ width: `${categoryStackedData.compPct}%` }}
                  />
                </div>
              </div>

              {/* Kategori Lainnya : Salah Sambung, Empty Call, OOT (out off topic) dll */}
              <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-100/70 transition-colors">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-600 ring-2 ring-slate-200 shrink-0"></span>
                    <span
                      className="text-xs font-bold text-slate-800 truncate"
                      title="Kategori Lainnya : Salah Sambung, Empty Call, OOT (out off topic) dll"
                    >
                      Kategori Lainnya : Salah Sambung, Empty Call, OOT (out off topic) dll
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-bold text-slate-900">
                      {new Intl.NumberFormat('id-ID').format(categoryStackedData.other ?? 0)}
                    </span>
                    <span className="text-[11px] font-bold text-slate-700 bg-slate-200/80 px-1.5 py-0.5 rounded">
                      {otherPctFormatted}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-200/70 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-slate-600 h-full rounded-full" 
                    style={{ width: `${categoryStackedData.otherPct ?? 0}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between gap-2">
            <span>Dominasi utama: <strong className="text-blue-700 font-semibold">Kategori Informasi</strong> ({infoPctFormatted}%)</span>
            <span className="font-semibold text-slate-700 shrink-0">
              Total 4 Kategori: {new Intl.NumberFormat('id-ID').format(compositionTotal || categoryStackedData.total || 1634605)}
            </span>
          </div>
        </div>

        {/* Line Chart Panggilan Masuk */}
        <div className="lg:col-span-7 bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-slate-800 flex items-center gap-1.5 text-xs sm:text-sm">
              <Activity size={16} className="text-blue-600" /> Tren Panggilan Masuk per Bulan
            </h3>
            <span className="text-[10px] font-semibold px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full">
              Trend Bulanan
            </span>
          </div>
          <div className="w-full h-64 sm:h-72 flex-1 min-h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 14, right: 22, left: -4, bottom: 6 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="bulan"
                  interval={0}
                  padding={{ left: 10, right: 14 }}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }}
                  tickFormatter={(v: string) => {
                    const monthOnly = String(v).replace(/\s*\d{4}$/, '').trim();
                    const shortMap: Record<string, string> = {
                      januari: 'Jan', februari: 'Feb', maret: 'Mar', april: 'Apr',
                      mei: 'Mei', juni: 'Jun', juli: 'Jul', agustus: 'Agu',
                      september: 'Sep', oktober: 'Okt', november: 'Nov', desember: 'Des'
                    };
                    return shortMap[monthOnly.toLowerCase()] || monthOnly.slice(0, 3);
                  }}
                  dy={6}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: '#64748b' }}
                  tickFormatter={(value) => new Intl.NumberFormat('id-ID').format(value)}
                />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '11px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [
                    new Intl.NumberFormat('id-ID').format(value),
                    'Panggilan Masuk'
                  ]}
                  labelFormatter={(label: string, payload: any[]) => {
                    if (payload && payload.length > 0) {
                      const row = payload[0].payload;
                      return `${label} (Dijawab: ${row.persenDijawab || '0%'})`;
                    }
                    return label;
                  }}
                  labelStyle={{ color: '#0f172a', fontWeight: 600, marginBottom: '2px' }}
                />
                <Line
                  type="monotone"
                  dataKey="panggilanMasuk"
                  name="Panggilan Masuk"
                  stroke="#2563eb"
                  strokeWidth={6}
                  dot={{ r: 6, strokeWidth: 2.5, stroke: '#2563eb', fill: '#ffffff' }}
                  activeDot={{ r: 8.5, strokeWidth: 2.5, stroke: '#ffffff', fill: '#1d4ed8' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Rincian Top Pemanfaatan per Kategori (Informasi, Permintaan, Pengaduan) */}
      <CategoryBreakdown 
        categoryData={categoryData} 
        categoryTotals={categoryStackedData}
        periodLabel={periodInfo.sd}
      />

      {/* Full-Width Table View */}
      <div className="w-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className={cn(
          "px-4 py-3 flex flex-wrap items-center justify-between gap-2 bg-slate-50/50",
          showFullTable && "border-b border-slate-100"
        )}>
          <div className="flex items-center gap-2">
            <FileSpreadsheet size={17} className="text-blue-600" />
            <h3 className="font-bold text-slate-800 text-xs sm:text-sm">
              Data Lengkap Panggilan CC 165
            </h3>
            <span className="text-[11px] bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full font-semibold border border-blue-100">
              {filteredData.filter(d => !d.bulan.toLowerCase().includes('total') && !d.bulan.toLowerCase().includes('rata-rata')).length || 11} Bulan
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Hide / Show Table Toggle */}
            <button
              type="button"
              onClick={() => setShowFullTable(!showFullTable)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs text-slate-700 font-semibold shadow-2xs transition-colors cursor-pointer"
              aria-expanded={showFullTable}
              title={showFullTable ? 'Sembunyikan Data Lengkap Panggilan CC 165' : 'Tampilkan Data Lengkap Panggilan CC 165'}
            >
              {showFullTable ? <EyeOff size={14} className="text-slate-500" /> : <Eye size={14} className="text-blue-600" />}
              <span>{showFullTable ? 'Sembunyikan' : 'Tampilkan'}</span>
            </button>
          </div>
        </div>

        {showFullTable && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-slate-200">
            <thead>
              <tr className="border-b border-slate-200 text-[9.5px] font-bold uppercase tracking-tight leading-tight">
                <th rowSpan={2} className="px-1.5 py-2 text-center align-middle border-r border-slate-200 bg-slate-100 text-slate-700">
                  Bulan
                </th>
                <th rowSpan={2} className="px-1.5 py-2 text-center align-middle border-r border-slate-200 bg-blue-50/80 text-blue-900">
                  Panggilan<br />Masuk
                </th>
                <th rowSpan={2} className="px-1.5 py-2 text-center align-middle border-r border-slate-200 bg-blue-50/80 text-blue-900">
                  Dijawab<br />Petugas
                </th>
                <th rowSpan={2} className="px-1.5 py-2 text-center align-middle border-r border-slate-200 bg-rose-50/80 text-rose-900">
                  Panggilan Tidak<br />Terjawab
                </th>
                <th rowSpan={2} className="px-1.5 py-2 text-center align-middle border-r border-slate-200 bg-blue-50/80 text-blue-900">
                  % Jawab
                </th>
                <th rowSpan={2} className="px-1.5 py-2 text-center align-middle border-r border-slate-200 bg-teal-50/80 text-teal-900">
                  Rata-Rata<br />Waktu Layanan
                </th>
                <th rowSpan={2} className="px-1.5 py-2 text-center align-middle border-r border-slate-200 bg-teal-50/80 text-teal-900">
                  Dijawab Petugas<br />&lt;20 Detik
                </th>
                <th colSpan={3} className="px-1 py-1.5 text-center align-middle border-r border-b border-slate-200 bg-amber-50 text-amber-900">
                  Kategori
                </th>
                <th rowSpan={2} className="px-1 py-2 text-center align-middle border-r border-slate-200 bg-emerald-50/80 text-emerald-900">
                  Total
                </th>
                <th rowSpan={2} className="px-1 py-2 text-center align-middle border-r border-slate-200 bg-emerald-50/80 text-emerald-900">
                  Tuntas Pada<br />Layanan CC 165
                </th>
                <th rowSpan={2} className="px-1 py-2 text-center align-middle border-r border-slate-200 bg-emerald-50/80 text-emerald-900">
                  % Tuntas
                </th>
                <th rowSpan={2} className="px-1 py-2 text-center align-middle border-r border-slate-200 bg-purple-50/80 text-purple-900">
                  Tidak Tuntas pada<br />Layanan CC 165
                </th>
                <th rowSpan={2} className="px-1 py-2 text-center align-middle border-r border-slate-200 bg-purple-50/80 text-purple-900">
                  % Tidak Tuntas pada<br />Layanan CC 165
                </th>
                <th rowSpan={2} className="px-1.5 py-2 text-center align-middle bg-slate-100 text-slate-700">
                  Kategori Lainnya :<br />Salah Sambung, Empty Call,<br />OOT (out off topic) dll
                </th>
              </tr>
              <tr className="border-b border-slate-200 text-[9px] font-bold uppercase tracking-tight leading-tight">
                <th className="px-1 py-1 text-center align-middle border-r border-slate-200 bg-amber-50/50 text-amber-900">
                  Informasi
                </th>
                <th className="px-1 py-1 text-center align-middle border-r border-slate-200 bg-amber-50/50 text-amber-900">
                  Permintaan
                </th>
                <th className="px-1 py-1 text-center align-middle border-r border-slate-200 bg-amber-50/50 text-amber-900">
                  Pengaduan
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[10px]">
              {loading && data.length === 0 ? (
                <tr>
                  <td colSpan={16} className="px-4 py-6 text-center text-slate-500 font-medium">Memuat data dari Google Sheets...</td>
                </tr>
              ) : filteredData.length === 0 ? (
                <tr>
                  <td colSpan={16} className="px-4 py-6 text-center text-slate-500 font-medium">Tidak ada data ditemukan</td>
                </tr>
              ) : (
                filteredData.map((row) => {
                  const isSummary = row.bulan.toLowerCase().includes('total') || row.bulan.toLowerCase().includes('rata-rata');
                  return (
                    <tr 
                      key={row.rowNumber} 
                      className={cn(
                        "transition-colors",
                        isSummary 
                          ? "bg-blue-50/70 font-semibold text-slate-900 border-t-2 border-slate-300" 
                          : "hover:bg-slate-50/80 text-slate-700"
                      )}
                    >
                      <td className="px-1 py-1.5 text-center font-medium whitespace-nowrap text-slate-900">{row.bulan}</td>
                      <td className="px-1 py-1.5 text-center font-medium">{new Intl.NumberFormat('id-ID').format(row.panggilanMasuk)}</td>
                      <td className="px-1 py-1.5 text-center text-slate-700">{new Intl.NumberFormat('id-ID').format(row.panggilanDijawab)}</td>
                      <td className="px-1 py-1.5 text-center text-rose-600 font-medium">{new Intl.NumberFormat('id-ID').format(row.panggilanTidakTerjawab || 0)}</td>
                      <td className="px-1 py-1.5 text-center font-semibold text-blue-600">{row.persenDijawab}</td>
                      <td className="px-1 py-1.5 text-center text-slate-600 whitespace-nowrap">{row.rataWaktu}</td>
                      <td className="px-1 py-1.5 text-center text-emerald-600 font-medium">{row.dijawabKurang20}</td>
                      <td className="px-1 py-1.5 text-center">{new Intl.NumberFormat('id-ID').format(row.informasi)}</td>
                      <td className="px-1 py-1.5 text-center">{new Intl.NumberFormat('id-ID').format(row.permintaan)}</td>
                      <td className="px-1 py-1.5 text-center">{new Intl.NumberFormat('id-ID').format(row.pengaduan)}</td>
                      <td className="px-1 py-1.5 text-center font-medium">{new Intl.NumberFormat('id-ID').format(row.total)}</td>
                      <td className="px-1 py-1.5 text-center font-medium text-slate-800">{new Intl.NumberFormat('id-ID').format(row.tuntas)}</td>
                      <td className="px-1 py-1.5 text-center font-bold text-emerald-600">{row.persenTuntas}</td>
                      <td className="px-1 py-1.5 text-center">{new Intl.NumberFormat('id-ID').format(row.disposisi)}</td>
                      <td className="px-1 py-1.5 text-center font-medium text-slate-600">{row.persenDisposisi}</td>
                      <td className="px-1 py-1.5 text-center font-medium text-slate-700">{new Intl.NumberFormat('id-ID').format(row.kategoriLainnya || 0)}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        )}
      </div>

      {/* Survei Kepuasan Layanan CC 165 (Kecepatan, Keramahan, Memenuhi Kebutuhan) */}
      <SatisfactionSurveySection
        surveyData={surveyData}
        loading={loading}
      />

      {/* Insight & Result Section (Ringkasan & Kategori) */}
      <div className="w-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-600 text-white rounded-lg">
              <Sparkles size={15} />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">
              Insight &amp; Result — Ringkasan &amp; Kategori
            </h3>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">
            {periodInfo.short}
          </span>
        </div>

        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* KEY INSIGHTS */}
          <div className="p-3.5 rounded-xl bg-amber-50/40 border border-amber-200/70">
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
                  <strong>Trafik Panggilan:</strong> Total{' '}
                  <strong className="text-slate-900">{new Intl.NumberFormat('id-ID').format(totalMasuk)}</strong> panggilan masuk (rata-rata{' '}
                  <strong>{new Intl.NumberFormat('id-ID').format(insightMetrics.avgMonthlyCalls)}/bln</strong>), dengan{' '}
                  <strong>{new Intl.NumberFormat('id-ID').format(totalDijawab)}</strong> terjawab &amp;{' '}
                  <strong>{new Intl.NumberFormat('id-ID').format(totalTidakTerjawab)}</strong> tidak terjawab; puncak di{' '}
                  <strong>{insightMetrics.peakMonth.bulan}</strong> ({new Intl.NumberFormat('id-ID').format(insightMetrics.peakMonth.panggilanMasuk)}) dan terendah di{' '}
                  <strong>{insightMetrics.lowestMonth.bulan}</strong> ({new Intl.NumberFormat('id-ID').format(insightMetrics.lowestMonth.panggilanMasuk)}).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                <span>
                  <strong>Dominasi Informasi ({infoPctFormatted}%):</strong> Mayoritas interaksi berupa kebutuhan informasi, tertinggi pada{' '}
                  <em>{insightMetrics.topInfo.topik}</em> (<strong>{insightMetrics.topInfo.persen}</strong>) &amp;{' '}
                  <em>{insightMetrics.secondInfo.topik}</em> (<strong>{insightMetrics.secondInfo.persen}</strong>).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                <span>
                  <strong>Permintaan, Pengaduan &amp; Lainnya:</strong> Permintaan (<strong>{reqPctFormatted}%</strong>) didominasi <em>{insightMetrics.topReq.topik}</em> (<strong>{insightMetrics.topReq.persen}</strong>), pengaduan (<strong>{compPctFormatted}%</strong>) didominasi kendala <em>Mobile JKN</em> (<strong>{insightMetrics.mobileJknCompPct}</strong>), dan kategori lainnya (salah sambung/OOT) sebesar <strong>{otherPctFormatted}%</strong> ({new Intl.NumberFormat('id-ID').format(categoryStackedData.other ?? 0)} interaksi).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                <span>
                  <strong>Evaluasi Kepuasan ({new Intl.NumberFormat('id-ID').format(surveyData.summary.totalSurvei)} Responden):</strong> Kecepatan (<strong>{surveyData.summary.persenKecepatan}</strong>) &amp; Keramahan (<strong>{surveyData.summary.persenKeramahan}</strong>) sangat tinggi; ruang peningkatan utama pada Memenuhi Kebutuhan (<strong>{surveyData.summary.persenKebutuhan}</strong>).
                </span>
              </li>
            </ul>
          </div>

          {/* KEY RESULTS */}
          <div className="p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-200/70">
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
                  <strong>Penyelesaian Langsung ({rataTuntas}):</strong> Sebanyak{' '}
                  <strong className="text-emerald-800">{new Intl.NumberFormat('id-ID').format(totalTuntas)} tiket</strong> tuntas di CC 165, hanya{' '}
                  <strong>{disposisiInfo}</strong> tidak terselesaikan pada layanan CC 165.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>SLA &amp; Waktu Layanan:</strong> Panggilan terjawab mencapai <strong className="text-emerald-800">{persenDijawab}</strong>, kecepatan angkat &lt;20 detik sebesar <strong>{insightMetrics.slaKurang20}</strong>, dan AHT terjaga di <strong>{avgHandleTime} menit</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Rata-Rata Kepuasan ({insightMetrics.avgSurveyPct}):</strong> Performa rata-rata 3 dimensi kepuasan konsisten terjaga di atas <strong>{insightMetrics.minSurveyFloorPct}</strong> setiap bulan dari <strong>{new Intl.NumberFormat('id-ID').format(surveyData.summary.totalSurvei)} responden</strong> sepanjang {periodInfo.short}.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Tindak Lanjut Utama:</strong> Penguatan fitur mandiri di Mobile JKN/PANDAWA (perbaikan data &amp; update No HP), stabilitas teknis aplikasi, serta edukasi kanal resmi untuk menekan panggilan kategori lainnya (<strong>{otherPctFormatted}%</strong>).
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      </>
      )}

      </div>
  );
}
