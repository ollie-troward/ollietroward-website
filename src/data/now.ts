import { sparkline, winRateBySeason } from './table-tennis';

const seasons = winRateBySeason();
const latest = seasons.at(-1);

// The homepage `cat now.txt` panel. Edit a line, open a pull request, done.
// `href` makes the value a link; `ariaLabel` describes it for screen readers when the text is visual.
// `spark` is shown before the value in the accent colour.
export const now: { label: string; value: string; spark?: string; href?: string; ariaLabel?: string }[] = [
  { label: 'day job', value: 'engineering leadership' },
  { label: 'evenings', value: 'tinkering with old games' },
  { label: 'reading', value: 'more than I finish' },
  {
    label: 'table tennis',
    spark: sparkline(seasons.map((s) => s.rate)),
    value: `${latest?.rate}% in ${latest?.season.replace(/^\w+ /, '')} →`,
    href: '/table-tennis',
    ariaLabel: `Table tennis log: league win rate by season, ${seasons.map((s) => `${s.season} ${s.rate}%`).join(', ')}`,
  },
  { label: 'based', value: 'Tewkesbury, UK' },
];
