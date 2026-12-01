import { useRef } from 'preact/hooks';
import { StatusResponse } from 'types/general';
import { wordingOf } from './wording';
import Tippy from '@tippyjs/react';
import { statusColors } from './helpers';

const Badge = ({
  data,
  config: {
    badge: { placement, theme }
  },
  element,
  tooltipContainer,
  options = {}
}: {
  data: StatusResponse;
  config: ReturnType<typeof window.StatusPalNextWidget.getConfig>;
  element: HTMLElement;
  tooltipContainer: HTMLElement;
  options?: { noEnterAnimation?: boolean };
}) => {
  const elementRef = useRef<HTMLElement>(element);

  const getTheme = () => {
    if (theme === 'auto')
      return window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    return theme;
  };

  const { status_page } = data;
  const tooltipText = () => {
    const { badge } = wordingOf(data);
    if (status_page.current_status.severity === 'major')
      return badge.major_incident;
    if (status_page.current_status.severity === 'minor')
      return badge.minor_incident;
    if (status_page.current_status.notice_type === 'incident')
      return badge.incident;
    if (status_page.current_status.notice_type === 'maintenance')
      return badge.maintenance;
    return badge.operational;
  };
  return (
    <Tippy
      content={tooltipText()}
      reference={elementRef}
      className="opacity-90"
      theme={getTheme()}
      placement={placement}
      appendTo={tooltipContainer}
    >
      <span
        className={`
          inline-block size-4 rounded-full relative
          ${!options.noEnterAnimation ? 'animate-[badge-enter_0.5s_cubic-bezier(0.34,1.56,0.64,1)]' : ''}
          ${statusColors(status_page.current_status.notice_type, status_page.current_status.severity)}
        `}
        {...(theme !== 'auto' ? { 'data-theme': theme } : {})}
      >
        <span
          className={`
            bg-inherit rounded-full animate-ping absolute inset-0
            ${status_page.current_status.severity === 'ok' ? 'opacity-30' : 'opacity-50'}
          `}
        />
      </span>
    </Tippy>
  );
};

export default Badge;
