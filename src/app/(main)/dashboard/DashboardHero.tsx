'use client';
import { useState } from 'react';
import { useLoginQuery, useNavigation, useUserWebsitesQuery } from '@/components/hooks';

interface DashboardHeroProps {
  onOpenStudio: () => void;
}

const VIEW_TABS = [
  { id: 'overview', label: 'Overview', desc: 'Live traffic KPIs, pageviews, referrers, and device breakdowns.' },
  { id: 'journeys', label: 'User Journeys', desc: 'Chronological session paths with loop detection and step-by-step replay.' },
  { id: 'graph', label: 'Master Graph', desc: 'Aggregated Directly-Follows Graph with transition weights and drop-offs.' },
  { id: 'anomalies', label: 'ML Anomalies', desc: 'Local CPU-only Isolation Forest scoring across 15 behavioral features.' },
  { id: 'sessions', label: 'Sessions', desc: 'Individual session metadata, countries, browsers, and event traces.' },
] as const;

export function DashboardHero({ onOpenStudio }: DashboardHeroProps) {
  const { user } = useLoginQuery();
  const { router, renderUrl } = useNavigation();
  const { data: userWebsites } = useUserWebsitesQuery({}, { pageSize: 10 });
  const [activeTab, setActiveTab] = useState<(typeof VIEW_TABS)[number]['id']>('overview');
  const [search, setSearch] = useState('');

  const websiteList: Array<{ id: string; name: string }> = userWebsites?.data || [];
  const savedSiteId =
    typeof window !== 'undefined' ? localStorage.getItem('flowlens_studio_website_id') : null;
  const activeSite =
    websiteList.find(w => w.id === savedSiteId) ||
    websiteList.find(w => w.name.includes('FlowLens Demo Store')) ||
    websiteList[0];

  const sitePath = (subpath: string) =>
    activeSite ? renderUrl(`/websites/${activeSite.id}/${subpath}`, false) : renderUrl('/websites', false);

  const displayName = user?.username
    ? user.username.charAt(0).toUpperCase() + user.username.slice(1)
    : 'Admin';

  const quickLinks = [
    { label: 'User Journeys', sub: 'Session paths & replay', href: sitePath('user-journey') },
    { label: 'Master Graph', sub: 'Navigation DFG discovery', href: sitePath('master-graph') },
    { label: 'ML Anomalies', sub: 'Isolation Forest scoring', href: sitePath('anomalies') },
    { label: 'Sessions', sub: 'Recorded visitor traces', href: sitePath('sessions') },
    { label: 'Websites', sub: 'Manage tracked domains', href: renderUrl('/websites', false) },
    { label: 'Boards', sub: 'Custom analytics boards', href: renderUrl('/boards', false) },
    { label: 'Settings', sub: 'Profile, teams & API keys', href: renderUrl('/settings', false) },
  ];

  const filteredLinks = quickLinks.filter(
    item =>
      !search.trim() ||
      item.label.toLowerCase().includes(search.toLowerCase()) ||
      item.sub.toLowerCase().includes(search.toLowerCase()),
  );

  const launchTab = (id: (typeof VIEW_TABS)[number]['id']) => {
    if (id === 'overview') onOpenStudio();
    else if (id === 'journeys') router.push(sitePath('user-journey'));
    else if (id === 'graph') router.push(sitePath('master-graph'));
    else if (id === 'anomalies') router.push(sitePath('anomalies'));
    else if (id === 'sessions') router.push(sitePath('sessions'));
  };

  return (
    <div
      style={{
        width: '100%',
        maxWidth: 1120,
        margin: '0 auto',
        padding: '24px 24px 48px',
        display: 'flex',
        flexDirection: 'column',
        gap: 44,
      }}
    >
      {/* Top Announcement Pill */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          type="button"
          onClick={() => router.push(sitePath('anomalies'))}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            height: 34,
            padding: '0 16px',
            borderRadius: 9999,
            border: '1px solid rgba(31, 28, 25, 0.1)',
            background: '#f5dba9',
            color: '#1f1c19',
            fontSize: 12.5,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#2f6f4e',
              display: 'inline-block',
            }}
          />
          <span>
            Local Isolation Forest ML is active{activeSite ? ` on ${activeSite.name}` : ''} →
          </span>
        </button>
      </div>

      {/* Section 1: Split Hero */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(290px, 0.85fr) minmax(320px, 1.15fr)',
          gap: 36,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <h1
            style={{
              margin: 0,
              fontSize: 'clamp(36px, 4.4vw, 52px)',
              lineHeight: 1.04,
              fontWeight: 800,
              letterSpacing: '-0.035em',
              color: '#1f1c19',
            }}
          >
            Analytics
            <br />
            system for
            <br />
            teams run by
            <br />
            nerds
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 15,
              lineHeight: 1.55,
              color: '#5c554e',
              maxWidth: 380,
            }}
          >
            Welcome, {displayName}. FlowLens brings user journeys, aggregated navigation graphs,
            and CPU-only ML anomaly detection into one modular workspace.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 4 }}>
            <button type="button" className="fl-pill-dark" onClick={onOpenStudio}>
              Open Studio
            </button>
            <button
              type="button"
              className="fl-btn-outline"
              onClick={() => router.push(sitePath('user-journey'))}
            >
              Explore Journeys
            </button>
          </div>
        </div>

        {/* Right Workspace Preview Frame */}
        <div
          style={{
            background: '#fffdf9',
            border: '1px solid rgba(31, 28, 25, 0.12)',
            borderRadius: 14,
            boxShadow: '0 18px 46px rgba(31, 28, 25, 0.08)',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: '168px 1fr',
            minHeight: 336,
          }}
        >
          <div
            style={{
              background: '#faf4ea',
              borderRight: '1px solid rgba(31, 28, 25, 0.08)',
              padding: '14px 10px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 13, color: '#1f1c19', padding: '4px 10px 10px' }}>
              FlowLens
            </div>
            {[
              { label: 'Websites', path: renderUrl('/websites', false) },
              { label: 'User Journeys', path: sitePath('user-journey'), active: true },
              { label: 'Master Graph', path: sitePath('master-graph') },
              { label: 'ML Anomalies', path: sitePath('anomalies') },
              { label: 'Sessions', path: sitePath('sessions') },
              { label: 'Boards', path: renderUrl('/boards', false) },
            ].map(item => (
              <button
                key={item.label}
                type="button"
                onClick={() => router.push(item.path)}
                style={{
                  textAlign: 'left',
                  height: 30,
                  padding: '0 10px',
                  borderRadius: 6,
                  border: 'none',
                  background: item.active ? '#fcead2' : 'transparent',
                  color: '#1f1c19',
                  fontWeight: item.active ? 700 : 500,
                  fontSize: 12,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            style={{
              padding: '16px 18px',
              background:
                'radial-gradient(rgba(31, 28, 25, 0.07) 1px, transparent 1px) 0 0 / 16px 16px, #fffdf9',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 11.5,
                color: '#7a7168',
                borderBottom: '1px solid rgba(31, 28, 25, 0.07)',
                paddingBottom: 8,
              }}
            >
              <span>{activeSite ? activeSite.name : 'Workspace'} / Behavioral Map</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#2f6f4e', fontWeight: 600 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#2f6f4e', display: 'inline-block' }} />
                ML Ready
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, margin: '14px 0' }}>
              {[
                { title: 'User Journeys', desc: 'Step-by-step session paths & loops.', bg: '#e2f0d9', onClick: () => router.push(sitePath('user-journey')) },
                { title: 'Master Graph', desc: 'Aggregated flow & drop-off discovery.', bg: '#fce5cd', onClick: () => router.push(sitePath('master-graph')) },
                { title: 'ML Anomalies', desc: 'Isolation Forest scoring & spikes.', bg: '#f4cccc', onClick: () => router.push(sitePath('anomalies')) },
                { title: 'FlowLens Studio', desc: 'Full KPIs, traffic & live metrics.', bg: '#cfe2f3', onClick: onOpenStudio },
              ].map(card => (
                <button
                  key={card.title}
                  type="button"
                  onClick={card.onClick}
                  style={{
                    textAlign: 'left',
                    padding: '14px',
                    borderRadius: 8,
                    border: '1px solid rgba(31, 28, 25, 0.08)',
                    background: card.bg,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                    boxShadow: '0 3px 10px rgba(31, 28, 25, 0.04)',
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: 12.5, color: '#1f1c19' }}>{card.title}</span>
                  <span style={{ fontSize: 11.5, color: '#4a433d', lineHeight: 1.4 }}>{card.desc}</span>
                </button>
              ))}
            </div>

            <div style={{ fontSize: 11, color: '#7a7168', textAlign: 'right' }}>
              Click any module card to launch
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Centered Editorial Divider */}
      <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto' }}>
        <h2 style={{ margin: '0 0 8px', fontSize: 'clamp(22px, 2.8vw, 30px)', fontWeight: 800, letterSpacing: '-0.025em', color: '#1f1c19' }}>
          Tell it how you want to explore — and FlowLens adapts.
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: '#5c554e' }}>
          Switch between individual traces, aggregated graphs, and local anomaly detection without leaving the workspace.
        </p>
      </div>

      {/* Section 3: Views Showcase Card ("The Core") */}
      <div className="fl-bento-card" style={{ padding: '20px 24px 24px' }}>
        <div className="fl-bento-header">
          <h3 className="fl-bento-title">Behavioral Views</h3>
          <span className="fl-bento-tag">The Core</span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {VIEW_TABS.map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`fl-view-tab ${activeTab === tab.id ? 'fl-view-tab-active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            padding: '18px 20px',
            borderRadius: 10,
            border: '1px solid rgba(31, 28, 25, 0.08)',
            background: '#faf4ea',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: '#1f1c19' }}>
              {VIEW_TABS.find(t => t.id === activeTab)?.label}
            </div>
            <div style={{ fontSize: 13, color: '#5c554e' }}>
              {VIEW_TABS.find(t => t.id === activeTab)?.desc}
            </div>
          </div>
          <button
            type="button"
            className="fl-pill-dark"
            onClick={() => launchTab(activeTab)}
          >
            Open {VIEW_TABS.find(t => t.id === activeTab)?.label} →
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 2 }}>
          <span style={{ background: '#4e9aa8', color: '#fff', padding: '5px 12px', borderRadius: 6, fontSize: 11.5, fontWeight: 600 }}>
            Cookie-less tracking
          </span>
          <span style={{ background: '#9b7ec4', color: '#fff', padding: '5px 12px', borderRadius: 6, fontSize: 11.5, fontWeight: 600 }}>
            Directly-Follows Graph
          </span>
          <span style={{ background: '#6c7246', color: '#fff', padding: '5px 12px', borderRadius: 6, fontSize: 11.5, fontWeight: 600 }}>
            CPU-only Isolation Forest
          </span>
        </div>
      </div>

      {/* Section 4: 3-Column Bento Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18 }}>
        <div className="fl-bento-card">
          <div className="fl-bento-header">
            <h3 className="fl-bento-title">Event Pipeline</h3>
            <span className="fl-bento-tag">The Machine</span>
          </div>
          <div style={{ fontSize: 13, color: '#5c554e', lineHeight: 1.5 }}>
            Captures pageviews and custom events via <code>/script.js</code> into PostgreSQL in real time.
          </div>
          <div style={{ marginTop: 'auto', paddingTop: 6 }}>
            <button type="button" className="fl-btn-outline" onClick={() => router.push(renderUrl('/websites', false))}>
              Manage Websites
            </button>
          </div>
        </div>

        <div className="fl-bento-card">
          <div className="fl-bento-header">
            <h3 className="fl-bento-title">Anomaly Scoring</h3>
            <span className="fl-bento-tag">The Math</span>
          </div>
          <div style={{ fontSize: 13, color: '#5c554e', lineHeight: 1.5 }}>
            Extracts 15 behavioral features per session and scores outliers with local scikit-learn models.
          </div>
          <div style={{ marginTop: 'auto', paddingTop: 6 }}>
            <button type="button" className="fl-btn-outline" onClick={() => router.push(sitePath('anomalies'))}>
              View Anomalies
            </button>
          </div>
        </div>

        <div className="fl-bento-card">
          <div className="fl-bento-header">
            <h3 className="fl-bento-title">Access Roles</h3>
            <span className="fl-bento-tag">The Keys</span>
          </div>
          <div style={{ fontSize: 13, color: '#5c554e', lineHeight: 1.5 }}>
            Full RBAC inherited from Umami with admin, user, view-only, and team-level permissions.
          </div>
          <div style={{ marginTop: 'auto', paddingTop: 6 }}>
            <button type="button" className="fl-btn-outline" onClick={() => router.push(renderUrl('/admin/users', false))}>
              Manage Users
            </button>
          </div>
        </div>
      </div>

      {/* Section 5: Smart Search & Quick Jump ("The Light") */}
      <div className="fl-bento-card">
        <div className="fl-bento-header">
          <h3 className="fl-bento-title">Smart Jump</h3>
          <span className="fl-bento-tag">The Light</span>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            height: 44,
            padding: '0 14px',
            borderRadius: 10,
            border: '1px solid rgba(31, 28, 25, 0.16)',
            background: '#faf4ea',
          }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#7a7168" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Jump to Journeys, Master Graph, Anomalies, Websites, Settings..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: 13.5,
              color: '#1f1c19',
            }}
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              style={{ border: 'none', background: 'transparent', color: '#7a7168', cursor: 'pointer', fontSize: 13 }}
            >
              ✕
            </button>
          )}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
          {filteredLinks.map(item => (
            <button
              key={item.label}
              type="button"
              onClick={() => router.push(item.href)}
              style={{
                textAlign: 'left',
                padding: '12px 14px',
                borderRadius: 8,
                border: '1px solid rgba(31, 28, 25, 0.09)',
                background: '#fffdf9',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              <span style={{ fontWeight: 700, fontSize: 13, color: '#1f1c19' }}>{item.label}</span>
              <span style={{ fontSize: 12, color: '#7a7168' }}>{item.sub}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Section 6: Clean Editorial Footer */}
      <footer
        style={{
          borderTop: '1px solid rgba(31, 28, 25, 0.1)',
          paddingTop: 28,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 24,
          fontSize: 12.5,
          color: '#5c554e',
        }}
      >
        <div>
          <div style={{ fontWeight: 800, fontSize: 15, color: '#1f1c19', marginBottom: 6 }}>FlowLens</div>
          <div style={{ lineHeight: 1.5 }}>Behavioral analytics &amp; local ML anomaly detection built on Umami v3.5.0.</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          <div style={{ fontWeight: 700, color: '#1f1c19' }}>Analytics</div>
          <button type="button" onClick={onOpenStudio} style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', color: '#5c554e', cursor: 'pointer', fontSize: 12.5 }}>FlowLens Studio</button>
          <button type="button" onClick={() => router.push(sitePath('user-journey'))} style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', color: '#5c554e', cursor: 'pointer', fontSize: 12.5 }}>User Journeys</button>
          <button type="button" onClick={() => router.push(sitePath('master-graph'))} style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', color: '#5c554e', cursor: 'pointer', fontSize: 12.5 }}>Master Graph</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          <div style={{ fontWeight: 700, color: '#1f1c19' }}>ML &amp; Data</div>
          <button type="button" onClick={() => router.push(sitePath('anomalies'))} style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', color: '#5c554e', cursor: 'pointer', fontSize: 12.5 }}>ML Anomalies</button>
          <button type="button" onClick={() => router.push(sitePath('sessions'))} style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', color: '#5c554e', cursor: 'pointer', fontSize: 12.5 }}>Sessions</button>
          <a href="/demo-store/index.html" target="_blank" rel="noreferrer" style={{ color: '#5c554e', textDecoration: 'none' }}>Demo Site</a>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          <div style={{ fontWeight: 700, color: '#1f1c19' }}>Workspace</div>
          <button type="button" onClick={() => router.push(renderUrl('/websites', false))} style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', color: '#5c554e', cursor: 'pointer', fontSize: 12.5 }}>Websites</button>
          <button type="button" onClick={() => router.push(renderUrl('/boards', false))} style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', color: '#5c554e', cursor: 'pointer', fontSize: 12.5 }}>Boards</button>
          <button type="button" onClick={() => router.push(renderUrl('/settings', false))} style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', color: '#5c554e', cursor: 'pointer', fontSize: 12.5 }}>Settings</button>
        </div>
      </footer>
    </div>
  );
}
