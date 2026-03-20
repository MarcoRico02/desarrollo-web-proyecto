import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// IA: Copilot ayudó a configurar la estructura del PDF con autoTable
// y sugirió el formato de fecha usando toLocaleDateString
export const generarReportePDF = (pacientes) => {
  const doc = new jsPDF();
  
  // Título del reporte
  doc.setFontSize(22);
  doc.setTextColor(79, 70, 229); // Indigo
  doc.text("Veterinaria", 105, 20, { align: "center" });
  
  doc.setFontSize(16);
  doc.setTextColor(107, 114, 128); // Gray
  doc.text("Reporte de Pacientes", 105, 30, { align: "center" });
  
  // Fecha de generación
  const fechaActual = new Date().toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  
  doc.setFontSize(10);
  doc.setTextColor(156, 163, 175);
  doc.text(`Fecha de generación: ${fechaActual}`, 105, 40, { align: "center" });
  
  // Línea divisoria
  doc.setDrawColor(79, 70, 229);
  doc.setLineWidth(0.5);
  doc.line(20, 45, 190, 45);
  
  // Tabla de pacientes
  const tableData = pacientes.map(p => [
    p.nombre,
    p.propietario,
    p.email,
    p.fecha,
    p.sintomas
  ]);
  
  autoTable(doc, {
    head: [['Mascota', 'Propietario', 'Email', 'Fecha Alta', 'Síntomas']],
    body: tableData,
    startY: 55,
    theme: 'grid',
    headStyles: {
      fillColor: [79, 70, 229],
      textColor: 255,
      fontStyle: 'bold',
      fontSize: 10
    },
    bodyStyles: {
      fontSize: 9,
      textColor: [55, 65, 81]
    },
    alternateRowStyles: {
      fillColor: [249, 250, 252]
    },
    columnStyles: {
      0: { cellWidth: 25 },
      1: { cellWidth: 35 },
      2: { cellWidth: 45 },
      3: { cellWidth: 25 },
      4: { cellWidth: 'auto' }
    },
    margin: { left: 15, right: 15 }
  });
  
  // Pie de página
  const pageCount = doc.internal.getNumberOfPages();
  doc.setFontSize(8);
  doc.setTextColor(156, 163, 175);
  for(let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.text(`Página ${i} de ${pageCount}`, 105, 290, { align: "center" });
  }
  
  // Descargar automáticamente
  doc.save(`reporte-pacientes-${Date.now()}.pdf`);
};
