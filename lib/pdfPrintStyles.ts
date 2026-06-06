/** Legacy print CSS fallback (primary export uses html2pdf.js). */
export const PDF_PRINT_STYLES = `
  @media print {
    .pdf-toolbar,
    .pdf-preview-toolbar {
      display: none !important;
    }
    body {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
  }
`;
