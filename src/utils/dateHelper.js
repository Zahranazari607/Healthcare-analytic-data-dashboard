// src/utils/dateHelper.js
export const formatDisplayDate = (dateString, lang) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (lang === 'fa') {
    return date.toLocaleDateString('fa-IR'); // تاریخ شمسی
  } else if (lang === 'ps') {
    return date.toLocaleDateString('ps-AF'); // تاریخ پشتو
  }
  return date.toLocaleDateString('en-US'); // تاریخ میلادی
};