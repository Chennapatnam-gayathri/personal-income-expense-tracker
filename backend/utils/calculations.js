export function sumAmounts(records) {
  return records.reduce((sum, record) => sum + Number(record.amount || 0), 0);
}

export function dateRange(month, year) {
  const y = Number(year);
  const m = Number(month);
  return {
    start: new Date(y, m - 1, 1),
    end: new Date(y, m, 1)
  };
}

export function periodFilter(month, year) {
  if (month && year) {
    const { start, end } = dateRange(month, year);
    return { date: { $gte: start, $lt: end } };
  }
  if (year) {
    return { date: { $gte: new Date(Number(year), 0, 1), $lt: new Date(Number(year) + 1, 0, 1) } };
  }
  return {};
}
