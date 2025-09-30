export function validateRecipeDraft({ category, name, durationHours, durationMinutes }) {
  if (category == null) return 'Category is required';
  if (!name || !name.trim()) return 'Name is required';
  const h = Number(durationHours ?? 0);
  const m = Number(durationMinutes ?? 0);
  if (h < 0 || h > 12) return 'Hours must be between 0 and 12';
  if (m < 0 || m > 59) return 'Minutes must be between 0 and 59';
  if (h * 60 + m <= 0) return 'Duration must be greater than 0';
  return null;
}
