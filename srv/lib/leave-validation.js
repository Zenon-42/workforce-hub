export function hasValidLeaveDateRange(startDate, endDate) {
  if (!startDate || !endDate) return true;

  const start = Date.parse(startDate);
  const end = Date.parse(endDate);

  return Number.isFinite(start) && Number.isFinite(end) && start <= end;
}
