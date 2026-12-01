export type StatusResponse = {
  ongoing_notices: Notice[];
  planned_notices: Notice[];
  services: Service[];
  status_page: StatusPage;
  // The language the status page answered in, and the widget's labels in it. A page that doesn't send them yet
  // gets the English labels.
  language?: string;
  wording?: Partial<Omit<Wording, 'badge' | 'durations'>> & {
    badge?: Partial<Wording['badge']>;
    durations?: Partial<Wording['durations']>;
  };
};

type PluralForms = { other: string } & Partial<
  Record<Intl.LDMLPluralRule, string>
>;

export type Wording = {
  starts_at: string;
  started_at: string;
  duration: string;
  ongoing_for: string;
  close: string;
  close_banner: string;
  affected_services: string;
  no_affected_services: string;
  view_latest_updates: string;
  badge: {
    major_incident: string;
    minor_incident: string;
    incident: string;
    maintenance: string;
    operational: string;
  };
  durations: {
    seconds: PluralForms;
    minutes: PluralForms;
    hours: PluralForms;
    days: PluralForms;
  };
};

export type Notice = {
  id: string;
  title: string;
  notice_type: 'maintenance' | 'incident' | 'info';
  starts_at: string;
  ends_at?: string | null;
  severity?: 'major' | 'minor' | '' | null;
  affected_services: { [key: string]: string[] };
};

export type NoticeState = 'planned' | 'ongoing';

export type NoticeWithState = Notice & { state: NoticeState };

export type Service = {
  id: string;
  name: string;
};

export type StatusPage = {
  current_status: {
    notice_type: 'maintenance' | 'incident' | null;
    severity: 'ok' | 'maintenance' | 'no_severity' | 'minor' | 'major';
  };
};

export type ErrorResponse = {
  error: string;
};
