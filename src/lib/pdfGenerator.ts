import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { questionnaire } from '../data/questionnaire';
import { AuditSetupData } from '../components/AuditSetup';

interface QuestionResponse {
  value: number | string | null;
  observations?: string;
  images?: string[];
}

interface ResponseData {
  [questionId: number]: QuestionResponse;
}

const RESPONSE_LABELS: { [key: number | string]: { es: string; en: string } } = {
  '-1': { es: 'Defecto Importante', en: 'Critical Defect' },
  '0': { es: 'No Cumple', en: 'Does Not Comply' },
  '0.5': { es: 'Parcial', en: 'Partial' },
  '1': { es: 'Cumple', en: 'Complies' },
  '2': { es: 'Excelente', en: 'Excellent' },
  'null': { es: 'No Aplica', en: 'Not Applicable' }
};

export async function generateAuditPDF(
  auditData: AuditSetupData,
  responses: ResponseData,
  score: number,
  language: 'es' | 'en' = 'es'
): Promise<Blob> {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let yPosition = 20;

  // Colores Savills
  const savillsNavy = [0, 42, 84];
  const savillsYellow = [255, 204, 0];

  // Header
  doc.setFillColor(...savillsNavy);
  doc.rect(0, 0, pageWidth, 30, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.text('SAVILLS AUDIT', pageWidth / 2, 15, { align: 'center' });
  doc.setFontSize(12);
  doc.text(
    language === 'es' ? 'Informe de Auditoría' : 'Audit Report',
    pageWidth / 2,
    23,
    { align: 'center' }
  );

  yPosition = 40;

  // Información de la auditoría
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text(language === 'es' ? 'Información General' : 'General Information', 14, yPosition);
  
  yPosition += 10;
  doc.setFontSize(10);
  doc.setFont(undefined, 'normal');

  const info = [
    [
      language === 'es' ? 'Centro Comercial:' : 'Shopping Center:',
      auditData.mall
    ],
    [
      language === 'es' ? 'Auditor Principal:' : 'Primary Auditor:',
      auditData.auditorPrimary
    ],
    ...(auditData.auditorSecondary
      ? [[language === 'es' ? 'Auditor Secundario:' : 'Secondary Auditor:', auditData.auditorSecondary]]
      : []),
    [language === 'es' ? 'Fecha:' : 'Date:', auditData.date],
    [language === 'es' ? 'Hora:' : 'Time:', auditData.time]
  ];

  autoTable(doc, {
    startY: yPosition,
    head: [],
    body: info,
    theme: 'plain',
    styles: { fontSize: 10 },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 50 },
      1: { cellWidth: 'auto' }
    }
  });

  yPosition = (doc as any).lastAutoTable.finalY + 15;

  // Puntuación general
  doc.setFillColor(...savillsYellow);
  doc.rect(14, yPosition, pageWidth - 28, 25, 'F');
  doc.setTextColor(0, 42, 84);
  doc.setFontSize(16);
  doc.setFont(undefined, 'bold');
  doc.text(
    language === 'es' ? 'Puntuación General' : 'Overall Score',
    pageWidth / 2,
    yPosition + 10,
    { align: 'center' }
  );
  doc.setFontSize(20);
  doc.text(`${score}%`, pageWidth / 2, yPosition + 20, { align: 'center' });

  yPosition += 35;

  // Clasificación
  let classification = '';
  if (score >= 90) classification = language === 'es' ? 'Excelente' : 'Excellent';
  else if (score >= 75) classification = language === 'es' ? 'Bueno' : 'Good';
  else if (score >= 60) classification = language === 'es' ? 'Regular' : 'Fair';
  else classification = language === 'es' ? 'Deficiente' : 'Poor';

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);
  doc.text(
    `${language === 'es' ? 'Clasificación:' : 'Classification:'} ${classification}`,
    pageWidth / 2,
    yPosition,
    { align: 'center' }
  );

  yPosition += 15;

  // Respuestas por categoría
  doc.addPage();
  yPosition = 20;
  
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text(
    language === 'es' ? 'Detalle de Respuestas' : 'Response Details',
    14,
    yPosition
  );

  yPosition += 10;

  const categories = [...new Set(questionnaire.map((q) => language === 'es' ? q.categoryES : q.categoryEN))];

  for (const category of categories) {
    const categoryQuestions = questionnaire.filter(
      (q) => (language === 'es' ? q.categoryES : q.categoryEN) === category
    );

    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFillColor(...savillsNavy);
    doc.rect(14, yPosition, pageWidth - 28, 8, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(11);
    doc.setFont(undefined, 'bold');
    doc.text(category, 16, yPosition + 5);

    yPosition += 12;

    const tableData = categoryQuestions.map((q) => {
      const response = responses[q.id];
      const responseValue = response?.value;
      const observations = response?.observations || '';
      
      let responseText = '';
      if (responseValue === null || responseValue === undefined) {
        responseText = RESPONSE_LABELS['null'][language];
      } else if (typeof responseValue === 'number') {
        responseText = RESPONSE_LABELS[responseValue.toString()]?.[language] || responseValue.toString();
      } else {
        responseText = responseValue;
      }

      return [
        language === 'es' ? q.questionES : q.questionEN,
        responseText,
        observations
      ];
    });

    autoTable(doc, {
      startY: yPosition,
      head: [[
        language === 'es' ? 'Pregunta' : 'Question',
        language === 'es' ? 'Respuesta' : 'Answer',
        language === 'es' ? 'Observaciones' : 'Observations'
      ]],
      body: tableData,
      theme: 'striped',
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: savillsNavy, textColor: [255, 255, 255] },
      columnStyles: {
        0: { cellWidth: 80 },
        1: { cellWidth: 40 },
        2: { cellWidth: 'auto' }
      },
      didDrawPage: (data) => {
        // Footer en cada página
        doc.setFontSize(8);
        doc.setTextColor(128, 128, 128);
        doc.text(
          `${language === 'es' ? 'Página' : 'Page'} ${doc.getCurrentPageInfo().pageNumber}`,
          pageWidth / 2,
          doc.internal.pageSize.getHeight() - 10,
          { align: 'center' }
        );
      }
    });

    yPosition = (doc as any).lastAutoTable.finalY + 10;
  }

  // Problemas críticos
  const criticalIssues = questionnaire.filter((q) => {
    const response = responses[q.id];
    if (!response || q.coefficient === 'texto') return false;
    const value = response.value;
    const coefficient = q.coefficient as number;
    return value === -1 || (value === 0 && coefficient === 2);
  });

  if (criticalIssues.length > 0) {
    doc.addPage();
    yPosition = 20;
    
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text(
      language === 'es' ? 'Problemas Críticos' : 'Critical Issues',
      14,
      yPosition
    );

    yPosition += 10;

    const criticalData = criticalIssues.map((q, index) => [
      (index + 1).toString(),
      language === 'es' ? q.categoryES : q.categoryEN,
      language === 'es' ? q.questionES : q.questionEN
    ]);

    autoTable(doc, {
      startY: yPosition,
      head: [['#', language === 'es' ? 'Categoría' : 'Category', language === 'es' ? 'Problema' : 'Issue']],
      body: criticalData,
      theme: 'striped',
      styles: { fontSize: 9 },
      headStyles: { fillColor: [239, 68, 68], textColor: [255, 255, 255] }
    });
  }

  // Última página - Firma y conclusiones
  doc.addPage();
  yPosition = 20;

  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text(
    language === 'es' ? 'Conclusiones y Firma' : 'Conclusions and Signature',
    14,
    yPosition
  );

  yPosition += 20;

  doc.setFontSize(10);
  doc.setFont(undefined, 'normal');
  doc.text(
    language === 'es'
      ? 'Este informe ha sido generado automáticamente por el sistema Savills Audit.'
      : 'This report has been automatically generated by the Savills Audit system.',
    14,
    yPosition
  );

  yPosition += 30;

  doc.line(14, yPosition, 90, yPosition);
  yPosition += 5;
  doc.text(
    language === 'es' ? 'Firma del Auditor Principal' : 'Primary Auditor Signature',
    14,
    yPosition
  );

  // Generar el Blob del PDF
  const pdfBlob = doc.output('blob');
  return pdfBlob;
}

export function downloadPDF(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}
