import type { CSSProperties, ReactNode } from 'react';
import { cx } from '@/lib/utils';

/**
 * Device frames for the showcase samples (D-064). The screen is a CSS container and the sample
 * inside is sized in em of the container width, so a sample scales as one picture at any size.
 * The whole frame is one image to assistive tech (role="img" + label); its loops run only while it
 * is on screen ([data-loop] → data-playing), pause on hover, and never run with reduced motion.
 */

export function BrowserMock({
  url,
  label,
  dark = false,
  live = true,
  children,
  className,
  style,
}: {
  url: string;
  label: string;
  dark?: boolean;
  /** false when a parent composition runs the loop for several frames at once */
  live?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={cx('mk-browser', live && 'mk-live', dark && 'mk-browser-dark', className)}
      style={style}
      role="img"
      aria-label={label}
      data-loop={live ? '' : undefined}
    >
      <div className="mk-chrome">
        <span className="mk-chrome-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mk-url">
          <svg viewBox="0 0 12 12" fill="currentColor">
            <path d="M3.5 5V3.8a2.5 2.5 0 0 1 5 0V5h.4c.6 0 1.1.5 1.1 1.1v3.8c0 .6-.5 1.1-1.1 1.1H3.1C2.5 11 2 10.5 2 9.9V6.1C2 5.5 2.5 5 3.1 5h.4Zm1.2 0h2.6V3.8a1.3 1.3 0 0 0-2.6 0V5Z" />
          </svg>
          {url}
        </span>
      </div>
      <div className="mk-screen">{children}</div>
    </div>
  );
}

export function PhoneMock({
  label,
  dark = false,
  live = true,
  children,
  className,
  style,
}: {
  label: string;
  /** Light status-bar text for dark screens */
  dark?: boolean;
  live?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cx('mk-phone', live && 'mk-live', className)} style={style} role="img" aria-label={label} data-loop={live ? '' : undefined}>
      <div className="mk-phone-body">
        <div className="mk-phone-screen">
          <div className={cx('mk-app', dark && 'mk-app-dark')}>
            <div className="mk-status">
              <span className="mk-status-time">9:41</span>
              <span className="mk-island" />
              <span className="mk-status-icons">
                <svg viewBox="0 0 18 12" fill="currentColor">
                  <rect x="0" y="8" width="3" height="4" rx="1" />
                  <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
                  <rect x="10" y="3" width="3" height="9" rx="1" />
                  <rect x="15" y="0" width="3" height="12" rx="1" />
                </svg>
                <svg viewBox="0 0 16 12" fill="currentColor">
                  <path d="M8 2.3c2.3 0 4.4.9 6 2.4l1.2-1.2A10.2 10.2 0 0 0 8 .6C5.2.6 2.7 1.7.8 3.5L2 4.7a8.5 8.5 0 0 1 6-2.4Zm0 3.4c1.4 0 2.6.5 3.6 1.4l1.2-1.2A6.8 6.8 0 0 0 8 4c-1.9 0-3.6.7-4.8 1.9l1.2 1.2c1-.9 2.2-1.4 3.6-1.4Zm0 3.4c.5 0 1 .2 1.3.6L8 11 6.7 9.7c.3-.4.8-.6 1.3-.6Z" />
                </svg>
                <svg viewBox="0 0 27 12">
                  <rect x="0.5" y="0.5" width="23" height="11" rx="3.2" fill="none" stroke="currentColor" opacity="0.4" />
                  <rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor" />
                  <path d="M25 4v4c.8-.3 1.3-1.1 1.3-2S25.8 4.3 25 4Z" fill="currentColor" opacity="0.45" />
                </svg>
              </span>
            </div>
            {children}
            <span className="mk-home-ind" />
          </div>
        </div>
      </div>
    </div>
  );
}
