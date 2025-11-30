export type DowntimeLogs = [Date, Date][];

export function merge(...args: DowntimeLogs[]): DowntimeLogs {

  const allLogs: [Date, Date][] = args.flat();

  if (allLogs.length === 0) {
    return [];
  }

  const sorted = allLogs.sort((a, b) => a[0].getTime() - b[0].getTime());

  const merged: [Date, Date][] = [sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i];
    const last = merged[merged.length - 1];

    if (current[0].getTime() <= last[1].getTime()) {
      last[1] = new Date(Math.max(last[1].getTime(), current[1].getTime()));
    } else {
      merged.push(current);
    }
  }

  return merged;
}