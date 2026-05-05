// src/utils/analytics.js

// تحلیل توزیع بیماران برای نمودار
export const getDiseaseStats = (patients) => {
  const stats = patients.reduce((acc, patient) => {
    const type = patient.diseaseType || 'unknown';
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});

  return Object.keys(stats).map(key => ({
    name: key === 'hypertension' ? 'فشار خون' : key === 'epilepsy' ? 'صرع' : 'سایر',
    value: stats[key]
  }));
};

// محاسبه میانگین فشار خون
export const getBloodPressureStats = (patients) => {
  const hypertensionPatients = patients.filter(p => p.diseaseType === 'hypertension');
  if (hypertensionPatients.length === 0) return { avgSystolic: 0, avgDiastolic: 0 };

  const total = hypertensionPatients.reduce((acc, p) => ({
    systolic: acc.systolic + Number(p.systolic || 0),
    diastolic: acc.diastolic + Number(p.diastolic || 0)
  }), { systolic: 0, diastolic: 0 });

  return {
    avgSystolic: (total.systolic / hypertensionPatients.length).toFixed(1),
    avgDiastolic: (total.diastolic / hypertensionPatients.length).toFixed(1)
  };
};

// محاسبه مجموع تشنج‌ها
export const getSeizureStats = (patients) => {
  const epilepsyPatients = patients.filter(p => p.diseaseType === 'epilepsy');
  const total = epilepsyPatients.reduce((sum, p) => sum + Number(p.seizureFrequency || 0), 0);
  return { totalSeizures: total, patientCount: epilepsyPatients.length };
};
