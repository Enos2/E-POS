
/**
 * =========================================================
 * PROJECT: E-POS
 * FILE: apps/web/src/App.tsx
 * PURPOSE: Initial responsive E-POS application dashboard.
 * =========================================================
 */

import { useState } from 'react';
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Boxes,
  ChevronDown,
  CircleHelp,
  Command,
  CreditCard,
  LayoutDashboard,
  Menu,
  Moon,
  Package,
  Search,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Sun,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import './App.css';

const navigation = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Point of sale', icon: ShoppingCart },
  { label: 'Products', icon: Package },
  { label: 'Inventory', icon: Boxes },
  { label: 'Sales', icon: ShoppingBag },
  { label: 'Customers', icon: Users },
  { label: 'Payments', icon: CreditCard },
  { label: 'Reports', icon: BarChart3 },
];

const metrics = [
  { label: "Today's revenue", value: 'KES 0.00', change: 'No sales yet', icon: Wallet },
  { label: 'Transactions', value: '0', change: 'Today', icon: ShoppingBag },
  { label: 'Products', value: '0', change: 'Add your catalogue', icon: Package },
  { label: 'Low stock items', value: '0', change: 'Inventory status', icon: Activity },
];

function App() {
  const [dark, setDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState('Overview');

  return (
    <div className={`app-shell ${dark ? 'theme-dark' : 'theme-light'}`}>
      {sidebarOpen && (
        <button
          className="mobile-backdrop"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Command size={21} /></div>
          <div>
            <strong>E-POS</strong>
            <span>BUSINESS PLATFORM</span>
          </div>
          <button className="icon-button mobile-close" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
            <X size={19} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <button className="business-switch">
          <span className="business-avatar">B</span>
          <span className="business-details">
            <strong>My Business</strong>
            <small>Setup required</small>
          </span>
          <ChevronDown size={16} />
        </button>

        <div className="nav-label">MANAGEMENT</div>
        <nav className="main-nav">
          {navigation.map(({ label, icon: Icon, active }) => (
            <button
              key={label}
              className={`nav-item ${activePage === label ? 'selected' : ''}`}
              onClick={() => {
                setActivePage(label);
                setSidebarOpen(false);
              }}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {active && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-spacer" />
        <div className="nav-label">PREFERENCES</div>
        <button className="nav-item" onClick={() => setActivePage('Settings')}>
          <Settings size={18} /><span>Settings</span>
        </button>
        <button className="nav-item" onClick={() => setActivePage('Help and support')}>
          <CircleHelp size={18} /><span>Help and support</span>
        </button>

        <div className="sidebar-footer">
          <div className="user-avatar">EO</div>
          <div className="user-details">
            <strong>Business owner</strong>
            <small>Account setup pending</small>
          </div>
          <button className="icon-button" aria-label="User menu"><ChevronDown size={16} /></button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Menu size={21} />
            </button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>{activePage}</strong></div>
          </div>
          <div className="topbar-actions">
            <div className="search-box">
              <Search size={16} />
              <span>Search anything...</span>
              <kbd>⌘ K</kbd>
            </div>
            <button className="icon-button theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle theme">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="icon-button notification-button" aria-label="Notifications">
              <Bell size={18} />
              <i />
            </button>
            <div className="topbar-date">KENYA <span>·</span> KES</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="live-dot" /> BUSINESS OVERVIEW</div>
              <h1>Good day. <span>Let's get you set up.</span></h1>
              <p>Your business operations, all in one place.</p>
            </div>
            <button className="primary-button" onClick={() => setActivePage('Point of sale')}>
              <ShoppingCart size={17} /> Open point of sale
            </button>
          </section>

          <section className="setup-banner">
            <div className="setup-icon"><Command size={22} /></div>
            <div className="setup-copy">
              <strong>Your workspace is ready for configuration</strong>
              <p>Set up your business profile, add products and invite your team to start using E-POS.</p>
            </div>
            <button className="setup-action" onClick={() => setActivePage('Settings')}>
              Configure business <ArrowUpRight size={16} />
            </button>
          </section>

          <section className="metrics-grid">
            {metrics.map(({ label, value, change, icon: Icon }, index) => (
              <article className="metric-card" key={label}>
                <div className="metric-top">
                  <span>{label}</span>
                  <div className="metric-icon"><Icon size={18} /></div>
                </div>
                <strong className="metric-value">{value}</strong>
                <div className="metric-foot">
                  {index === 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  <span>{change}</span>
                </div>
              </article>
            ))}
          </section>

          <section className="dashboard-grid">
            <article className="panel sales-panel">
              <div className="panel-heading">
                <div><h2>Sales performance</h2><p>Revenue overview for your business</p></div>
                <button className="period-button">This week <ChevronDown size={15} /></button>
              </div>
              <div className="empty-chart">
                <div className="chart-graphic">
                  <div className="chart-line" />
                  <div className="chart-line" />
                  <div className="chart-line" />
                  <div className="chart-line" />
                  <div className="chart-empty-icon"><BarChart3 size={25} /></div>
                </div>
                <strong>No sales data yet</strong>
                <span>Your sales activity will appear here once you make your first sale.</span>
              </div>
            </article>

            <article className="panel activity-panel">
              <div className="panel-heading">
                <div><h2>Recent activity</h2><p>Latest business transactions</p></div>
                <button className="text-action">View all</button>
              </div>
              <div className="empty-activity">
                <div className="activity-icon"><Activity size={21} /></div>
                <strong>Nothing to show yet</strong>
                <span>New sales and business activity will appear here.</span>
              </div>
            </article>
          </section>

          <footer className="page-footer">
            <span>© 2026 E-POS Platform</span>
            <span>Built for business <i>·</i> Kenya first</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;

/**
 * ================= END OF FILE ==========================
 * PROJECT: E-POS
 * LOCATION: apps/web/src/App.tsx
 * =========================================================
 */
