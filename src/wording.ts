import { StatusResponse, Wording } from 'types/general';

// The labels in English, for a status page that doesn't send its wording yet.
export const DEFAULT_WORDING: Wording = {
  starts_at: 'Starts at',
  started_at: 'Started at',
  duration: 'Duration',
  ongoing_for: 'Ongoing for %{duration}',
  close: 'Close',
  close_banner: 'Close banner',
  affected_services: 'Affected services:',
  no_affected_services: 'No affected services',
  view_latest_updates: 'View latest updates',
  badge: {
    major_incident: 'Ongoing major incident',
    minor_incident: 'Ongoing minor incident',
    incident: 'Ongoing incident',
    maintenance: 'Ongoing maintenance',
    operational: 'All systems operational'
  },
  durations: {
    seconds: { one: '%{count} second', other: '%{count} seconds' },
    minutes: { one: '%{count} minute', other: '%{count} minutes' },
    hours: { one: '%{count} hour', other: '%{count} hours' },
    days: { one: '%{count} day', other: '%{count} days' }
  }
};

// The page's wording for the widget, in the language of the response, over the English labels.
export const wordingOf = (data: StatusResponse): Wording => ({
  ...DEFAULT_WORDING,
  ...data.wording,
  badge: { ...DEFAULT_WORDING.badge, ...data.wording?.badge },
  durations: { ...DEFAULT_WORDING.durations, ...data.wording?.durations }
});

// Fills %{name} with its value. The values are text: the widget renders the result as text, never HTML.
export const fill = (template: string, values: Record<string, string>) =>
  template.replace(/%\{(\w+)\}/g, (_, name: string) => values[name] ?? '');

// "2 hours" in the response's language, with its plural rules; a form the wording lacks reads "other".
export const durationUnit = (
  wording: Wording,
  language: string,
  unit: keyof Wording['durations'],
  count: number
): string => {
  const forms = wording.durations[unit];
  // English forms the response didn't replace follow English plural rules.
  const rules = forms === DEFAULT_WORDING.durations[unit] ? 'en' : language;
  const category = new Intl.PluralRules(rules).select(count);
  return fill(forms[category] ?? forms.other, { count: String(count) });
};
