import jsPDF from 'jspdf';
import type { AnalysisResult } from '@/types/analysis';

/**
 * Generate a clean, printable PDF report from the analysis result.
 * Uses jsPDF's built-in Helvetica (Latin-1 only) so Turkish diacritics are
 * transliterated to their ASCII equivalents for reliable rendering without
 * bundling a custom font.
 */
function toAscii(input: string): string {
  if (!input) return '';
  const map: Record<string, string> = {
    ç: 'c',
    Ç: 'C',
    ğ: 'g',
    Ğ: 'G',
    ı: 'i',
    İ: 'I',
    ö: 'o',
    Ö: 'O',
    ş: 's',
    Ş: 'S',
    ü: 'u',
    Ü: 'U',
    '’': "'",
    '‘': "'",
    '“': '"',
    '”': '"',
    '–': '-',
    '—': '-',
  };
  return input.replace(/[çÇğĞıİöÖşŞüÜ’‘“”–—]/g, (c) => map[c] || c);
}

export function downloadAnalysisPdf(result: AnalysisResult, imageUrl?: string) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 48;
  let y = margin;

  const writeLine = (
    text: string,
    opts: { size?: number; bold?: boolean; color?: [number, number, number] } = {}
  ) => {
    const { size = 11, bold = false, color = [30, 30, 30] } = opts;
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(
      toAscii(text),
      pageWidth - margin * 2
    ) as string[];
    lines.forEach((line) => {
      if (y > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += size * 1.3;
    });
  };

  const divider = () => {
    doc.setDrawColor(200, 210, 220);
    doc.setLineWidth(0.5);
    doc.line(margin, y, pageWidth - margin, y);
    y += 16;
  };

  // Header
  doc.setFillColor(5, 10, 20);
  doc.rect(0, 0, pageWidth, 70, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('RescueScan', margin, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(142, 170, 200);
  doc.text(
    'AI Destekli X-Ray Analiz Raporu',
    margin,
    58
  );
  doc.text(
    new Date().toLocaleString('tr-TR'),
    pageWidth - margin - 160,
    58
  );
  y = 96;

  writeLine('Genel Ozet', { size: 16, bold: true, color: [15, 30, 53] });
  y += 4;
  writeLine(`Vucut Bolgesi: ${result.bodyRegion}`, { size: 12, bold: true });
  writeLine(`Genel Durum: ${result.overallSeverity.toUpperCase()}`, {
    size: 12,
    bold: true,
  });
  writeLine(`Tahmini Iyilesme Suresi: ${result.recoveryTimeline.estimatedDuration}`, {
    size: 12,
  });
  y += 6;
  writeLine(result.diagnosisSummary);
  y += 8;
  divider();

  if (result.findings.length > 0) {
    writeLine('Tespit Edilen Bulgular', { size: 14, bold: true, color: [15, 30, 53] });
    y += 4;
    result.findings.forEach((f, i) => {
      writeLine(
        `${i + 1}. ${f.name} — ${f.severity.toUpperCase()} (%${f.confidence})`,
        { size: 12, bold: true }
      );
      writeLine(f.description);
      y += 4;
    });
    divider();
  }

  if (result.immediateActions.length > 0) {
    writeLine('Acil Yapilmasi Gerekenler', {
      size: 14,
      bold: true,
      color: [198, 40, 40],
    });
    y += 4;
    result.immediateActions.forEach((a) => writeLine(`• ${a}`));
    divider();
  }

  if (result.treatmentRecommendations.length > 0) {
    writeLine('Tedavi Onerileri', { size: 14, bold: true, color: [15, 30, 53] });
    y += 4;
    result.treatmentRecommendations.forEach((t) => writeLine(`• ${t}`));
    divider();
  }

  if (result.recoveryTimeline.phases.length > 0) {
    writeLine('Iyilesme Sureci', { size: 14, bold: true, color: [15, 30, 53] });
    y += 4;
    result.recoveryTimeline.phases.forEach((p) => {
      writeLine(`${p.phase} — ${p.duration}`, { size: 12, bold: true });
      writeLine(p.description);
      y += 2;
    });
    divider();
  }

  if (result.whenToSeekEmergency.length > 0) {
    writeLine('Ne Zaman Acil Servise Basvurulmali?', {
      size: 14,
      bold: true,
      color: [198, 40, 40],
    });
    y += 4;
    result.whenToSeekEmergency.forEach((w) => writeLine(`⚠ ${w}`));
    divider();
  }

  // Disclaimer footer
  if (y > pageHeight - 140) {
    doc.addPage();
    y = margin;
  }
  doc.setFillColor(243, 156, 18);
  doc.rect(margin, y, pageWidth - margin * 2, 2, 'F');
  y += 12;
  writeLine('UYARI', { size: 11, bold: true, color: [243, 156, 18] });
  writeLine(result.disclaimer, { size: 10, color: [90, 90, 90] });
  writeLine(
    'Bu rapor RescueScan tarafindan otomatik olarak olusturulmustur. Tibbi karar icin mutlaka bir hekime danisin.',
    { size: 10, color: [90, 90, 90] }
  );

  doc.save(`rescuescan-rapor-${Date.now()}.pdf`);
  void imageUrl; // reserved for future embedding
}
