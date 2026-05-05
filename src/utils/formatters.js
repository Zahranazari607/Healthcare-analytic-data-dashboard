export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('fa-IR');
};

export const calculateAverage = (arr) => {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
};