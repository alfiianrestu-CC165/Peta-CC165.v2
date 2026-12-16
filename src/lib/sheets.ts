import Papa from 'papaparse';
import { 
  DataRow, 
  CategoryBreakdownData, 
  RegionalData, 
  BranchOfficeData, 
  RegionalSummaryItem,
  ParticipantSegmentData,
  SegmentItem,
  MonthlySegmentSummary,
  RegionalSegmentItem,
  SatisfactionSurveyRow,
  SatisfactionSurveyData,
  MonthlySocialMediaRow,
  SocialMediaChannelSummary,
  SocialMediaData,
  SocialMediaTopicItem,
  SocialMediaTopicsData
} from '../types';

export const SHEET_ID = '1MjFAlH-fl2Y5acLWgNqQcX6E7nYfEol2gi6bHHfvH0U';
export const GVIZ_URL_TRAFFIC_CALL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent('traffic call')}`;
export const GVIZ_URL_TOPIK_VOICE = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent('topik voice')}&headers=0`;
const CSV_URL_MAIN = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=0`;
const CSV_URL_CATEGORY = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=801320162`;
export const CSV_URL_REGIONAL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=1804505187`;
export const CSV_URL_SEGMENT = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=695192154`;
export const GVIZ_URL_REGIONAL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent('Data Pemanfaatan Per KC')}&headers=0`;
export const GVIZ_URL_SEGMENT = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent('Data Pemanfaatan Per Segmen')}&headers=0`;
export const GVIZ_URL_SURVEY = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent('survei kepuasan')}&headers=0`;
export const CSV_URL_SURVEY = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent('survei kepuasan')}&range=A1:K30&headers=0`;
export const GVIZ_URL_SOCIAL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=Data%20Pemanfaatan%20Media%20Sosial`;
export const GVIZ_URL_SOCIAL_TOPICS = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent('Topik medsos')}&headers=0`;

// Fallback data matching sheet "traffic call"
export const DEFAULT_TRAFFIC_CALL_DATA: DataRow[] = [
  { rowNumber: 2, bulan: 'Januari 2026', panggilanMasuk: 207737, panggilanDijawab: 200725, panggilanTidakTerjawab: 7012, persenDijawab: '96,62%', rataWaktu: '0:03:58', dijawabKurang20: '77,88%', informasi: 156194, permintaan: 20143, pengaduan: 1137, total: 177474, tuntas: 176756, persenTuntas: '99,60%', disposisi: 718, persenDisposisi: '0,40%', kategoriLainnya: 23251 },
  { rowNumber: 3, bulan: 'Februari 2026', panggilanMasuk: 220195, panggilanDijawab: 200306, panggilanTidakTerjawab: 19889, persenDijawab: '90,97%', rataWaktu: '0:04:12', dijawabKurang20: '61,70%', informasi: 152617, permintaan: 22815, pengaduan: 1974, total: 177406, tuntas: 176527, persenTuntas: '99,50%', disposisi: 879, persenDisposisi: '0,50%', kategoriLainnya: 22900 },
  { rowNumber: 4, bulan: 'Maret 2026', panggilanMasuk: 134379, panggilanDijawab: 133900, panggilanTidakTerjawab: 479, persenDijawab: '99,64%', rataWaktu: '0:04:04', dijawabKurang20: '97,94%', informasi: 107434, permintaan: 14110, pengaduan: 782, total: 122326, tuntas: 121813, persenTuntas: '99,58%', disposisi: 513, persenDisposisi: '0,42%', kategoriLainnya: 11574 },
  { rowNumber: 5, bulan: 'April 2026', panggilanMasuk: 148071, panggilanDijawab: 146631, panggilanTidakTerjawab: 1440, persenDijawab: '99,03%', rataWaktu: '0:04:00', dijawabKurang20: '95,02%', informasi: 115697, permintaan: 16281, pengaduan: 992, total: 132970, tuntas: 132525, persenTuntas: '99,67%', disposisi: 445, persenDisposisi: '0,33%', kategoriLainnya: 13661 },
  { rowNumber: 6, bulan: 'Mei 2026', panggilanMasuk: 139817, panggilanDijawab: 137982, panggilanTidakTerjawab: 1835, persenDijawab: '98,69%', rataWaktu: '0:04:03', dijawabKurang20: '92,18%', informasi: 108310, permintaan: 16002, pengaduan: 991, total: 125303, tuntas: 124768, persenTuntas: '99,57%', disposisi: 535, persenDisposisi: '0,43%', kategoriLainnya: 12679 },
  { rowNumber: 7, bulan: 'Juni 2026', panggilanMasuk: 137865, panggilanDijawab: 136880, panggilanTidakTerjawab: 985, persenDijawab: '99,29%', rataWaktu: '0:03:55', dijawabKurang20: '97,04%', informasi: 109814, permintaan: 13727, pengaduan: 1148, total: 124689, tuntas: 124223, persenTuntas: '99,63%', disposisi: 466, persenDisposisi: '0,37%', kategoriLainnya: 12191 },
  { rowNumber: 8, bulan: 'Juli 2026', panggilanMasuk: 128904, panggilanDijawab: 127992, panggilanTidakTerjawab: 912, persenDijawab: '99,29%', rataWaktu: '0:03:58', dijawabKurang20: '97,02%', informasi: 102029, permintaan: 13823, pengaduan: 899, total: 116751, tuntas: 116394, persenTuntas: '99,69%', disposisi: 357, persenDisposisi: '0,31%', kategoriLainnya: 11241 },
  { rowNumber: 9, bulan: 'Agustus 2026', panggilanMasuk: 123202, panggilanDijawab: 121848, panggilanTidakTerjawab: 1354, persenDijawab: '98,90%', rataWaktu: '0:04:03', dijawabKurang20: '93,92%', informasi: 96106, permintaan: 13415, pengaduan: 1363, total: 110884, tuntas: 110512, persenTuntas: '99,66%', disposisi: 372, persenDisposisi: '0,34%', kategoriLainnya: 10964 },
  { rowNumber: 10, bulan: 'September 2026', panggilanMasuk: 130096, panggilanDijawab: 128812, panggilanTidakTerjawab: 1284, persenDijawab: '99,01%', rataWaktu: '0:04:04', dijawabKurang20: '95,63%', informasi: 101691, permintaan: 12543, pengaduan: 1891, total: 116125, tuntas: 115796, persenTuntas: '99,72%', disposisi: 329, persenDisposisi: '0,28%', kategoriLainnya: 12687 },
  { rowNumber: 11, bulan: 'Oktober 2026', panggilanMasuk: 163481, panggilanDijawab: 159322, panggilanTidakTerjawab: 4159, persenDijawab: '97,46%', rataWaktu: '0:04:02', dijawabKurang20: '86,03%', informasi: 123464, permintaan: 15446, pengaduan: 1731, total: 140641, tuntas: 140141, persenTuntas: '99,64%', disposisi: 500, persenDisposisi: '0,36%', kategoriLainnya: 18681 },
  { rowNumber: 12, bulan: 'November 2026', panggilanMasuk: 142068, panggilanDijawab: 140207, panggilanTidakTerjawab: 1861, persenDijawab: '98,69%', rataWaktu: '0:03:57', dijawabKurang20: '92,75%', informasi: 108285, permintaan: 13822, pengaduan: 1233, total: 123340, tuntas: 122901, persenTuntas: '99,64%', disposisi: 439, persenDisposisi: '0,36%', kategoriLainnya: 16867 },
  { rowNumber: 13, bulan: 'Total/Rata-Rata', panggilanMasuk: 1675815, panggilanDijawab: 1634605, panggilanTidakTerjawab: 41210, persenDijawab: '97,54%', rataWaktu: '0:04:01', dijawabKurang20: '89,74%', informasi: 1281641, permintaan: 172127, pengaduan: 14141, total: 1467909, tuntas: 1462356, persenTuntas: '99,62%', disposisi: 5553, persenDisposisi: '0,38%', kategoriLainnya: 166696 },
];

// Metadata definitions for 7 segments
export const SEGMENT_METADATA: Record<string, { fullName: string; description: string; color: string }> = {
  'PBPU': {
    fullName: 'Pekerja Bukan Penerima Upah (Mandiri)',
    description: 'Peserta yang membayar iuran secara mandiri setiap bulan.',
    color: '#2563eb' // Blue
  },
  'PPU': {
    fullName: 'Pekerja Penerima Upah (Swasta/BUMN)',
    description: 'Pekerja di sektor swasta, BUMN, dan BUMD yang iurannya dibayarkan oleh pemberi kerja & pekerja.',
    color: '#0d9488' // Teal
  },
  'PBI APBN': {
    fullName: 'Penerima Bantuan Iuran (PBI) APBN',
    description: 'Fakir miskin dan orang tidak mampu yang iurannya dibiayai oleh Pemerintah Pusat melalui APBN.',
    color: '#16a34a' // Green
  },
  'PBI APBD': {
    fullName: 'Penerima Bantuan Iuran (PBI) APBD',
    description: 'Penduduk yang didaftarkan dan diintegrasikan oleh Pemerintah Daerah melalui APBD.',
    color: '#ca8a04' // Amber/Yellow
  },
  'PPU PN': {
    fullName: 'PPU Penyelenggara Negara (ASN / TNI / POLRI)',
    description: 'Pegawai Negeri Sipil, Anggota TNI, Anggota Polri, Pejabat Negara, dan Pegawai Pemerintah non PNS.',
    color: '#7c3aed' // Purple
  },
  'BP': {
    fullName: 'Bukan Pekerja (Investor / Pensiunan / Veteran)',
    description: 'Penerima pensiun, veteran, perintis kemerdekaan, janda/duda/yatim dari veteran, investor, dan bukan pekerja lainnya.',
    color: '#ea580c' // Orange
  },
  'Belum Terdaftar': {
    fullName: 'Calon Peserta / Belum Terdaftar',
    description: 'Masyarakat umum yang menghubungi CC 165 untuk pendaftaran baru atau konsultasi kepesertaan.',
    color: '#64748b' // Slate
  }
};

// Fallback data matching sheet "topik voice" (sd November 2026)
export const DEFAULT_CATEGORY_DATA: CategoryBreakdownData = {
  informasi: [
    { topik: 'Perbaikan data identitas peserta (NIK, nama, tanggal lahir, jenis kelamin dan alamat)', jumlah: 237038, persen: '18,50%', persenVal: 18.50 },
    { topik: 'Prosedur Perubahan Segmen Kepesertaan', jumlah: 182957, persen: '14,28%', persenVal: 14.28 },
    { topik: 'Cek Tagihan/Pembayaran', jumlah: 107626, persen: '8,40%', persenVal: 8.40 },
    { topik: 'Kanal Layanan', jumlah: 96745, persen: '7,55%', persenVal: 7.55 },
    { topik: 'Tata Cara Pembayaran Iuran', jumlah: 93691, persen: '7,31%', persenVal: 7.31 }
  ],
  pengaduan: [
    { topik: 'Aplikasi Mobile JKN sulit diakses (registrasi)', jumlah: 4618, persen: '32,68%', persenVal: 32.68 },
    { topik: 'Gangguan antrean melalui aplikasi mobile JKN', jumlah: 2068, persen: '14,64%', persenVal: 14.64 },
    { topik: 'Data pembayaran iuran belum masuk FTP', jumlah: 929, persen: '6,58%', persenVal: 6.58 },
    { topik: 'Non-aktif karena Iuran dengan status pembayaran lunas', jumlah: 904, persen: '6,40%', persenVal: 6.40 },
    { topik: 'Kendala Aplikasi E Dabu', jumlah: 649, persen: '4,59%', persenVal: 4.59 }
  ],
  permintaan: [
    { topik: 'Perubahan Identitas (No Hp)', jumlah: 48161, persen: '27,98%', persenVal: 27.98 },
    { topik: 'Perubahan Segmen', jumlah: 33289, persen: '19,34%', persenVal: 19.34 },
    { topik: 'Penambahan Anggota Keluarga', jumlah: 20854, persen: '12,11%', persenVal: 12.11 },
    { topik: 'Perubahan Identitas (Email)', jumlah: 13352, persen: '7,76%', persenVal: 7.76 },
    { topik: 'Aktivasi Kartu', jumlah: 12176, persen: '7,07%', persenVal: 7.07 }
  ],
  totals: {
    informasi: 1280958,
    permintaan: 172135,
    pengaduan: 14129,
    total: 1467222
  }
};

function normalizePercentDisplay(raw: string): string {
  const s = (raw || '').trim();
  if (!s) return '';
  return s.replace(/\./g, ',');
}

function getCellNum(cell: any): number {
  if (!cell) return 0;
  if (typeof cell.v === 'number' && !isNaN(cell.v)) return Math.round(cell.v);
  const raw = String(cell.f ?? cell.v ?? '0').replace(/[^\d-]/g, '');
  return parseInt(raw || '0', 10) || 0;
}

function getCellStr(cell: any): string {
  if (!cell) return '';
  return String(cell.f ?? cell.v ?? '').trim();
}

// Fetch main voice calls dataset (Monthly) from sheet "traffic call"
export async function fetchSheetData(): Promise<DataRow[]> {
  try {
    const res = await fetch(`${GVIZ_URL_TRAFFIC_CALL}&_cb=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const text = await res.text();
      const match = text.match(/google\.visualization\.Query\.setResponse\((.*)\);?/s);
      if (match && match[1]) {
        const json = JSON.parse(match[1]);
        const cols: Array<{ label?: string }> = json.table?.cols || [];
        const rows = json.table?.rows || [];

        const findColIdx = (predicates: ((lbl: string) => boolean)[], fallbackIdx: number): number => {
          for (const pred of predicates) {
            const idx = cols.findIndex((col) => pred(String(col?.label || '').replace(/\s+/g, ' ').trim().toLowerCase()));
            if (idx !== -1) return idx;
          }
          return fallbackIdx;
        };

        const idxBulan = findColIdx([(l) => l === 'bulan'], 0);
        const idxMasuk = findColIdx([(l) => l === 'panggilan masuk'], 1);
        const idxDijawab = findColIdx([(l) => l === 'panggilan dijawab petugas'], 2);
        const idxTidakTerjawab = findColIdx([(l) => l.includes('tidak terjawab')], 3); // D
        const idxPersenDijawab = findColIdx([(l) => l === '% panggilan dijawab petugas'], 4); // E
        const idxRataWaktu = findColIdx([(l) => l.includes('waktu layanan')], 5); // F
        const idxKurang20 = findColIdx([(l) => l.includes('20 detik')], 6); // G
        const idxInfo = findColIdx([(l) => l === 'informasi'], 7); // H
        const idxPermintaan = findColIdx([(l) => l === 'permintaan'], 8); // I
        const idxPengaduan = findColIdx([(l) => l === 'pengaduan'], 9); // J
        const idxTotal = findColIdx([(l) => l === 'total'], 10); // K
        const idxTuntas = findColIdx([(l) => l === 'tuntas pada layanan cc 165'], 11); // L
        const idxPersenTuntas = findColIdx([(l) => l === '% tuntas pada layanan cc 165'], 12); // M
        const idxDisposisi = findColIdx([(l) => l === 'tidak tuntas pada layanan cc 165', (l) => l === 'disposisi kantor cabang'], 13); // N
        const idxPersenDisposisi = findColIdx([(l) => l === '% tidak tuntas pada layanan cc 165', (l) => l === '% disposisi'], 14); // O
        const idxLainnya = findColIdx([(l) => l.includes('kategori lainnya'), (l) => l.includes('salah sambung')], 15); // P

        const parsedRows: DataRow[] = [];

        rows.forEach((r: any, index: number) => {
          const c = r.c || [];
          const rawBulan = getCellStr(c[idxBulan]).replace(/\s*\n\s*/g, '').trim();
          if (!rawBulan) return;

          parsedRows.push({
            rowNumber: index + 2,
            bulan: rawBulan,
            panggilanMasuk: getCellNum(c[idxMasuk]),
            panggilanDijawab: getCellNum(c[idxDijawab]),
            panggilanTidakTerjawab: getCellNum(c[idxTidakTerjawab]),
            persenDijawab: normalizePercentDisplay(getCellStr(c[idxPersenDijawab])),
            rataWaktu: getCellStr(c[idxRataWaktu]),
            dijawabKurang20: normalizePercentDisplay(getCellStr(c[idxKurang20])),
            informasi: getCellNum(c[idxInfo]),
            permintaan: getCellNum(c[idxPermintaan]),
            pengaduan: getCellNum(c[idxPengaduan]),
            total: getCellNum(c[idxTotal]),
            tuntas: getCellNum(c[idxTuntas]),
            persenTuntas: normalizePercentDisplay(getCellStr(c[idxPersenTuntas])),
            disposisi: getCellNum(c[idxDisposisi]),
            persenDisposisi: normalizePercentDisplay(getCellStr(c[idxPersenDisposisi])),
            kategoriLainnya: getCellNum(c[idxLainnya]),
          });
        });

        if (parsedRows.length > 0) {
          return parsedRows;
        }
      }
    }
  } catch (err) {
    console.warn('GViz traffic call fetch failed, trying CSV fallback:', err);
  }

  try {
    const res = await fetch(CSV_URL_MAIN, { cache: 'no-store' });
    if (!res.ok) throw new Error("Gagal mengambil data bulanan dari Google Sheets");
    
    const csvText = await res.text();
    
    return await new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const dataRows: DataRow[] = results.data
            .filter((row: any) => row['Bulan'] && String(row['Bulan']).trim() !== '')
            .map((row: any, index: number) => {
              const otherKey = Object.keys(row).find((k) => k.toLowerCase().includes('kategori lainnya') || k.toLowerCase().includes('salah sambung'));
              return {
                rowNumber: index + 2,
                bulan: String(row['Bulan'] || '').replace(/\s*\n\s*/g, '').trim(),
                panggilanMasuk: parseInt(row['Panggilan Masuk']?.replace(/,/g, '') || '0', 10),
                panggilanDijawab: parseInt(row['Panggilan Dijawab Petugas']?.replace(/,/g, '') || '0', 10),
                panggilanTidakTerjawab: parseInt(row['Panggilan Tidak Terjawab']?.replace(/,/g, '') || '0', 10),
                persenDijawab: normalizePercentDisplay(row['% Panggilan Dijawab Petugas'] || ''),
                rataWaktu: row['Rata - Rata Waktu Layanan'] || '',
                dijawabKurang20: normalizePercentDisplay(row['Panggilan Dijawab \n< 20 Detik'] || row['Panggilan Dijawab < 20 Detik'] || ''),
                informasi: parseInt(row['Informasi']?.replace(/,/g, '') || '0', 10),
                permintaan: parseInt(row['Permintaan']?.replace(/,/g, '') || '0', 10),
                pengaduan: parseInt(row['Pengaduan']?.replace(/,/g, '') || '0', 10),
                total: parseInt(row['Total']?.replace(/,/g, '') || '0', 10),
                tuntas: parseInt(row['Tuntas pada Layanan CC 165']?.replace(/,/g, '') || '0', 10),
                persenTuntas: normalizePercentDisplay(row['% Tuntas pada Layanan CC 165'] || ''),
                disposisi: parseInt((row['Tidak Tuntas pada Layanan CC 165'] || row['Disposisi Kantor Cabang'] || '0').replace(/,/g, ''), 10),
                persenDisposisi: normalizePercentDisplay(row['% Tidak Tuntas pada Layanan CC 165'] || row['% Disposisi'] || ''),
                kategoriLainnya: otherKey ? parseInt(String(row[otherKey] || '0').replace(/,/g, ''), 10) : 0,
              };
            });
          resolve(dataRows.length > 0 ? dataRows : DEFAULT_TRAFFIC_CALL_DATA);
        },
        error: (error: any) => {
          reject(error);
        }
      });
    });
  } catch (err) {
    console.warn('CSV traffic call fetch failed, using default fallback:', err);
    return DEFAULT_TRAFFIC_CALL_DATA;
  }
}

function parseCategoryRows(rawRows: string[][]): CategoryBreakdownData | null {
  let currentCategory: 'informasi' | 'pengaduan' | 'permintaan' | '' = '';
  const totals = {
    informasi: 1280958,
    permintaan: 172135,
    pengaduan: 14129,
    total: 1467222
  };

  const result: CategoryBreakdownData = {
    informasi: [],
    pengaduan: [],
    permintaan: [],
    totals
  };

  for (const row of rawRows) {
    if (!row || row.length < 2) continue;
    const col0 = (row[0] || '').trim();
    const col1 = (row[1] || '').trim();
    const col2 = (row[2] || '').trim();

    if (!col0 && !col1) continue;

    const lowerCol0 = col0.toLowerCase();
    const lowerCol1 = col1.toLowerCase();

    if (lowerCol0 === 'informasi' && (lowerCol1 === 'jumlah' || lowerCol1 === '%' || col2 === '%')) {
      currentCategory = 'informasi';
      continue;
    }
    if (lowerCol0 === 'pengaduan' && (lowerCol1 === 'jumlah' || lowerCol1 === '%' || col2 === '%')) {
      currentCategory = 'pengaduan';
      continue;
    }
    if (lowerCol0 === 'permintaan' && (lowerCol1 === 'jumlah' || lowerCol1 === '%' || col2 === '%')) {
      currentCategory = 'permintaan';
      continue;
    }

    // Capture summary/total row inside category table to keep category totals synced with sheet
    if (lowerCol0 === 'jumlah' || lowerCol0 === 'total') {
      if (currentCategory && col1) {
        const parsedCatTotal = parseInt(col1.replace(/[^\d]/g, '') || '0', 10);
        if (parsedCatTotal > 0) {
          totals[currentCategory] = parsedCatTotal;
        }
      }
      continue;
    }

    if (currentCategory && col0) {
      const jumlah = parseInt(col1.replace(/[^\d]/g, '') || '0', 10);
      const rawPct = parseFloat(col2.replace('%', '').replace(',', '.'));
      const catTotal = totals[currentCategory] || 1;
      const calcPersenVal = !isNaN(rawPct) && rawPct > 0
        ? Number(rawPct.toFixed(2))
        : Number(((jumlah / catTotal) * 100).toFixed(2));
      const persenFormatted = calcPersenVal.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%';
      result[currentCategory].push({
        topik: col0,
        jumlah,
        persen: persenFormatted,
        persenVal: calcPersenVal
      });
    }
  }

  if (result.informasi.length === 0 && result.pengaduan.length === 0 && result.permintaan.length === 0) {
    return null;
  }

  // Recalculate percentages if needed based on final category totals
  (['informasi', 'pengaduan', 'permintaan'] as const).forEach((catKey) => {
    const catTotal = totals[catKey] || 1;
    result[catKey] = result[catKey].map((item) => {
      const calcPersenVal = item.persenVal > 0
        ? item.persenVal
        : Number(((item.jumlah / catTotal) * 100).toFixed(2));
      const persenFormatted = calcPersenVal.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%';
      return {
        ...item,
        persen: persenFormatted,
        persenVal: calcPersenVal
      };
    });
  });

  totals.total = totals.informasi + totals.permintaan + totals.pengaduan;
  result.totals = totals;
  return result;
}

// Fetch Category Breakdown Dataset (Informasi, Pengaduan, Permintaan) from sheet "topik voice"
export async function fetchCategoryBreakdown(): Promise<CategoryBreakdownData> {
  try {
    const res = await fetch(`${GVIZ_URL_TOPIK_VOICE}&_cb=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const text = await res.text();
      const match = text.match(/google\.visualization\.Query\.setResponse\((.*)\);?/s);
      if (match && match[1]) {
        const json = JSON.parse(match[1]);
        const rows = json.table?.rows || [];
        const rawRows: string[][] = rows.map((r: any) => {
          const c = r.c || [];
          return [
            getCellStr(c[0]),
            getCellStr(c[1]),
            getCellStr(c[2]),
          ];
        });
        const parsedGviz = parseCategoryRows(rawRows);
        if (parsedGviz) return parsedGviz;
      }
    }
  } catch (err) {
    console.warn('GViz topik voice fetch failed, trying CSV fallback:', err);
  }

  try {
    const res = await fetch(CSV_URL_CATEGORY, { cache: 'no-store' });
    if (!res.ok) return DEFAULT_CATEGORY_DATA;

    const csvText = await res.text();
    const parsed = Papa.parse<string[]>(csvText, { skipEmptyLines: true });
    const parsedCsv = parseCategoryRows(parsed.data);
    return parsedCsv || DEFAULT_CATEGORY_DATA;
  } catch (error) {
    console.warn("Could not fetch category breakdown from Google Sheets, using fallback:", error);
    return DEFAULT_CATEGORY_DATA;
  }
}

function parseRegionalRows(rawRows: string[][]): RegionalData | null {
  const branches: BranchOfficeData[] = [];
  const regionMap = new Map<string, RegionalSummaryItem>();
  const provinceMap = new Map<string, number>();
  const totals = {
    januari: 0,
    februari: 0,
    maret: 0,
    april: 0,
    mei: 0,
    juni: 0,
    juli: 0,
    agustus: 0,
    september: 0,
    oktober: 0,
    november: 0,
    desember: 0,
    total: 0
  };

  const parseNum = (val: string) => parseInt((val || '0').replace(/[^0-9-]/g, ''), 10) || 0;

  for (let i = 0; i < rawRows.length; i++) {
    const row = rawRows[i];
    if (!row || row.length < 4) continue;

    const kc = (row[0] || '').trim();
    const kw = (row[1] || '').trim();
    const prov = (row[2] || '').trim();

    if (!kw || !kw.toLowerCase().includes('kedeputian wilayah') || !kc || kc.toLowerCase() === 'kantor cabang') {
      continue;
    }

    const jan = parseNum(row[3]);
    const feb = parseNum(row[4]);
    const mar = parseNum(row[5]);
    const apr = parseNum(row[6]);
    const may = parseNum(row[7]);
    const jun = parseNum(row[8]);
    const jul = parseNum(row[9]);
    const aug = parseNum(row[10]);
    const sep = parseNum(row[11]);
    const oct = parseNum(row[12]);
    const nov = parseNum(row[13]);
    const dec = parseNum(row[14]);
    const branchTotal = jan + feb + mar + apr + may + jun + jul + aug + sep + oct + nov + dec;

    const branchObj: BranchOfficeData = {
      kantorCabang: kc,
      kedeputianWilayah: kw,
      provinsi: prov,
      januari: jan,
      februari: feb,
      maret: mar,
      april: apr,
      mei: may,
      juni: jun,
      juli: jul,
      agustus: aug,
      september: sep,
      oktober: oct,
      november: nov,
      desember: dec,
      total: branchTotal
    };

    branches.push(branchObj);

    totals.januari += jan;
    totals.februari += feb;
    totals.maret += mar;
    totals.april += apr;
    totals.mei += may;
    totals.juni += jun;
    totals.juli += jul;
    totals.agustus += aug;
    totals.september += sep;
    totals.oktober += oct;
    totals.november += nov;
    totals.desember += dec;
    totals.total += branchTotal;

    if (!regionMap.has(kw)) {
      const romanId = kw.replace(/kedeputian wilayah/i, '').trim();
      regionMap.set(kw, {
        kedeputianWilayah: kw,
        romanId,
        provinces: [],
        branchCount: 0,
        januari: 0,
        februari: 0,
        maret: 0,
        april: 0,
        mei: 0,
        juni: 0,
        juli: 0,
        agustus: 0,
        september: 0,
        oktober: 0,
        november: 0,
        desember: 0,
        total: 0,
        percentage: 0,
        branches: []
      });
    }

    const reg = regionMap.get(kw)!;
    reg.branches.push(branchObj);
    reg.branchCount += 1;
    if (prov && !reg.provinces.includes(prov)) {
      reg.provinces.push(prov);
    }
    reg.januari += jan;
    reg.februari += feb;
    reg.maret += mar;
    reg.april += apr;
    reg.mei += may;
    reg.juni += jun;
    reg.juli += jul;
    reg.agustus += aug;
    reg.september += sep;
    reg.oktober += oct;
    reg.november += nov;
    reg.desember = (reg.desember || 0) + dec;
    reg.total += branchTotal;

    if (prov) {
      provinceMap.set(prov, (provinceMap.get(prov) || 0) + branchTotal);
    }
  }

  if (branches.length === 0) return null;

  const regions = Array.from(regionMap.values()).map(r => ({
    ...r,
    percentage: totals.total > 0 ? (r.total / totals.total) * 100 : 0
  }));

  const provinces = Array.from(provinceMap.entries())
    .map(([name, total]) => ({
      name,
      total,
      region: branches.find(b => b.provinsi === name)?.kedeputianWilayah || ''
    }))
    .sort((a, b) => b.total - a.total);

  return {
    regions,
    branches,
    provinces,
    totals
  };
}

// Fetch Regional Breakdown Dataset (Data Pemanfaatan Per KC)
export async function fetchRegionalData(): Promise<RegionalData> {
  const emptyResult: RegionalData = {
    regions: [],
    branches: [],
    provinces: [],
    totals: { januari: 0, februari: 0, maret: 0, april: 0, mei: 0, juni: 0, juli: 0, agustus: 0, september: 0, oktober: 0, november: 0, desember: 0, total: 0 }
  };

  try {
    const res = await fetch(`${GVIZ_URL_REGIONAL}&_cb=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const text = await res.text();
      const match = text.match(/google\.visualization\.Query\.setResponse\((.*)\);?/s);
      if (match && match[1]) {
        const json = JSON.parse(match[1]);
        const rows = json.table?.rows || [];
        const rawRows: string[][] = rows.map((r: any) => {
          const c = r.c || [];
          return Array.from({ length: 15 }, (_, idx) => getCellStr(c[idx]));
        });
        const parsedGviz = parseRegionalRows(rawRows);
        if (parsedGviz) return parsedGviz;
      }
    }
  } catch (err) {
    console.warn('GViz Data Pemanfaatan Per KC fetch failed, trying CSV fallback:', err);
  }

  try {
    const res = await fetch(`${CSV_URL_REGIONAL}&_cb=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Gagal mengambil data wilayah dari Google Sheets');

    const csvText = await res.text();
    const parsed = Papa.parse<string[]>(csvText, { skipEmptyLines: true });
    return parseRegionalRows(parsed.data) || emptyResult;
  } catch (error) {
    console.warn('Could not fetch regional data from Google Sheets:', error);
    return emptyResult;
  }
}

export const ROMAN_NUMERALS: Record<string, number> = {
  'I': 1,
  'II': 2,
  'III': 3,
  'IV': 4,
  'V': 5,
  'VI': 6,
  'VII': 7,
  'VIII': 8,
  'IX': 9,
  'X': 10,
  'XI': 11,
  'XII': 12,
};

export function getKedeputianWilayahIndex(name: string): number {
  if (!name) return 999;
  const match = name.toUpperCase().match(/\b(XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\b/);
  if (match && ROMAN_NUMERALS[match[1]]) {
    return ROMAN_NUMERALS[match[1]];
  }
  return 999;
}

const SEGMENT_KEYS = ['PBI APBN', 'PBI APBD', 'PBPU', 'PPU PN', 'PPU', 'BP', 'Belum Terdaftar'] as const;
const SEGMENT_MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'] as const;

function parseSegmentRows(rawRows: string[][]): ParticipantSegmentData | null {
  const parseNum = (val: string) => parseInt((val || '0').replace(/[^0-9-]/g, ''), 10) || 0;

  // Detect active month count (up to 12: Januari..Desember) from TOTAL row or first regional row
  const refRow =
    rawRows.find((r) => (r[0] || '').trim().toUpperCase() === 'TOTAL') ||
    rawRows.find((r) => {
      const c0 = (r[0] || '').trim();
      const idx = getKedeputianWilayahIndex(c0);
      return c0.toUpperCase().startsWith('KEDEPUTIAN WILAYAH') && idx >= 1 && idx <= 12;
    });

  if (!refRow) return null;

  let activeMonthsCount = 0;
  for (let m = 0; m < SEGMENT_MONTHS.length; m++) {
    const startCol = 1 + m * 8;
    const blockHasData = Array.from({ length: 8 }, (_, offset) => parseNum(refRow[startCol + offset] || '')).some((v) => v > 0);
    if (blockHasData) {
      activeMonthsCount = m + 1;
    }
  }
  if (activeMonthsCount === 0) activeMonthsCount = 11;

  const activeMonths = SEGMENT_MONTHS.slice(0, activeMonthsCount);

  const segmentMonthlyTotals: Record<string, {
    januari: number;
    februari: number;
    maret: number;
    april: number;
    mei: number;
    juni: number;
    juli: number;
    agustus: number;
    september: number;
    oktober: number;
    november: number;
    desember: number;
  }> = {};

  SEGMENT_KEYS.forEach((k) => {
    segmentMonthlyTotals[k] = {
      januari: 0,
      februari: 0,
      maret: 0,
      april: 0,
      mei: 0,
      juni: 0,
      juli: 0,
      agustus: 0,
      september: 0,
      oktober: 0,
      november: 0,
      desember: 0
    };
  });

  const monthlySummaries: MonthlySegmentSummary[] = activeMonths.map((m) => ({
    bulan: m,
    'PBI APBN': 0,
    'PBI APBD': 0,
    'PBPU': 0,
    'PPU PN': 0,
    'PPU': 0,
    'BP': 0,
    'Belum Terdaftar': 0,
    total: 0
  }));

  const regionalSegments: RegionalSegmentItem[] = [];
  let grandTotal = 0;

  for (const row of rawRows) {
    if (!row || row.length < 20) continue;
    const col0 = (row[0] || '').trim();

    const romanIndex = getKedeputianWilayahIndex(col0);
    if (col0.toUpperCase().startsWith('KEDEPUTIAN WILAYAH') && !col0.toUpperCase().includes('JANUARI') && romanIndex >= 1 && romanIndex <= 12) {
      const romanId = col0.replace(/KEDEPUTIAN WILAYAH/i, '').trim();
      const regItem: RegionalSegmentItem = {
        kedeputianWilayah: col0,
        romanId: romanId || `Wilayah ${romanIndex}`,
        'PBI APBN': 0,
        'PBI APBD': 0,
        'PBPU': 0,
        'PPU PN': 0,
        'PPU': 0,
        'BP': 0,
        'Belum Terdaftar': 0,
        total: 0,
        percentage: 0
      };

      for (let m = 0; m < activeMonthsCount; m++) {
        const startCol = 1 + m * 8;
        for (let s = 0; s < 7; s++) {
          const segName = SEGMENT_KEYS[s];
          const val = parseNum(row[startCol + s] || '');
          (regItem as any)[segName] += val;
          regItem.total += val;
        }
      }
      regionalSegments.push(regItem);
    }

    if (col0.toUpperCase() === 'TOTAL') {
      grandTotal = 0;
      for (let m = 0; m < activeMonthsCount; m++) {
        const startCol = 1 + m * 8;
        const monthKey = activeMonths[m].toLowerCase() as keyof typeof segmentMonthlyTotals['PBPU'];
        let mTotal = 0;

        for (let s = 0; s < 7; s++) {
          const segName = SEGMENT_KEYS[s];
          const val = parseNum(row[startCol + s] || '');
          segmentMonthlyTotals[segName][monthKey] = val;
          (monthlySummaries[m] as any)[segName] = val;
          mTotal += val;
        }
        monthlySummaries[m].total = mTotal;
        grandTotal += mTotal;
      }
    }
  }

  if (regionalSegments.length === 0 && grandTotal === 0) return null;

  // Fallback if TOTAL row wasn't found in rawRows
  if (grandTotal === 0 && regionalSegments.length > 0) {
    grandTotal = regionalSegments.reduce((sum, r) => sum + r.total, 0);
  }

  regionalSegments.sort((a, b) => getKedeputianWilayahIndex(a.kedeputianWilayah) - getKedeputianWilayahIndex(b.kedeputianWilayah));

  regionalSegments.forEach((r) => {
    r.percentage = grandTotal > 0 ? (r.total / grandTotal) * 100 : 0;
  });

  const segments: SegmentItem[] = SEGMENT_KEYS.map((key) => {
    const meta = SEGMENT_METADATA[key] || {
      fullName: key,
      description: '',
      color: '#3b82f6'
    };
    const monthly = segmentMonthlyTotals[key];
    const total =
      monthly.januari +
      monthly.februari +
      monthly.maret +
      monthly.april +
      monthly.mei +
      monthly.juni +
      monthly.juli +
      monthly.agustus +
      monthly.september +
      monthly.oktober +
      monthly.november +
      (monthly.desember || 0);
    const percentage = grandTotal > 0 ? (total / grandTotal) * 100 : 0;

    return {
      segmentName: key,
      fullName: meta.fullName,
      description: meta.description,
      color: meta.color,
      total,
      percentage,
      monthly
    };
  }).sort((a, b) => b.total - a.total);

  return {
    segments,
    monthlyData: monthlySummaries,
    regionalSegments,
    grandTotal
  };
}

// Fetch Participant Segment Dataset (Data Pemanfaatan Per Segmen)
export async function fetchParticipantSegmentData(): Promise<ParticipantSegmentData> {
  try {
    const res = await fetch(`${GVIZ_URL_SEGMENT}&_cb=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const text = await res.text();
      const match = text.match(/google\.visualization\.Query\.setResponse\((.*)\);?/s);
      if (match && match[1]) {
        const json = JSON.parse(match[1]);
        const rows = json.table?.rows || [];
        const rawRows: string[][] = rows.map((r: any) => {
          const c = r.c || [];
          return c.map((cell: any) => getCellStr(cell));
        });
        const parsedGviz = parseSegmentRows(rawRows);
        if (parsedGviz) return parsedGviz;
      }
    }
  } catch (err) {
    console.warn('GViz Data Pemanfaatan Per Segmen fetch failed, trying CSV fallback:', err);
  }

  try {
    const res = await fetch(`${CSV_URL_SEGMENT}&_cb=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Gagal mengambil data segmen peserta dari Google Sheets');

    const csvText = await res.text();
    const parsed = Papa.parse<string[]>(csvText, { skipEmptyLines: true });
    const parsedCsv = parseSegmentRows(parsed.data);
    if (parsedCsv) return parsedCsv;
    throw new Error('Data segmen kosong');
  } catch (error) {
    console.warn('Could not fetch participant segment data from Google Sheets:', error);
    // Fallback based on actual sheet "Data Pemanfaatan Per Segmen" up to November 2026
    return {
      segments: [
        {
          segmentName: 'PBPU',
          fullName: SEGMENT_METADATA['PBPU'].fullName,
          description: SEGMENT_METADATA['PBPU'].description,
          color: SEGMENT_METADATA['PBPU'].color,
          total: 476801,
          percentage: 36.90,
          monthly: { januari: 58915, februari: 55600, maret: 40684, april: 42624, mei: 39005, juni: 40449, juli: 39652, agustus: 36308, september: 38038, oktober: 45908, november: 39618 }
        },
        {
          segmentName: 'PPU',
          fullName: SEGMENT_METADATA['PPU'].fullName,
          description: SEGMENT_METADATA['PPU'].description,
          color: SEGMENT_METADATA['PPU'].color,
          total: 332940,
          percentage: 25.77,
          monthly: { januari: 40034, februari: 33644, maret: 28158, april: 30428, mei: 29379, juni: 30225, juli: 27285, agustus: 26933, september: 27933, oktober: 31533, november: 27388 }
        },
        {
          segmentName: 'PBI APBN',
          fullName: SEGMENT_METADATA['PBI APBN'].fullName,
          description: SEGMENT_METADATA['PBI APBN'].description,
          color: SEGMENT_METADATA['PBI APBN'].color,
          total: 209625,
          percentage: 16.22,
          monthly: { januari: 22407, februari: 37876, maret: 17278, april: 19160, mei: 19078, juni: 17886, juli: 14169, agustus: 13377, september: 13709, oktober: 17252, november: 17433 }
        },
        {
          segmentName: 'PBI APBD',
          fullName: SEGMENT_METADATA['PBI APBD'].fullName,
          description: SEGMENT_METADATA['PBI APBD'].description,
          color: SEGMENT_METADATA['PBI APBD'].color,
          total: 150624,
          percentage: 11.66,
          monthly: { januari: 20432, februari: 16524, maret: 11599, april: 13877, mei: 12988, juni: 11526, juli: 12215, agustus: 11493, september: 11950, oktober: 15803, november: 12217 }
        },
        {
          segmentName: 'PPU PN',
          fullName: SEGMENT_METADATA['PPU PN'].fullName,
          description: SEGMENT_METADATA['PPU PN'].description,
          color: SEGMENT_METADATA['PPU PN'].color,
          total: 82757,
          percentage: 6.40,
          monthly: { januari: 13906, februari: 11048, maret: 6699, april: 7716, mei: 6938, juni: 6812, juli: 6175, agustus: 5671, september: 5541, oktober: 6668, november: 5583 }
        },
        {
          segmentName: 'BP',
          fullName: SEGMENT_METADATA['BP'].fullName,
          description: SEGMENT_METADATA['BP'].description,
          color: SEGMENT_METADATA['BP'].color,
          total: 23843,
          percentage: 1.85,
          monthly: { januari: 2163, februari: 1748, maret: 1909, april: 2267, mei: 2177, juni: 2494, juli: 2076, agustus: 2125, september: 2215, oktober: 2467, november: 2202 }
        },
        {
          segmentName: 'Belum Terdaftar',
          fullName: SEGMENT_METADATA['Belum Terdaftar'].fullName,
          description: SEGMENT_METADATA['Belum Terdaftar'].description,
          color: SEGMENT_METADATA['Belum Terdaftar'].color,
          total: 15535,
          percentage: 1.20,
          monthly: { januari: 2392, februari: 1985, maret: 1199, april: 1426, mei: 1470, juni: 716, juli: 1419, agustus: 1200, september: 1135, oktober: 1287, november: 1306 }
        }
      ],
      monthlyData: [
        { bulan: 'Januari', 'PBI APBN': 22407, 'PBI APBD': 20432, 'PBPU': 58915, 'PPU PN': 13906, 'PPU': 40034, 'BP': 2163, 'Belum Terdaftar': 2392, total: 160249 },
        { bulan: 'Februari', 'PBI APBN': 37876, 'PBI APBD': 16524, 'PBPU': 55600, 'PPU PN': 11048, 'PPU': 33644, 'BP': 1748, 'Belum Terdaftar': 1985, total: 158425 },
        { bulan: 'Maret', 'PBI APBN': 17278, 'PBI APBD': 11599, 'PBPU': 40684, 'PPU PN': 6699, 'PPU': 28158, 'BP': 1909, 'Belum Terdaftar': 1199, total: 107526 },
        { bulan: 'April', 'PBI APBN': 19160, 'PBI APBD': 13877, 'PBPU': 42624, 'PPU PN': 7716, 'PPU': 30428, 'BP': 2267, 'Belum Terdaftar': 1426, total: 117498 },
        { bulan: 'Mei', 'PBI APBN': 19078, 'PBI APBD': 12988, 'PBPU': 39005, 'PPU PN': 6938, 'PPU': 29379, 'BP': 2177, 'Belum Terdaftar': 1470, total: 111035 },
        { bulan: 'Juni', 'PBI APBN': 17886, 'PBI APBD': 11526, 'PBPU': 40449, 'PPU PN': 6812, 'PPU': 30225, 'BP': 2494, 'Belum Terdaftar': 716, total: 110108 },
        { bulan: 'Juli', 'PBI APBN': 14169, 'PBI APBD': 12215, 'PBPU': 39652, 'PPU PN': 6175, 'PPU': 27285, 'BP': 2076, 'Belum Terdaftar': 1419, total: 102991 },
        { bulan: 'Agustus', 'PBI APBN': 13377, 'PBI APBD': 11493, 'PBPU': 36308, 'PPU PN': 5671, 'PPU': 26933, 'BP': 2125, 'Belum Terdaftar': 1200, total: 97107 },
        { bulan: 'September', 'PBI APBN': 13709, 'PBI APBD': 11950, 'PBPU': 38038, 'PPU PN': 5541, 'PPU': 27933, 'BP': 2215, 'Belum Terdaftar': 1135, total: 100521 },
        { bulan: 'Oktober', 'PBI APBN': 17252, 'PBI APBD': 15803, 'PBPU': 45908, 'PPU PN': 6668, 'PPU': 31533, 'BP': 2467, 'Belum Terdaftar': 1287, total: 120918 },
        { bulan: 'November', 'PBI APBN': 17433, 'PBI APBD': 12217, 'PBPU': 39618, 'PPU PN': 5583, 'PPU': 27388, 'BP': 2202, 'Belum Terdaftar': 1306, total: 105747 }
      ],
      regionalSegments: [
        { kedeputianWilayah: 'KEDEPUTIAN WILAYAH I', romanId: 'I', 'PBI APBN': 7287, 'PBI APBD': 6611, 'PBPU': 16191, 'PPU PN': 4827, 'PPU': 9596, 'BP': 1223, 'Belum Terdaftar': 1151, total: 46886, percentage: 3.63 },
        { kedeputianWilayah: 'KEDEPUTIAN WILAYAH II', romanId: 'II', 'PBI APBN': 10107, 'PBI APBD': 7665, 'PBPU': 24010, 'PPU PN': 5098, 'PPU': 15612, 'BP': 1080, 'Belum Terdaftar': 920, total: 64492, percentage: 4.99 },
        { kedeputianWilayah: 'KEDEPUTIAN WILAYAH III', romanId: 'III', 'PBI APBN': 17261, 'PBI APBD': 9323, 'PBPU': 22526, 'PPU PN': 6002, 'PPU': 11635, 'BP': 1385, 'Belum Terdaftar': 302, total: 68434, percentage: 5.30 },
        { kedeputianWilayah: 'KEDEPUTIAN WILAYAH IV', romanId: 'IV', 'PBI APBN': 34449, 'PBI APBD': 39823, 'PBPU': 100271, 'PPU PN': 14971, 'PPU': 92194, 'BP': 5060, 'Belum Terdaftar': 1946, total: 288714, percentage: 22.34 },
        { kedeputianWilayah: 'KEDEPUTIAN WILAYAH V', romanId: 'V', 'PBI APBN': 57188, 'PBI APBD': 38628, 'PBPU': 142977, 'PPU PN': 17001, 'PPU': 96287, 'BP': 5791, 'Belum Terdaftar': 1066, total: 358938, percentage: 27.78 },
        { kedeputianWilayah: 'KEDEPUTIAN WILAYAH VI', romanId: 'VI', 'PBI APBN': 40212, 'PBI APBD': 16668, 'PBPU': 86048, 'PPU PN': 14069, 'PPU': 47594, 'BP': 4081, 'Belum Terdaftar': 9545, total: 218217, percentage: 16.89 },
        { kedeputianWilayah: 'KEDEPUTIAN WILAYAH VII', romanId: 'VII', 'PBI APBN': 26902, 'PBI APBD': 18029, 'PBPU': 47100, 'PPU PN': 7859, 'PPU': 30815, 'BP': 2778, 'Belum Terdaftar': 333, total: 133816, percentage: 10.36 },
        { kedeputianWilayah: 'KEDEPUTIAN WILAYAH VIII', romanId: 'VIII', 'PBI APBN': 4633, 'PBI APBD': 4953, 'PBPU': 8947, 'PPU PN': 2741, 'PPU': 8959, 'BP': 435, 'Belum Terdaftar': 54, total: 30722, percentage: 2.38 },
        { kedeputianWilayah: 'KEDEPUTIAN WILAYAH IX', romanId: 'IX', 'PBI APBN': 5118, 'PBI APBD': 4066, 'PBPU': 10481, 'PPU PN': 3974, 'PPU': 5961, 'BP': 955, 'Belum Terdaftar': 72, total: 30627, percentage: 2.37 },
        { kedeputianWilayah: 'KEDEPUTIAN WILAYAH X', romanId: 'X', 'PBI APBN': 1916, 'PBI APBD': 1666, 'PBPU': 5275, 'PPU PN': 2458, 'PPU': 3749, 'BP': 330, 'Belum Terdaftar': 24, total: 15418, percentage: 1.19 },
        { kedeputianWilayah: 'KEDEPUTIAN WILAYAH XI', romanId: 'XI', 'PBI APBN': 3507, 'PBI APBD': 2935, 'PBPU': 11606, 'PPU PN': 2756, 'PPU': 9541, 'BP': 611, 'Belum Terdaftar': 105, total: 31061, percentage: 2.40 },
        { kedeputianWilayah: 'KEDEPUTIAN WILAYAH XII', romanId: 'XII', 'PBI APBN': 1045, 'PBI APBD': 257, 'PBPU': 1369, 'PPU PN': 1001, 'PPU': 997, 'BP': 114, 'Belum Terdaftar': 17, total: 4800, percentage: 0.37 }
      ],
      grandTotal: 1292125
    };
  }
}

export const DEFAULT_SATISFACTION_SURVEY_DATA: SatisfactionSurveyData = {
  monthly: [
    {
      bulan: 'Januari 2026',
      kecepatanPuas: 7968,
      kecepatanTidakPuas: 466,
      persenKecepatan: '94,47%',
      persenKecepatanVal: 94.47,
      keramahanPuas: 7889,
      keramahanTidakPuas: 545,
      persenKeramahan: '93,54%',
      persenKeramahanVal: 93.54,
      kebutuhanPuas: 7359,
      kebutuhanTidakPuas: 1075,
      persenKebutuhan: '87,25%',
      persenKebutuhanVal: 87.25,
      totalSurvei: 8434,
    },
    {
      bulan: 'Februari 2026',
      kecepatanPuas: 8140,
      kecepatanTidakPuas: 557,
      persenKecepatan: '93,60%',
      persenKecepatanVal: 93.60,
      keramahanPuas: 7960,
      keramahanTidakPuas: 737,
      persenKeramahan: '91,53%',
      persenKeramahanVal: 91.53,
      kebutuhanPuas: 7504,
      kebutuhanTidakPuas: 1193,
      persenKebutuhan: '86,28%',
      persenKebutuhanVal: 86.28,
      totalSurvei: 8697,
    },
    {
      bulan: 'Maret 2026',
      kecepatanPuas: 5568,
      kecepatanTidakPuas: 320,
      persenKecepatan: '94,57%',
      persenKecepatanVal: 94.57,
      keramahanPuas: 5579,
      keramahanTidakPuas: 309,
      persenKeramahan: '94,75%',
      persenKeramahanVal: 94.75,
      kebutuhanPuas: 5248,
      kebutuhanTidakPuas: 640,
      persenKebutuhan: '89,13%',
      persenKebutuhanVal: 89.13,
      totalSurvei: 5888,
    },
    {
      bulan: 'April 2026',
      kecepatanPuas: 7085,
      kecepatanTidakPuas: 380,
      persenKecepatan: '94,91%',
      persenKecepatanVal: 94.91,
      keramahanPuas: 7046,
      keramahanTidakPuas: 419,
      persenKeramahan: '94,39%',
      persenKeramahanVal: 94.39,
      kebutuhanPuas: 6600,
      kebutuhanTidakPuas: 865,
      persenKebutuhan: '88,41%',
      persenKebutuhanVal: 88.41,
      totalSurvei: 7465,
    },
    {
      bulan: 'Mei 2026',
      kecepatanPuas: 6512,
      kecepatanTidakPuas: 399,
      persenKecepatan: '94,23%',
      persenKecepatanVal: 94.23,
      keramahanPuas: 6480,
      keramahanTidakPuas: 431,
      persenKeramahan: '93,76%',
      persenKeramahanVal: 93.76,
      kebutuhanPuas: 6007,
      kebutuhanTidakPuas: 904,
      persenKebutuhan: '86,92%',
      persenKebutuhanVal: 86.92,
      totalSurvei: 6911,
    },
    {
      bulan: 'Juni 2026',
      kecepatanPuas: 6418,
      kecepatanTidakPuas: 377,
      persenKecepatan: '94,45%',
      persenKecepatanVal: 94.45,
      keramahanPuas: 6377,
      keramahanTidakPuas: 418,
      persenKeramahan: '93,85%',
      persenKeramahanVal: 93.85,
      kebutuhanPuas: 5970,
      kebutuhanTidakPuas: 825,
      persenKebutuhan: '87,86%',
      persenKebutuhanVal: 87.86,
      totalSurvei: 6795,
    },
    {
      bulan: 'Juli 2026',
      kecepatanPuas: 6317,
      kecepatanTidakPuas: 357,
      persenKecepatan: '94,65%',
      persenKecepatanVal: 94.65,
      keramahanPuas: 6270,
      keramahanTidakPuas: 404,
      persenKeramahan: '93,95%',
      persenKeramahanVal: 93.95,
      kebutuhanPuas: 5857,
      kebutuhanTidakPuas: 817,
      persenKebutuhan: '87,76%',
      persenKebutuhanVal: 87.76,
      totalSurvei: 6674,
    },
    {
      bulan: 'Agustus 2026',
      kecepatanPuas: 6139,
      kecepatanTidakPuas: 359,
      persenKecepatan: '94,48%',
      persenKecepatanVal: 94.48,
      keramahanPuas: 6102,
      keramahanTidakPuas: 396,
      persenKeramahan: '93,91%',
      persenKeramahanVal: 93.91,
      kebutuhanPuas: 5726,
      kebutuhanTidakPuas: 772,
      persenKebutuhan: '88,12%',
      persenKebutuhanVal: 88.12,
      totalSurvei: 6498,
    },
    {
      bulan: 'September 2026',
      kecepatanPuas: 5921,
      kecepatanTidakPuas: 371,
      persenKecepatan: '94,10%',
      persenKecepatanVal: 94.10,
      keramahanPuas: 5905,
      keramahanTidakPuas: 387,
      persenKeramahan: '93,85%',
      persenKeramahanVal: 93.85,
      kebutuhanPuas: 5477,
      kebutuhanTidakPuas: 815,
      persenKebutuhan: '87,05%',
      persenKebutuhanVal: 87.05,
      totalSurvei: 6292,
    },
    {
      bulan: 'Oktober 2026',
      kecepatanPuas: 6080,
      kecepatanTidakPuas: 401,
      persenKecepatan: '93,81%',
      persenKecepatanVal: 93.81,
      keramahanPuas: 6026,
      keramahanTidakPuas: 455,
      persenKeramahan: '92,98%',
      persenKeramahanVal: 92.98,
      kebutuhanPuas: 5605,
      kebutuhanTidakPuas: 876,
      persenKebutuhan: '86,48%',
      persenKebutuhanVal: 86.48,
      totalSurvei: 6481,
    },
  ],
  summary: {
    bulan: 'Total/Rata-Rata',
    kecepatanPuas: 66148,
    kecepatanTidakPuas: 3987,
    persenKecepatan: '94,32%',
    persenKecepatanVal: 94.32,
    keramahanPuas: 65634,
    keramahanTidakPuas: 4501,
    persenKeramahan: '93,58%',
    persenKeramahanVal: 93.58,
    kebutuhanPuas: 61353,
    kebutuhanTidakPuas: 8782,
    persenKebutuhan: '87,48%',
    persenKebutuhanVal: 87.48,
    totalSurvei: 70135,
  }
};

function parseSurveyRows(rawRows: string[][]): SatisfactionSurveyData | null {
  const monthly: SatisfactionSurveyRow[] = [];
  let summary: SatisfactionSurveyRow | null = null;

  const parseNumber = (val: string) => parseInt((val || '0').replace(/[^0-9-]/g, ''), 10) || 0;
  const parsePct = (val: string, puas: number, total: number) => {
    const cleaned = (val || '').replace('%', '').replace(',', '.').trim();
    const num = parseFloat(cleaned);
    const finalVal = !isNaN(num) && num > 0 ? Number(num.toFixed(2)) : (total > 0 ? Number(((puas / total) * 100).toFixed(2)) : 0);
    const formatted = finalVal.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%';
    return { val: finalVal, formatted };
  };

  for (const row of rawRows) {
    if (!row || row.length < 11) continue;
    const col0 = (row[0] || '').replace(/\s+/g, ' ').trim();
    if (!col0 || col0.toLowerCase() === 'bulan') continue;

    const kecepatanPuas = parseNumber(row[1]);
    const kecepatanTidakPuas = parseNumber(row[2]);
    const keramahanPuas = parseNumber(row[4]);
    const keramahanTidakPuas = parseNumber(row[5]);
    const kebutuhanPuas = parseNumber(row[7]);
    const kebutuhanTidakPuas = parseNumber(row[8]);
    const totalSurvei = parseNumber(row[10]) || (kecepatanPuas + kecepatanTidakPuas);

    if (totalSurvei === 0 && kecepatanPuas === 0) continue;

    const kecPct = parsePct(row[3], kecepatanPuas, totalSurvei);
    const kerPct = parsePct(row[6], keramahanPuas, totalSurvei);
    const kebPct = parsePct(row[9], kebutuhanPuas, totalSurvei);

    const item: SatisfactionSurveyRow = {
      bulan: col0,
      kecepatanPuas,
      kecepatanTidakPuas,
      persenKecepatan: kecPct.formatted,
      persenKecepatanVal: kecPct.val,
      keramahanPuas,
      keramahanTidakPuas,
      persenKeramahan: kerPct.formatted,
      persenKeramahanVal: kerPct.val,
      kebutuhanPuas,
      kebutuhanTidakPuas,
      persenKebutuhan: kebPct.formatted,
      persenKebutuhanVal: kebPct.val,
      totalSurvei,
    };

    if (col0.toLowerCase().includes('total') || col0.toLowerCase().includes('rata')) {
      summary = item;
    } else {
      monthly.push(item);
    }
  }

  if (monthly.length === 0) {
    return null;
  }

  if (!summary) {
    const kecepatanPuas = monthly.reduce((acc, r) => acc + r.kecepatanPuas, 0);
    const kecepatanTidakPuas = monthly.reduce((acc, r) => acc + r.kecepatanTidakPuas, 0);
    const keramahanPuas = monthly.reduce((acc, r) => acc + r.keramahanPuas, 0);
    const keramahanTidakPuas = monthly.reduce((acc, r) => acc + r.keramahanTidakPuas, 0);
    const kebutuhanPuas = monthly.reduce((acc, r) => acc + r.kebutuhanPuas, 0);
    const kebutuhanTidakPuas = monthly.reduce((acc, r) => acc + r.kebutuhanTidakPuas, 0);
    const totalSurvei = monthly.reduce((acc, r) => acc + r.totalSurvei, 0);
    const kecPct = parsePct('', kecepatanPuas, totalSurvei);
    const kerPct = parsePct('', keramahanPuas, totalSurvei);
    const kebPct = parsePct('', kebutuhanPuas, totalSurvei);

    summary = {
      bulan: 'Total/Rata-Rata',
      kecepatanPuas,
      kecepatanTidakPuas,
      persenKecepatan: kecPct.formatted,
      persenKecepatanVal: kecPct.val,
      keramahanPuas,
      keramahanTidakPuas,
      persenKeramahan: kerPct.formatted,
      persenKeramahanVal: kerPct.val,
      kebutuhanPuas,
      kebutuhanTidakPuas,
      persenKebutuhan: kebPct.formatted,
      persenKebutuhanVal: kebPct.val,
      totalSurvei,
    };
  }

  return {
    monthly,
    summary,
  };
}

export async function fetchSatisfactionSurveyData(): Promise<SatisfactionSurveyData> {
  try {
    const res = await fetch(`${GVIZ_URL_SURVEY}&_cb=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const text = await res.text();
      const match = text.match(/google\.visualization\.Query\.setResponse\((.*)\);?/s);
      if (match && match[1]) {
        const json = JSON.parse(match[1]);
        const rows = json.table?.rows || [];
        const rawRows: string[][] = rows.map((r: any) => {
          const c = r.c || [];
          return Array.from({ length: 11 }, (_, idx) => getCellStr(c[idx]));
        });
        const parsedGviz = parseSurveyRows(rawRows);
        if (parsedGviz) return parsedGviz;
      }
    }
  } catch (err) {
    console.warn('GViz survei kepuasan fetch failed, trying CSV fallback:', err);
  }

  try {
    const res = await fetch(`${CSV_URL_SURVEY}&_cb=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return DEFAULT_SATISFACTION_SURVEY_DATA;

    const csvText = await res.text();
    const parsed = Papa.parse<string[]>(csvText, { skipEmptyLines: true });
    const parsedCsv = parseSurveyRows(parsed.data);
    return parsedCsv || DEFAULT_SATISFACTION_SURVEY_DATA;
  } catch (error) {
    console.warn("Could not fetch satisfaction survey data from Google Sheets, using fallback:", error);
    return DEFAULT_SATISFACTION_SURVEY_DATA;
  }
}

export const DEFAULT_SOCIAL_MEDIA_DATA: SocialMediaData = {
  monthly: [
    {
      bulan: "Januari 2026",
      facebook: 5609,
      instagram: 31723,
      x: 2620,
      tiktok: 1488,
      threads: 0,
      email: 204,
      youtube: 59,
      whatsapp: 2621,
      jumlah: 44324,
      responTime: "0:03:07",
      responTimeSeconds: 187,
      vikaStatusKepesertaan: 43871,
      vikaTagihanIuran: 9814,
      vikaTotal: 53685
    },
    {
      bulan: "Februari 2026",
      facebook: 9368,
      instagram: 43570,
      x: 2455,
      tiktok: 1615,
      threads: 0,
      email: 334,
      youtube: 131,
      whatsapp: 3982,
      jumlah: 61455,
      responTime: "0:19:18",
      responTimeSeconds: 1158,
      vikaStatusKepesertaan: 61175,
      vikaTagihanIuran: 10889,
      vikaTotal: 72064
    },
    {
      bulan: "Maret 2026",
      facebook: 3505,
      instagram: 22986,
      x: 1951,
      tiktok: 1102,
      threads: 0,
      email: 221,
      youtube: 80,
      whatsapp: 2300,
      jumlah: 32145,
      responTime: "0:05:51",
      responTimeSeconds: 351,
      vikaStatusKepesertaan: 28302,
      vikaTagihanIuran: 7404,
      vikaTotal: 35706
    },
    {
      bulan: "April 2026",
      facebook: 5481,
      instagram: 30458,
      x: 1885,
      tiktok: 1885,
      threads: 0,
      email: 318,
      youtube: 81,
      whatsapp: 1855,
      jumlah: 41963,
      responTime: "0:04:08",
      responTimeSeconds: 248,
      vikaStatusKepesertaan: 26587,
      vikaTagihanIuran: 6952,
      vikaTotal: 33539
    },
    {
      bulan: "Mei 2026",
      facebook: 5264,
      instagram: 29137,
      x: 2113,
      tiktok: 1910,
      threads: 0,
      email: 342,
      youtube: 78,
      whatsapp: 1764,
      jumlah: 40608,
      responTime: "0:09:39",
      responTimeSeconds: 579,
      vikaStatusKepesertaan: 26744,
      vikaTagihanIuran: 6092,
      vikaTotal: 32836
    },
    {
      bulan: "Juni 2026",
      facebook: 4053,
      instagram: 27383,
      x: 1964,
      tiktok: 1515,
      threads: 301,
      email: 348,
      youtube: 68,
      whatsapp: 1796,
      jumlah: 37428,
      responTime: "0:04:36",
      responTimeSeconds: 276,
      vikaStatusKepesertaan: 22467,
      vikaTagihanIuran: 5983,
      vikaTotal: 28450
    },
    {
      bulan: "Juli 2026",
      facebook: 3448,
      instagram: 27568,
      x: 1639,
      tiktok: 1324,
      threads: 116,
      email: 401,
      youtube: 83,
      whatsapp: 1537,
      jumlah: 36116,
      responTime: "0:05:21",
      responTimeSeconds: 321,
      vikaStatusKepesertaan: 21200,
      vikaTagihanIuran: 5704,
      vikaTotal: 26904
    },
    {
      bulan: "Agustus 2026",
      facebook: 3085,
      instagram: 25100,
      x: 1623,
      tiktok: 1231,
      threads: 656,
      email: 341,
      youtube: 128,
      whatsapp: 1410,
      jumlah: 33574,
      responTime: "0:03:10",
      responTimeSeconds: 190,
      vikaStatusKepesertaan: 20965,
      vikaTagihanIuran: 5358,
      vikaTotal: 26323
    },
    {
      bulan: "September 2026",
      facebook: 3301,
      instagram: 23034,
      x: 1708,
      tiktok: 1310,
      threads: 752,
      email: 276,
      youtube: 55,
      whatsapp: 1342,
      jumlah: 31778,
      responTime: "0:04:02",
      responTimeSeconds: 242,
      vikaStatusKepesertaan: 22047,
      vikaTagihanIuran: 5617,
      vikaTotal: 27664
    },
    {
      bulan: "Oktober 2026",
      facebook: 5880,
      instagram: 27667,
      x: 1608,
      tiktok: 1702,
      threads: 705,
      email: 346,
      youtube: 58,
      whatsapp: 2569,
      jumlah: 40535,
      responTime: "0:04:57",
      responTimeSeconds: 297,
      vikaStatusKepesertaan: 32826,
      vikaTagihanIuran: 8155,
      vikaTotal: 40981
    },
    {
      bulan: "November 2026",
      facebook: 5268,
      instagram: 26951,
      x: 1832,
      tiktok: 1788,
      threads: 915,
      email: 308,
      youtube: 44,
      whatsapp: 1931,
      jumlah: 39037,
      responTime: "0:04:16",
      responTimeSeconds: 256,
      vikaStatusKepesertaan: 30829,
      vikaTagihanIuran: 7647,
      vikaTotal: 38476
    }
  ],
  totals: {
    facebook: 54262,
    instagram: 315577,
    x: 21398,
    tiktok: 16870,
    threads: 3445,
    email: 3439,
    youtube: 865,
    whatsapp: 23107,
    jumlah: 438963,
    avgResponTime: "0:06:13",
    avgResponTimeSeconds: 373,
    vikaStatusKepesertaan: 337013,
    vikaTagihanIuran: 79615,
    vikaTotal: 416628,
    grandTotalDigital: 855591
  },
  percentages: {
    instagram: "71.89%",
    facebook: "12.36%",
    whatsapp: "5.26%",
    x: "4.87%",
    tiktok: "3.84%",
    email: "0.78%",
    threads: "0.78%",
    youtube: "0.20%",
    vikaStatusKepesertaan: "80.89%",
    vikaTagihanIuran: "19.11%"
  },
  channelSummary: [
    { name: 'Instagram', key: 'instagram', count: 315577, pct: '71.89%', pctVal: 71.89, color: '#e1306c' },
    { name: 'Facebook', key: 'facebook', count: 54262, pct: '12.36%', pctVal: 12.36, color: '#1877f2' },
    { name: 'WhatsApp', key: 'whatsapp', count: 23107, pct: '5.26%', pctVal: 5.26, color: '#25d366' },
    { name: 'X (Twitter)', key: 'x', count: 21398, pct: '4.87%', pctVal: 4.87, color: '#0f172a' },
    { name: 'TikTok', key: 'tiktok', count: 16870, pct: '3.84%', pctVal: 3.84, color: '#000000' },
    { name: 'Threads', key: 'threads', count: 3445, pct: '0.78%', pctVal: 0.78, color: '#6366f1' },
    { name: 'Email', key: 'email', count: 3439, pct: '0.78%', pctVal: 0.78, color: '#ea4335' },
    { name: 'YouTube', key: 'youtube', count: 865, pct: '0.20%', pctVal: 0.20, color: '#ff0000' }
  ],
  topics: {
    informasi: [
      { rank: 1, topik: 'Kanal Layanan', jumlah: 46507, formattedJumlah: '46.507', persen: '15,66%', persenVal: 15.66 },
      { rank: 2, topik: 'Status Kepesertaan', jumlah: 39839, formattedJumlah: '39.839', persen: '13,42%', persenVal: 13.42 },
      { rank: 3, topik: 'Prosedur Perubahan Segmen Kepesertaan', jumlah: 28337, formattedJumlah: '28.337', persen: '9,54%', persenVal: 9.54 },
      { rank: 4, topik: 'Tata Cara Pembayaran Iuran', jumlah: 19646, formattedJumlah: '19.646', persen: '6,62%', persenVal: 6.62 },
      { rank: 5, topik: 'Cek Tagihan/Pembayaran', jumlah: 17193, formattedJumlah: '17.193', persen: '5,79%', persenVal: 5.79 }
    ],
    pengaduan: [
      { rank: 1, topik: 'Aplikasi Mobile JKN sulit diakses (registrasi)', jumlah: 3265, formattedJumlah: '3.265', persen: '44,85%', persenVal: 44.85 },
      { rank: 2, topik: 'Gangguan antrean melalui aplikasi mobile JKN', jumlah: 471, formattedJumlah: '471', persen: '6,47%', persenVal: 6.47 },
      { rank: 3, topik: 'Non-aktif karena Iuran dengan status pembayaran lunas', jumlah: 461, formattedJumlah: '461', persen: '6,33%', persenVal: 6.33 },
      { rank: 4, topik: 'Tidak mendapatkan respon pandawa sama sekali', jumlah: 365, formattedJumlah: '365', persen: '5,01%', persenVal: 5.01 },
      { rank: 5, topik: 'Obat tidak tersedia dan pasien diminta mencari obat sendiri', jumlah: 310, formattedJumlah: '310', persen: '4,26%', persenVal: 4.26 }
    ]
  }
};

export const DEFAULT_SOCIAL_MEDIA_TOPICS: SocialMediaTopicsData = DEFAULT_SOCIAL_MEDIA_DATA.topics!;

export async function fetchSocialMediaTopics(): Promise<SocialMediaTopicsData> {
  try {
    const response = await fetch(`${GVIZ_URL_SOCIAL_TOPICS}&_cb=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    const match = text.match(/google\.visualization\.Query\.setResponse\((.*)\);?/s);
    if (!match || !match[1]) throw new Error('Format respon sheet tidak valid');
    const data = JSON.parse(match[1]);
    const rows = data.table?.rows || [];
    if (rows.length === 0) return DEFAULT_SOCIAL_MEDIA_TOPICS;

    const infoList: SocialMediaTopicItem[] = [];
    const pengaduanList: SocialMediaTopicItem[] = [];
    let currentCategory: 'informasi' | 'pengaduan' = 'informasi';

    for (const r of rows) {
      const c = r.c || [];
      const col0 = getCellStr(c[0]);
      if (!col0) continue;

      if (col0.toLowerCase() === 'pengaduan') {
        currentCategory = 'pengaduan';
        continue;
      }
      if (col0.toLowerCase() === 'informasi') {
        currentCategory = 'informasi';
        continue;
      }

      const rawVal = c[1]?.v;
      let jumlah = 0;
      if (typeof rawVal === 'number') {
        if (rawVal > 0 && rawVal < 100 && String(c[1]?.f || '').includes('.')) {
          jumlah = Math.round(rawVal * 1000);
        } else {
          jumlah = Math.round(rawVal);
        }
      } else if (typeof rawVal === 'string') {
        jumlah = parseInt(rawVal.replace(/\./g, '').replace(/,/g, ''), 10) || 0;
      }

      const persenRaw = getCellStr(c[2]);
      const persenClean = persenRaw.replace('%', '').replace(',', '.').trim();
      const persenVal = parseFloat(persenClean) || 0;
      const persenFormatted = normalizePercentDisplay(
        persenRaw.includes('%') ? persenRaw : `${persenRaw}%`
      );

      const item: SocialMediaTopicItem = {
        rank: (currentCategory === 'informasi' ? infoList.length : pengaduanList.length) + 1,
        topik: col0,
        jumlah,
        formattedJumlah: new Intl.NumberFormat('id-ID').format(jumlah),
        persen: persenFormatted,
        persenVal
      };

      if (currentCategory === 'informasi') {
        infoList.push(item);
      } else {
        pengaduanList.push(item);
      }
    }

    return {
      informasi: infoList.length > 0 ? infoList.slice(0, 5) : DEFAULT_SOCIAL_MEDIA_TOPICS.informasi,
      pengaduan: pengaduanList.length > 0 ? pengaduanList.slice(0, 5) : DEFAULT_SOCIAL_MEDIA_TOPICS.pengaduan
    };
  } catch (err) {
    console.warn("Could not fetch topics from Google Sheet, using fallback:", err);
    return DEFAULT_SOCIAL_MEDIA_TOPICS;
  }
}

function parseTimeToSeconds(timeStr: string): number {
  if (!timeStr) return 0;
  const parts = timeStr.trim().split(':');
  if (parts.length === 3) {
    const h = parseInt(parts[0], 10) || 0;
    const m = parseInt(parts[1], 10) || 0;
    const s = parseInt(parts[2], 10) || 0;
    return h * 3600 + m * 60 + s;
  }
  if (parts.length === 2) {
    const m = parseInt(parts[0], 10) || 0;
    const s = parseInt(parts[1], 10) || 0;
    return m * 60 + s;
  }
  return 0;
}

export async function fetchSocialMediaData(): Promise<SocialMediaData> {
  try {
    const [response, topics] = await Promise.all([
      fetch(`${GVIZ_URL_SOCIAL}&_cb=${Date.now()}`, { cache: 'no-store' }),
      fetchSocialMediaTopics().catch(() => DEFAULT_SOCIAL_MEDIA_TOPICS)
    ]);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    const match = text.match(/google\.visualization\.Query\.setResponse\((.*)\);?/s);
    if (!match || !match[1]) throw new Error('Format respon Google Sheet tidak valid');

    const data = JSON.parse(match[1]);
    const rows = data.table?.rows || [];
    if (rows.length === 0) return { ...DEFAULT_SOCIAL_MEDIA_DATA, topics };

    const monthly: MonthlySocialMediaRow[] = [];
    let totalsRow: any = null;

    for (const r of rows) {
      const c = r.c || [];
      const monthLabel = c[0]?.v ? String(c[0].v).trim() : '';
      if (!monthLabel) continue;

      if (monthLabel.toLowerCase().includes('total') || monthLabel.toLowerCase().includes('rata')) {
        totalsRow = c;
        continue;
      }
      if (monthLabel === '%') {
        continue;
      }

      const fb = Math.round(Number(c[1]?.v) || 0);
      const ig = Math.round(Number(c[2]?.v) || 0);
      const xVal = Math.round(Number(c[3]?.v) || 0);
      const tiktok = Math.round(Number(c[4]?.v) || 0);
      const threads = Math.round(Number(c[5]?.v) || 0);
      const email = Math.round(Number(c[6]?.v) || 0);
      const youtube = Math.round(Number(c[7]?.v) || 0);
      const wa = Math.round(Number(c[8]?.v) || 0);
      const totalMedsos = Math.round(Number(c[9]?.v) || (fb + ig + xVal + tiktok + threads + email + youtube + wa));
      const responTimeStr = c[10]?.f || '0:00:00';
      const responTimeSeconds = parseTimeToSeconds(responTimeStr);

      const vikaStatus = Math.round(Number(c[13]?.v) || 0);
      const vikaTagihan = Math.round(Number(c[14]?.v) || 0);
      const vikaTotal = Math.round(Number(c[15]?.v) || (vikaStatus + vikaTagihan));

      if (totalMedsos === 0 && vikaTotal === 0) {
        continue;
      }

      monthly.push({
        bulan: monthLabel,
        facebook: fb,
        instagram: ig,
        x: xVal,
        tiktok,
        threads,
        email,
        youtube,
        whatsapp: wa,
        jumlah: totalMedsos,
        responTime: responTimeStr,
        responTimeSeconds,
        vikaStatusKepesertaan: vikaStatus,
        vikaTagihanIuran: vikaTagihan,
        vikaTotal: vikaTotal
      });
    }

    if (monthly.length === 0) {
      return DEFAULT_SOCIAL_MEDIA_DATA;
    }

    // Compute or read totals
    const totalFb = totalsRow ? Math.round(Number(totalsRow[1]?.v) || 0) : monthly.reduce((s, m) => s + m.facebook, 0);
    const totalIg = totalsRow ? Math.round(Number(totalsRow[2]?.v) || 0) : monthly.reduce((s, m) => s + m.instagram, 0);
    const totalX = totalsRow ? Math.round(Number(totalsRow[3]?.v) || 0) : monthly.reduce((s, m) => s + m.x, 0);
    const totalTiktok = totalsRow ? Math.round(Number(totalsRow[4]?.v) || 0) : monthly.reduce((s, m) => s + m.tiktok, 0);
    const totalThreads = totalsRow ? Math.round(Number(totalsRow[5]?.v) || 0) : monthly.reduce((s, m) => s + m.threads, 0);
    const totalEmail = totalsRow ? Math.round(Number(totalsRow[6]?.v) || 0) : monthly.reduce((s, m) => s + m.email, 0);
    const totalYoutube = totalsRow ? Math.round(Number(totalsRow[7]?.v) || 0) : monthly.reduce((s, m) => s + m.youtube, 0);
    const totalWa = totalsRow ? Math.round(Number(totalsRow[8]?.v) || 0) : monthly.reduce((s, m) => s + m.whatsapp, 0);
    const totalMedsos = totalsRow ? Math.round(Number(totalsRow[9]?.v) || 0) : (totalFb + totalIg + totalX + totalTiktok + totalThreads + totalEmail + totalYoutube + totalWa);

    const avgResponTime = totalsRow && totalsRow[10]?.f ? totalsRow[10].f : '0:06:35';
    const avgResponTimeSeconds = parseTimeToSeconds(avgResponTime);

    const totalVikaStatus = totalsRow ? Math.round(Number(totalsRow[13]?.v) || 0) : monthly.reduce((s, m) => s + m.vikaStatusKepesertaan, 0);
    const totalVikaTagihan = totalsRow ? Math.round(Number(totalsRow[14]?.v) || 0) : monthly.reduce((s, m) => s + m.vikaTagihanIuran, 0);
    const totalVika = totalsRow ? Math.round(Number(totalsRow[15]?.v) || 0) : (totalVikaStatus + totalVikaTagihan);

    const calcPct = (val: number, tot: number) => tot > 0 ? ((val / tot) * 100).toFixed(2) + '%' : '0.00%';
    const calcPctVal = (val: number, tot: number) => tot > 0 ? Number(((val / tot) * 100).toFixed(2)) : 0;

    const channelSummary: SocialMediaChannelSummary[] = [
      { name: 'Instagram', key: 'instagram', count: totalIg, pct: calcPct(totalIg, totalMedsos), pctVal: calcPctVal(totalIg, totalMedsos), color: '#e1306c' },
      { name: 'Facebook', key: 'facebook', count: totalFb, pct: calcPct(totalFb, totalMedsos), pctVal: calcPctVal(totalFb, totalMedsos), color: '#1877f2' },
      { name: 'WhatsApp', key: 'whatsapp', count: totalWa, pct: calcPct(totalWa, totalMedsos), pctVal: calcPctVal(totalWa, totalMedsos), color: '#25d366' },
      { name: 'X (Twitter)', key: 'x', count: totalX, pct: calcPct(totalX, totalMedsos), pctVal: calcPctVal(totalX, totalMedsos), color: '#0f172a' },
      { name: 'TikTok', key: 'tiktok', count: totalTiktok, pct: calcPct(totalTiktok, totalMedsos), pctVal: calcPctVal(totalTiktok, totalMedsos), color: '#000000' },
      { name: 'Email', key: 'email', count: totalEmail, pct: calcPct(totalEmail, totalMedsos), pctVal: calcPctVal(totalEmail, totalMedsos), color: '#ea4335' },
      { name: 'Threads', key: 'threads', count: totalThreads, pct: calcPct(totalThreads, totalMedsos), pctVal: calcPctVal(totalThreads, totalMedsos), color: '#6366f1' },
      { name: 'YouTube', key: 'youtube', count: totalYoutube, pct: calcPct(totalYoutube, totalMedsos), pctVal: calcPctVal(totalYoutube, totalMedsos), color: '#ff0000' },
    ];

    return {
      monthly,
      totals: {
        facebook: totalFb,
        instagram: totalIg,
        x: totalX,
        tiktok: totalTiktok,
        threads: totalThreads,
        email: totalEmail,
        youtube: totalYoutube,
        whatsapp: totalWa,
        jumlah: totalMedsos,
        avgResponTime,
        avgResponTimeSeconds,
        vikaStatusKepesertaan: totalVikaStatus,
        vikaTagihanIuran: totalVikaTagihan,
        vikaTotal: totalVika,
        grandTotalDigital: totalMedsos + totalVika
      },
      percentages: {
        instagram: calcPct(totalIg, totalMedsos),
        facebook: calcPct(totalFb, totalMedsos),
        whatsapp: calcPct(totalWa, totalMedsos),
        x: calcPct(totalX, totalMedsos),
        tiktok: calcPct(totalTiktok, totalMedsos),
        email: calcPct(totalEmail, totalMedsos),
        threads: calcPct(totalThreads, totalMedsos),
        youtube: calcPct(totalYoutube, totalMedsos),
        vikaStatusKepesertaan: calcPct(totalVikaStatus, totalVika),
        vikaTagihanIuran: calcPct(totalVikaTagihan, totalVika)
      },
      channelSummary,
      topics
    };
  } catch (error) {
    console.warn("Could not fetch social media data from Google Sheets, using fallback:", error);
    return DEFAULT_SOCIAL_MEDIA_DATA;
  }
}

// Write operations are disabled because login is removed
export async function addRow(row: Omit<DataRow, 'rowNumber'>): Promise<void> {
  throw new Error("Otorisasi Login dinonaktifkan. Anda dalam mode Read-Only.");
}

export async function updateRow(rowNumber: number, row: Omit<DataRow, 'rowNumber'>): Promise<void> {
  throw new Error("Otorisasi Login dinonaktifkan. Anda dalam mode Read-Only.");
}

export async function deleteRow(rowNumber: number): Promise<void> {
  throw new Error("Otorisasi Login dinonaktifkan. Anda dalam mode Read-Only.");
}
