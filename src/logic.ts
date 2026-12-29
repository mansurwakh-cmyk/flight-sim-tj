export type Goal = { id: number; title: string; days: string; time: string; start: string; duration: number };
export const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
export const addDays = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return key(d); };
export const endDate = (g: Goal) => addDays(g.start, g.duration - 1);
export const isScheduled = (g: Goal, date: string) =>
  date >= g.start && date <= endDate(g) && g.days.includes(String(parse(date).getDay()));
export function streak(g: Goal, done: Set<string>, today: string) {
  let n = 0;
  for (let d = today < endDate(g) ? today : endDate(g); d >= g.start; d = addDays(d, -1)) {
    if (!isScheduled(g, d)) continue;
    if (done.has(d)) n++;
    else if (d !== today) break;
  }
  return n;
}
