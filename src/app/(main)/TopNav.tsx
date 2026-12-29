'use client';
import { useState } from 'react';
import { Icon, Row } from '@umami/react-zen';
import { useNavigation } from '@/components/hooks';
import { Minus } from '@/components/icons';
import { BoardSelect } from '@/components/input/BoardSelect';
import { LinkSelect } from '@/components/input/LinkSelect';
import { PixelSelect } from '@/components/input/PixelSelect';
import { TeamsButton } from '@/components/input/TeamsButton';
import { WebsiteSelect } from '@/components/input/WebsiteSelect';

export function TopNav() {
  const { websiteId, linkId, pixelId, boardId, teamId, router, renderUrl } = useNavigation();
  const [guideOpen, setGuideOpen] = useState(false);

  const navigateToEntity = (basePath: string, value: string | number | null) => {
    if (value === null || value === undefined || value === '') {
      return;
    }

    router.push(renderUrl(`${basePath}/${value}`, false));
  };

  const handleWebsiteChange = (value: string | number | null) => {
    navigateToEntity('/websites', value);
  };

  const handleLinkChange = (value: string | number | null) => {
    navigateToEntity('/links', value);
  };

  const handlePixelChange = (value: string | number | null) => {
    navigateToEntity('/pixels', value);
  };

  const handleBoardChange = (value: string | number | null) => {
    navigateToEntity('/boards', value);
  };

  return (
    <header
      aria-label="Workspace context"
      className="fl-shell-topbar"
      style={{ width: '100%', zIndex: 100 }}
    >
      <Row alignItems="center" style={{ minWidth: 0, justifySelf: 'start' }}>
        <TeamsButton />
        {(websiteId || linkId || pixelId || boardId) && (
          <>
            <Icon size="sm" color="muted" rotate={90} style={{ opacity: 0.7, margin: '0 6px' }}>
              <Minus />
            </Icon>
            {websiteId && (
              <WebsiteSelect
                websiteId={websiteId}
                teamId={teamId}
                includeTeams={!teamId}
                onChange={handleWebsiteChange}
                buttonProps={{
                  style: { minWidth: 200, maxWidth: 200 },
                }}
              />
            )}
            {linkId && (
              <LinkSelect
                linkId={linkId}
                teamId={teamId}
                onChange={handleLinkChange}
                buttonProps={{
                  className:
                    'border-transparent bg-transparent shadow-none hover:border-transparent hover:bg-interactive active:bg-interactive-hover',
                  style: { minHeight: 40, minWidth: 200, maxWidth: 200 },
                }}
              />
            )}
            {pixelId && (
              <PixelSelect
                pixelId={pixelId}
                teamId={teamId}
                onChange={handlePixelChange}
                buttonProps={{
                  className:
                    'border-transparent bg-transparent shadow-none hover:border-transparent hover:bg-interactive active:bg-interactive-hover',
                  style: { minHeight: 40, minWidth: 200, maxWidth: 200 },
                }}
              />
            )}
            {boardId && (
              <BoardSelect
                boardId={boardId}
                teamId={teamId}
                onChange={handleBoardChange}
                buttonProps={{
                  className:
                    'border-transparent bg-transparent shadow-none hover:border-transparent hover:bg-interactive active:bg-interactive-hover',
                  style: { minHeight: 40, minWidth: 200, maxWidth: 200 },
                }}
              />
            )}
          </>
        )}
      </Row>
      <div
        style={{
          fontSize: 13.5,
          fontWeight: 700,
          color: 'var(--fl-ink-strong)',
          letterSpacing: '-0.015em',
          justifySelf: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        FlowLens Analytics
      </div>
      <Row alignItems="center" justifyContent="flex-end" gap="2" style={{ justifySelf: 'end' }}>
        <button
          type="button"
          onClick={() => setGuideOpen(true)}
          className="fl-btn-outline"
          style={{ height: 32, padding: '0 12px', fontSize: 12 }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          Guide
        </button>
        <a
          href="/demo-store/index.html"
          target="_blank"
          rel="noreferrer"
          className="fl-pill-dark"
          style={{ height: 32, padding: '0 13px', fontSize: 12 }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
          </svg>
          Demo Site
        </a>
      </Row>
      {guideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="FlowLens Quick Guide"
          onClick={() => setGuideOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            background: 'rgba(15, 23, 42, 0.35)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            className="fl-card"
            style={{
              width: '100%',
              maxWidth: 520,
              padding: '24px 26px',
              background: 'rgba(255, 255, 255, 0.92)',
              color: 'var(--fl-ink-strong)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>FlowLens Quick Guide</h2>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="Close guide"
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontSize: 18,
                  cursor: 'pointer',
                  color: 'var(--fl-ink-muted)',
                  padding: '2px 6px',
                }}
              >
                ✕
              </button>
            </div>
            <ol style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13.5, lineHeight: 1.55 }}>
              <li>
                <strong>Add or Select a Website:</strong> Go to <em>Websites</em> (or click <strong>+</strong> on the left rail) to add a site and copy its tracking script, or open <strong>Demo Site</strong> to generate sample traffic.
              </li>
              <li>
                <strong>User Journeys:</strong> Inspect individual visitor sessions as interactive step-by-step graphs with loop detection and replay.
              </li>
              <li>
                <strong>Master Graph:</strong> View aggregated page-to-page navigation flows, transition weights, and drop-off insights across all sessions.
              </li>
              <li>
                <strong>ML Anomaly Detection:</strong> Train the local CPU-only <code>IsolationForest</code> model on recorded sessions to flag unusual or bot-like behavior.
              </li>
            </ol>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 18 }}>
              <button
                type="button"
                className="fl-pill-dark"
                onClick={() => setGuideOpen(false)}
                style={{ padding: '8px 16px', fontSize: 12 }}
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
