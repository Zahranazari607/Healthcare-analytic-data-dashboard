// src/utils/exportUtils.js
export const exportToCSV = (patients, t) => {
  const BOM = '\uFEFF';
  
  const headers = [
    t('patientName'), 
    t('age'), 
    t('gender'), 
    t('phone'), 
    t('diseaseType'), 
    t('visitDate'), 
    t('details')
  ];
  
  const rows = patients.map(p => [
    p.patientName || '',
    p.age || '',
    p.gender || '',
    p.phone || '',
    p.diseaseType === 'hypertension' ? t('hypertension') : t('epilepsy'),
    p.visitDate || '',
    p.diseaseType === 'hypertension' 
      ? `${p.systolic || 0}/${p.diastolic || 0} mmHg` 
      : `${p.seizureFrequency || 0} ${t('seizurePerWeek')}`
  ]);

  const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
  
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", "patients_report.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};