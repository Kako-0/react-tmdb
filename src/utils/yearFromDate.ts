export const yearFromDate = (release_date: string) => {
  if (!release_date) return '—';
  return (release_date || '').slice(0, 4);
};
