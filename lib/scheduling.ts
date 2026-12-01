// Shared booking schedule options, used by the homepage wizard and the quote form.

export type Day = { human: string; top: string; sub: string };

export const TIME_WINDOWS = ['Morning (8-12)', 'Afternoon (12-4)', 'Evening (4-8)', 'Flexible / ASAP'];

// Next 14 bookable days, starting TOMORROW (same-day booking is not offered,
// owner request 2026-07-28), labeled for the picker.
export function buildDays(): Day[] {
  const days: Day[] = [];
  for (let i = 1; i <= 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const top =
      i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' });
    const sub = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const human = d.toLocaleDateString('en-US', {
      weekday: 'long', month: 'short', day: 'numeric', year: 'numeric',
    });
    days.push({ human, top, sub });
  }
  return days;
}
