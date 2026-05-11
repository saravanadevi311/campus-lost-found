import { useState, useEffect, useRef } from 'react';

// ─── Design System ────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --surface: #12121a;
    --surface2: #1a1a26;
    --border: #2a2a3e;
    --accent: #7c6fff;
    --accent2: #ff6b6b;
    --accent3: #4ecdc4;
    --gold: #ffd166;
    --text: #e8e8f0;
    --text-muted: #7878a0;
    --text-dim: #4a4a6a;
    --success: #06d6a0;
    --warning: #ffd166;
    --danger: #ff6b6b;
    --radius: 16px;
    --radius-sm: 8px;
    --shadow: 0 8px 32px rgba(0,0,0,0.4);
    --shadow-accent: 0 0 40px rgba(124,111,255,0.15);
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    overflow-x: hidden;
  }

  .app { display: flex; flex-direction: column; min-height: 100vh; }

  /* ── Scrollbar ── */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

  /* ── Noise overlay ── */
  .noise::after {
    content: '';
    position: fixed; inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 9999;
    opacity: 0.4;
  }

  /* ── Typography ── */
  .font-display { font-family: 'Syne', sans-serif; }

  /* ── Sidebar ── */
  .sidebar {
    position: fixed; left: 0; top: 0; bottom: 0;
    width: 240px;
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex; flex-direction: column;
    z-index: 100;
    transition: transform 0.3s ease;
  }
  .sidebar-logo {
    padding: 28px 24px 20px;
    border-bottom: 1px solid var(--border);
  }
  .logo-mark {
    display: inline-flex; align-items: center; gap: 10px;
  }
  .logo-icon {
    width: 36px; height: 36px;
    background: linear-gradient(135deg, var(--accent), var(--accent3));
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
  }
  .logo-text {
    font-family: 'Syne', sans-serif;
    font-weight: 800; font-size: 16px;
    color: var(--text);
    line-height: 1.1;
  }
  .logo-sub { font-size: 10px; color: var(--text-muted); font-weight: 400; letter-spacing: 0.08em; text-transform: uppercase; }

  .sidebar-nav { padding: 16px 12px; flex: 1; overflow-y: auto; }
  .nav-section-label {
    font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--text-dim); font-weight: 500;
    padding: 8px 12px 6px; margin-top: 8px;
  }
  .nav-item {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 12px; border-radius: var(--radius-sm);
    cursor: pointer; transition: all 0.15s ease;
    font-size: 14px; font-weight: 400; color: var(--text-muted);
    border: none; background: none; width: 100%; text-align: left;
  }
  .nav-item:hover { background: var(--surface2); color: var(--text); }
  .nav-item.active {
    background: rgba(124,111,255,0.12);
    color: var(--accent);
    font-weight: 500;
  }
  .nav-item .icon { font-size: 16px; width: 20px; text-align: center; }
  .nav-badge {
    margin-left: auto;
    background: var(--accent2);
    color: white;
    font-size: 10px; font-weight: 700;
    padding: 2px 6px; border-radius: 10px;
  }

  .sidebar-footer {
    padding: 16px 12px;
    border-top: 1px solid var(--border);
  }
  .user-pill {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 12px; border-radius: var(--radius-sm);
    cursor: pointer; background: var(--surface2);
  }
  .avatar {
    width: 32px; height: 32px; border-radius: 50%;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 700; color: white; flex-shrink: 0;
  }
  .user-name { font-size: 13px; font-weight: 500; }
  .user-role { font-size: 11px; color: var(--text-muted); }

  /* ── Main ── */
  .main { margin-left: 240px; flex: 1; display: flex; flex-direction: column; }

  /* ── Header ── */
  .header {
    position: sticky; top: 0;
    background: rgba(10,10,15,0.8);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    padding: 0 32px;
    height: 64px;
    display: flex; align-items: center; gap: 16px;
    z-index: 50;
  }
  .header-title {
    font-family: 'Syne', sans-serif;
    font-size: 18px; font-weight: 700;
    flex: 1;
  }
  .search-bar {
    display: flex; align-items: center; gap: 8px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 8px 14px;
    width: 280px;
    transition: border-color 0.2s;
  }
  .search-bar:focus-within { border-color: var(--accent); }
  .search-bar input {
    background: none; border: none; outline: none;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px; color: var(--text); width: 100%;
  }
  .search-bar input::placeholder { color: var(--text-dim); }
  .search-icon { color: var(--text-dim); font-size: 14px; }

  /* ── Content ── */
  .content { padding: 32px; flex: 1; }

  /* ── Cards ── */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 24px;
  }
  .card-sm { padding: 16px; }

  /* ── Stats grid ── */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 28px;
  }
  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 20px 24px;
    position: relative; overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .stat-card:hover { transform: translateY(-2px); box-shadow: var(--shadow); }
  .stat-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 2px;
  }
  .stat-card.blue::before { background: linear-gradient(90deg, var(--accent), transparent); }
  .stat-card.red::before { background: linear-gradient(90deg, var(--accent2), transparent); }
  .stat-card.green::before { background: linear-gradient(90deg, var(--success), transparent); }
  .stat-card.gold::before { background: linear-gradient(90deg, var(--gold), transparent); }
  .stat-number {
    font-family: 'Syne', sans-serif;
    font-size: 32px; font-weight: 800;
    line-height: 1;
    margin-bottom: 6px;
  }
  .stat-label { font-size: 12px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.06em; }
  .stat-icon {
    position: absolute; right: 20px; top: 50%;
    transform: translateY(-50%);
    font-size: 32px; opacity: 0.12;
  }
  .stat-change { font-size: 11px; margin-top: 6px; }
  .stat-change.up { color: var(--success); }
  .stat-change.dn { color: var(--danger); }

  /* ── Two col layout ── */
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .three-col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }

  /* ── Section header ── */
  .section-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 16px;
  }
  .section-title {
    font-family: 'Syne', sans-serif;
    font-size: 15px; font-weight: 700;
  }

  /* ── Item Cards ── */
  .item-card {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 14px;
    display: flex; gap: 12px;
    align-items: flex-start;
    transition: all 0.2s;
    cursor: pointer;
  }
  .item-card:hover {
    border-color: var(--accent);
    background: rgba(124,111,255,0.05);
  }
  .item-emoji {
    width: 44px; height: 44px;
    background: var(--surface);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px; flex-shrink: 0;
  }
  .item-info { flex: 1; min-width: 0; }
  .item-title { font-size: 14px; font-weight: 500; margin-bottom: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .item-meta { font-size: 12px; color: var(--text-muted); display: flex; gap: 8px; flex-wrap: wrap; }
  .item-tag {
    display: inline-flex; align-items: center;
    padding: 2px 8px; border-radius: 20px;
    font-size: 11px; font-weight: 500;
    letter-spacing: 0.03em;
  }
  .tag-lost { background: rgba(255,107,107,0.15); color: var(--accent2); }
  .tag-found { background: rgba(78,205,196,0.15); color: var(--accent3); }
  .tag-claimed { background: rgba(255,209,102,0.15); color: var(--gold); }
  .tag-resolved { background: rgba(6,214,160,0.15); color: var(--success); }
  .tag-pending { background: rgba(124,111,255,0.15); color: var(--accent); }

  /* ── Btn ── */
  .btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 9px 18px;
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 500;
    border: none; cursor: pointer;
    transition: all 0.15s ease;
  }
  .btn-primary {
    background: var(--accent);
    color: white;
  }
  .btn-primary:hover { background: #9688ff; transform: translateY(-1px); }
  .btn-ghost {
    background: transparent;
    color: var(--text-muted);
    border: 1px solid var(--border);
  }
  .btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
  .btn-danger { background: rgba(255,107,107,0.15); color: var(--accent2); border: 1px solid rgba(255,107,107,0.2); }
  .btn-success { background: rgba(6,214,160,0.15); color: var(--success); border: 1px solid rgba(6,214,160,0.2); }
  .btn-sm { padding: 6px 12px; font-size: 12px; }
  .btn-xs { padding: 4px 10px; font-size: 11px; }

  /* ── Table ── */
  .table { width: 100%; border-collapse: collapse; }
  .table th {
    text-align: left; padding: 10px 14px;
    font-size: 11px; text-transform: uppercase; letter-spacing: 0.07em;
    color: var(--text-dim); font-weight: 500;
    border-bottom: 1px solid var(--border);
  }
  .table td {
    padding: 12px 14px;
    font-size: 13px;
    border-bottom: 1px solid rgba(42,42,62,0.5);
    vertical-align: middle;
  }
  .table tr:hover td { background: var(--surface2); }
  .table tr:last-child td { border-bottom: none; }

  /* ── Form ── */
  .form-group { margin-bottom: 18px; }
  .form-label { display: block; font-size: 12px; font-weight: 500; color: var(--text-muted); margin-bottom: 6px; letter-spacing: 0.03em; }
  .form-input, .form-select, .form-textarea {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 10px 14px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px; color: var(--text);
    outline: none;
    transition: border-color 0.2s;
  }
  .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--accent); }
  .form-input::placeholder, .form-textarea::placeholder { color: var(--text-dim); }
  .form-select option { background: var(--surface2); }
  .form-textarea { resize: vertical; min-height: 100px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

  /* ── Modal ── */
  .modal-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.7);
    backdrop-filter: blur(4px);
    z-index: 200;
    display: flex; align-items: center; justify-content: center;
    padding: 20px;
    animation: fadeIn 0.15s ease;
  }
  .modal {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    width: 100%; max-width: 560px;
    max-height: 90vh; overflow-y: auto;
    box-shadow: 0 24px 80px rgba(0,0,0,0.6);
    animation: slideUp 0.2s ease;
  }
  .modal-header {
    padding: 24px 24px 0;
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 20px;
  }
  .modal-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; }
  .modal-close {
    width: 32px; height: 32px;
    display: flex; align-items: center; justify-content: center;
    background: var(--surface2); border: 1px solid var(--border);
    border-radius: 8px; cursor: pointer; color: var(--text-muted);
    font-size: 16px; transition: all 0.15s;
  }
  .modal-close:hover { border-color: var(--accent2); color: var(--accent2); }
  .modal-body { padding: 0 24px 24px; }
  .modal-footer {
    padding: 16px 24px;
    border-top: 1px solid var(--border);
    display: flex; gap: 10px; justify-content: flex-end;
  }

  /* ── Activity feed ── */
  .activity-item {
    display: flex; gap: 12px; align-items: flex-start;
    padding: 12px 0;
    border-bottom: 1px solid rgba(42,42,62,0.5);
  }
  .activity-item:last-child { border-bottom: none; }
  .activity-dot {
    width: 8px; height: 8px; border-radius: 50%;
    flex-shrink: 0; margin-top: 5px;
  }
  .activity-text { font-size: 13px; line-height: 1.5; }
  .activity-time { font-size: 11px; color: var(--text-dim); margin-top: 2px; }

  /* ── Map placeholder ── */
  .location-badge {
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 11px; color: var(--text-muted);
  }

  /* ── Tabs ── */
  .tabs { display: flex; gap: 4px; background: var(--surface2); padding: 4px; border-radius: var(--radius-sm); margin-bottom: 20px; }
  .tab {
    flex: 1; padding: 8px 16px;
    text-align: center; font-size: 13px; font-weight: 500;
    border-radius: 6px; cursor: pointer;
    color: var(--text-muted); border: none; background: none;
    transition: all 0.15s;
  }
  .tab.active { background: var(--surface); color: var(--text); box-shadow: 0 2px 8px rgba(0,0,0,0.2); }

  /* ── Chip filters ── */
  .chip-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
  .chip {
    padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 500;
    border: 1px solid var(--border); background: var(--surface2);
    color: var(--text-muted); cursor: pointer; transition: all 0.15s;
  }
  .chip.active, .chip:hover { border-color: var(--accent); color: var(--accent); background: rgba(124,111,255,0.1); }

  /* ── Progress bar ── */
  .progress-bar { height: 6px; background: var(--surface2); border-radius: 3px; overflow: hidden; }
  .progress-fill { height: 100%; border-radius: 3px; transition: width 0.6s ease; }

  /* ── Animations ── */
  @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
  @keyframes slideUp { from { transform: translateY(16px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
  @keyframes pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.5 } }

  .pulse { animation: pulse 2s infinite; }

  /* ── Auth screen ── */
  .auth-screen {
    min-height: 100vh;
    display: flex; align-items: center; justify-content: center;
    background: var(--bg);
    position: relative; overflow: hidden;
  }
  .auth-bg {
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at 30% 50%, rgba(124,111,255,0.08) 0%, transparent 60%),
                radial-gradient(ellipse at 70% 30%, rgba(78,205,196,0.05) 0%, transparent 50%);
  }
  .auth-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 24px;
    padding: 40px;
    width: 100%; max-width: 420px;
    position: relative; z-index: 1;
    box-shadow: 0 32px 80px rgba(0,0,0,0.5);
  }
  .auth-logo { text-align: center; margin-bottom: 32px; }
  .auth-logo-icon {
    width: 56px; height: 56px;
    background: linear-gradient(135deg, var(--accent), var(--accent3));
    border-radius: 16px;
    display: flex; align-items: center; justify-content: center;
    font-size: 28px; margin: 0 auto 12px;
  }
  .auth-title { font-family: 'Syne', sans-serif; font-size: 24px; font-weight: 800; text-align: center; margin-bottom: 4px; }
  .auth-sub { font-size: 14px; color: var(--text-muted); text-align: center; margin-bottom: 32px; }
  .auth-divider { text-align: center; font-size: 12px; color: var(--text-dim); margin: 16px 0; position: relative; }
  .auth-divider::before, .auth-divider::after {
    content: ''; position: absolute; top: 50%;
    width: 40%; height: 1px; background: var(--border);
  }
  .auth-divider::before { left: 0; }
  .auth-divider::after { right: 0; }
  .auth-switch { text-align: center; font-size: 13px; color: var(--text-muted); margin-top: 16px; }
  .auth-link { color: var(--accent); cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }

  /* ── Detail view ── */
  .detail-hero {
    background: var(--surface2); border-radius: var(--radius);
    padding: 28px; margin-bottom: 20px;
    display: flex; gap: 20px; align-items: flex-start;
  }
  .detail-emoji { font-size: 52px; }
  .detail-title { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 700; margin-bottom: 8px; }
  .detail-meta { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 12px; }

  /* ─ Claim steps ── */
  .claim-step {
    display: flex; gap: 12px; padding: 12px 0;
    border-bottom: 1px solid rgba(42,42,62,0.5);
    align-items: center;
  }
  .claim-step:last-child { border-bottom: none; }
  .step-num {
    width: 28px; height: 28px;
    border-radius: 50%; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 700;
  }
  .step-done { background: rgba(6,214,160,0.2); color: var(--success); }
  .step-active { background: rgba(124,111,255,0.2); color: var(--accent); }
  .step-pending { background: var(--surface2); color: var(--text-dim); }

  /* Mobile sidebar toggle */
  .menu-btn {
    display: none;
    background: none; border: none; cursor: pointer;
    color: var(--text); font-size: 20px;
    padding: 4px;
  }
  @media (max-width: 900px) {
    .sidebar { transform: translateX(-100%); }
    .sidebar.open { transform: translateX(0); }
    .main { margin-left: 0; }
    .menu-btn { display: flex; }
    .stats-grid { grid-template-columns: 1fr 1fr; }
    .two-col, .three-col { grid-template-columns: 1fr; }
    .form-row { grid-template-columns: 1fr; }
  }

  /* Notification dot */
  .notif-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--accent2);
    position: absolute; top: -2px; right: -2px;
  }

  /* Empty state */
  .empty-state { text-align: center; padding: 48px 24px; color: var(--text-muted); }
  .empty-state .empty-icon { font-size: 40px; margin-bottom: 12px; opacity: 0.5; }
  .empty-state p { font-size: 14px; }

  /* Scrollable list */
  .scroll-list { display: flex; flex-direction: column; gap: 10px; max-height: 340px; overflow-y: auto; padding-right: 4px; }
`;

// ─── Data ────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  'Electronics',
  'Documents',
  'Clothing',
  'Accessories',
  'Books',
  'Keys',
  'Bags',
  'Other',
];
const LOCATIONS = [
  'Library',
  'Cafeteria',
  'Main Building',
  'Science Block',
  'Gym',
  'Parking Lot',
  'Hostel',
  'Admin Office',
  'Auditorium',
];

const EMOJIS = {
  Electronics: '💻',
  Documents: '📄',
  Clothing: '👕',
  Accessories: '⌚',
  Books: '📚',
  Keys: '🔑',
  Bags: '🎒',
  Other: '📦',
};

const INITIAL_ITEMS = [
  {
    id: 1,
    type: 'lost',
    title: 'MacBook Pro 14"',
    category: 'Electronics',
    location: 'Library',
    date: '2026-05-10',
    desc: 'Silver MacBook with blue sticker on lid. Lost near study tables.',
    status: 'active',
    reporter: 'Arjun Mehta',
    emoji: '💻',
    claimCount: 0,
  },
  {
    id: 2,
    type: 'found',
    title: 'Student ID Card',
    category: 'Documents',
    location: 'Cafeteria',
    date: '2026-05-10',
    desc: 'Found near the food counter. Card belongs to a CS student.',
    status: 'active',
    reporter: 'Priya Sharma',
    emoji: '🪪',
    claimCount: 1,
  },
  {
    id: 3,
    type: 'lost',
    title: 'AirPods Pro Case',
    category: 'Electronics',
    location: 'Gym',
    date: '2026-05-09',
    desc: 'White AirPods Pro case with a small scratch. MagSafe charger included.',
    status: 'active',
    reporter: 'Rahul Das',
    emoji: '🎧',
    claimCount: 0,
  },
  {
    id: 4,
    type: 'found',
    title: 'Blue Denim Jacket',
    category: 'Clothing',
    location: 'Main Building',
    date: '2026-05-09',
    desc: "Left on a bench near Room 204. Has 'CBIT' written inside.",
    status: 'claimed',
    reporter: 'Sneha Roy',
    emoji: '🧥',
    claimCount: 2,
  },
  {
    id: 5,
    type: 'lost',
    title: 'Car Keys – Honda',
    category: 'Keys',
    location: 'Parking Lot',
    date: '2026-05-08',
    desc: 'Honda City keys with a red keychain. Lost somewhere near D block parking.',
    status: 'active',
    reporter: 'Vikram Singh',
    emoji: '🔑',
    claimCount: 0,
  },
  {
    id: 6,
    type: 'found',
    title: 'Calculus Textbook',
    category: 'Books',
    location: 'Library',
    date: '2026-05-08',
    desc: "Thomas Calculus 14th edition. Name written inside: 'Ananya'.",
    status: 'resolved',
    reporter: 'Tanvi Kaur',
    emoji: '📚',
    claimCount: 1,
  },
  {
    id: 7,
    type: 'lost',
    title: 'Black Wallet',
    category: 'Accessories',
    location: 'Admin Office',
    date: '2026-05-07',
    desc: 'Black leather wallet containing ID and some cash.',
    status: 'active',
    reporter: 'Dev Patel',
    emoji: '👛',
    claimCount: 0,
  },
  {
    id: 8,
    type: 'found',
    title: 'Backpack (Navy Blue)',
    category: 'Bags',
    location: 'Science Block',
    date: '2026-05-07',
    desc: 'Large navy blue backpack with laptop compartment.',
    status: 'active',
    reporter: 'Meera Nair',
    emoji: '🎒',
    claimCount: 0,
  },
];

const CLAIMS = [
  {
    id: 1,
    itemId: 2,
    itemTitle: 'Student ID Card',
    claimer: 'Rohan Kumar',
    contact: 'rohan@college.edu',
    message: "That's my ID! I was in the cafeteria on Friday.",
    status: 'pending',
    date: '2026-05-10',
  },
  {
    id: 2,
    itemId: 4,
    itemTitle: 'Blue Denim Jacket',
    claimer: 'Aisha Verma',
    contact: 'aisha@college.edu',
    message: 'The jacket has my name inside. I left it after lab.',
    status: 'approved',
    date: '2026-05-09',
  },
  {
    id: 3,
    itemId: 4,
    itemTitle: 'Blue Denim Jacket',
    claimer: 'Zara Khan',
    contact: 'zara@college.edu',
    message: 'I think this might be mine, similar jacket.',
    status: 'rejected',
    date: '2026-05-09',
  },
  {
    id: 4,
    itemId: 6,
    itemTitle: 'Calculus Textbook',
    claimer: 'Ananya Gupta',
    contact: 'ananya@college.edu',
    message: 'My name is inside, Ananya Gupta, roll 21CS042.',
    status: 'approved',
    date: '2026-05-08',
  },
];

const USERS = [
  {
    id: 1,
    name: 'Arjun Mehta',
    email: 'arjun@college.edu',
    role: 'student',
    reports: 3,
    joined: '2025-08-01',
    status: 'active',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya@college.edu',
    role: 'student',
    reports: 5,
    joined: '2025-07-15',
    status: 'active',
  },
  {
    id: 3,
    name: 'Admin User',
    email: 'admin@college.edu',
    role: 'admin',
    reports: 0,
    joined: '2025-01-01',
    status: 'active',
  },
  {
    id: 4,
    name: 'Rahul Das',
    email: 'rahul@college.edu',
    role: 'student',
    reports: 1,
    joined: '2025-09-10',
    status: 'active',
  },
  {
    id: 5,
    name: 'Sneha Roy',
    email: 'sneha@college.edu',
    role: 'student',
    reports: 4,
    joined: '2025-08-20',
    status: 'suspended',
  },
];

const ACTIVITY = [
  {
    id: 1,
    text: 'Priya Sharma found a Student ID Card in Cafeteria',
    time: '2 hours ago',
    color: '#4ecdc4',
    type: 'found',
  },
  {
    id: 2,
    text: 'Rohan Kumar submitted a claim for Student ID Card',
    time: '1 hour ago',
    color: '#7c6fff',
    type: 'claim',
  },
  {
    id: 3,
    text: "Admin approved Aisha Verma's claim for Blue Denim Jacket",
    time: '3 hours ago',
    color: '#06d6a0',
    type: 'resolved',
  },
  {
    id: 4,
    text: 'Arjun Mehta reported a lost MacBook Pro 14"',
    time: '4 hours ago',
    color: '#ff6b6b',
    type: 'lost',
  },
  {
    id: 5,
    text: "Zara Khan's duplicate claim was rejected",
    time: '5 hours ago',
    color: '#ff6b6b',
    type: 'rejected',
  },
  {
    id: 6,
    text: 'Calculus Textbook successfully returned to Ananya Gupta',
    time: 'Yesterday',
    color: '#06d6a0',
    type: 'resolved',
  },
];

// ─── Component: Auth ──────────────────────────────────────────────────────────
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState('login'); // login | register
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = () => {
    setError('');
    if (!form.email || !form.password) {
      setError('Please fill all required fields.');
      return;
    }
    if (mode === 'register' && !form.name) {
      setError('Name is required.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const isAdmin = form.email.includes('admin') || form.role === 'admin';
      onLogin({
        name: form.name || (isAdmin ? 'Admin User' : 'Student'),
        email: form.email,
        role: isAdmin ? 'admin' : 'student',
      });
    }, 800);
  };

  const demoLogin = (role) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (role === 'admin')
        onLogin({
          name: 'Admin User',
          email: 'admin@college.edu',
          role: 'admin',
        });
      else
        onLogin({
          name: 'Arjun Mehta',
          email: 'arjun@college.edu',
          role: 'student',
        });
    }, 600);
  };

  return (
    <div className="auth-screen">
      <div className="auth-bg" />
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-icon">🔍</div>
          <div className="auth-title font-display">Campus L&F</div>
          <div
            style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}
          >
            Lost & Found Management System
          </div>
        </div>

        <div className="tabs" style={{ marginBottom: 24 }}>
          <button
            className={`tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => setMode('login')}
          >
            Sign In
          </button>
          <button
            className={`tab ${mode === 'register' ? 'active' : ''}`}
            onClick={() => setMode('register')}
          >
            Register
          </button>
        </div>

        {mode === 'register' && (
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              className="form-input"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => handle('name', e.target.value)}
            />
          </div>
        )}
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            className="form-input"
            type="email"
            placeholder="your@college.edu"
            value={form.email}
            onChange={(e) => handle('email', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            className="form-input"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => handle('password', e.target.value)}
          />
        </div>
        {mode === 'register' && (
          <div className="form-group">
            <label className="form-label">Role</label>
            <select
              className="form-select"
              value={form.role}
              onChange={(e) => handle('role', e.target.value)}
            >
              <option value="student">Student</option>
              <option value="admin">Admin / Staff</option>
            </select>
          </div>
        )}

        {error && (
          <div
            style={{ color: 'var(--accent2)', fontSize: 13, marginBottom: 12 }}
          >
            ⚠ {error}
          </div>
        )}

        <button
          className="btn btn-primary"
          style={{
            width: '100%',
            justifyContent: 'center',
            padding: '12px',
            fontSize: 14,
          }}
          onClick={submit}
        >
          {loading
            ? '⏳ Please wait...'
            : mode === 'login'
            ? 'Sign In →'
            : 'Create Account →'}
        </button>

        <div className="auth-divider" style={{ margin: '20px 0 16px' }}>
          Quick demo
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            className="btn btn-ghost"
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={() => demoLogin('student')}
          >
            👤 Student Demo
          </button>
          <button
            className="btn btn-ghost"
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={() => demoLogin('admin')}
          >
            🛡 Admin Demo
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Component: Sidebar ───────────────────────────────────────────────────────
function Sidebar({ user, page, setPage, open }) {
  const studentNav = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'items', icon: '🔍', label: 'Browse Items', badge: 8 },
    { id: 'report', icon: '➕', label: 'Report Item' },
    { id: 'my-items', icon: '📋', label: 'My Reports' },
    { id: 'claims', icon: '🤝', label: 'My Claims' },
  ];
  const adminNav = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'items', icon: '🔍', label: 'All Items', badge: 8 },
    { id: 'admin-claims', icon: '🤝', label: 'Manage Claims', badge: 1 },
    { id: 'users', icon: '👥', label: 'Users' },
    { id: 'activity', icon: '📡', label: 'Activity Log' },
  ];
  const nav = user.role === 'admin' ? adminNav : studentNav;

  return (
    <div className={`sidebar ${open ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-mark">
          <div className="logo-icon">🔍</div>
          <div>
            <div className="logo-text font-display">Campus L&F</div>
            <div className="logo-sub">Lost & Found</div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Navigation</div>
        {nav.map((n) => (
          <button
            key={n.id}
            className={`nav-item ${page === n.id ? 'active' : ''}`}
            onClick={() => setPage(n.id)}
          >
            <span className="icon">{n.icon}</span>
            {n.label}
            {n.badge && <span className="nav-badge">{n.badge}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-pill">
          <div className="avatar">{user.name[0]}</div>
          <div>
            <div className="user-name">{user.name}</div>
            <div className="user-role">
              {user.role === 'admin' ? 'Administrator' : 'Student'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Component: Dashboard ─────────────────────────────────────────────────────
function Dashboard({ items, claims, user }) {
  const lost = items.filter(
    (i) => i.type === 'lost' && i.status === 'active'
  ).length;
  const found = items.filter(
    (i) => i.type === 'found' && i.status === 'active'
  ).length;
  const resolved = items.filter((i) => i.status === 'resolved').length;
  const pending = claims.filter((c) => c.status === 'pending').length;

  const recent = [...items].sort((a, b) => b.id - a.id).slice(0, 5);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          className="font-display"
          style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}
        >
          Welcome back, {user.name.split(' ')[0]} 👋
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Here's what's happening on campus today.
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card red">
          <div className="stat-icon">😰</div>
          <div className="stat-number" style={{ color: 'var(--accent2)' }}>
            {lost}
          </div>
          <div className="stat-label">Active Lost</div>
          <div className="stat-change dn">Items awaiting recovery</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon">🎉</div>
          <div className="stat-number" style={{ color: 'var(--accent3)' }}>
            {found}
          </div>
          <div className="stat-label">Found Items</div>
          <div className="stat-change up">Awaiting claim</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon">📋</div>
          <div className="stat-number" style={{ color: 'var(--accent)' }}>
            {pending}
          </div>
          <div className="stat-label">Pending Claims</div>
          <div className="stat-change">Under review</div>
        </div>
        <div className="stat-card gold">
          <div className="stat-icon">✅</div>
          <div className="stat-number" style={{ color: 'var(--gold)' }}>
            {resolved}
          </div>
          <div className="stat-label">Resolved</div>
          <div className="stat-change up">Successfully returned</div>
        </div>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="section-header">
            <div className="section-title">Recent Items</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Last 5 reports
            </div>
          </div>
          <div className="scroll-list">
            {recent.map((item) => (
              <div key={item.id} className="item-card">
                <div className="item-emoji">{item.emoji}</div>
                <div className="item-info">
                  <div className="item-title">{item.title}</div>
                  <div className="item-meta">
                    <span
                      className={`item-tag ${
                        item.type === 'lost' ? 'tag-lost' : 'tag-found'
                      }`}
                    >
                      {item.type === 'lost' ? '⬆ Lost' : '⬇ Found'}
                    </span>
                    <span>📍 {item.location}</span>
                    <span>📅 {item.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="section-header">
            <div className="section-title">Activity Feed</div>
            <div
              className="pulse"
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--success)',
              }}
            />
          </div>
          <div>
            {ACTIVITY.map((a) => (
              <div key={a.id} className="activity-item">
                <div className="activity-dot" style={{ background: a.color }} />
                <div>
                  <div className="activity-text">{a.text}</div>
                  <div className="activity-time">🕐 {a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 20 }} className="card">
        <div className="section-header">
          <div className="section-title">Category Breakdown</div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 12,
          }}
        >
          {CATEGORIES.map((cat) => {
            const count = items.filter((i) => i.category === cat).length;
            const pct = Math.round((count / items.length) * 100);
            return (
              <div
                key={cat}
                style={{
                  background: 'var(--surface2)',
                  borderRadius: 10,
                  padding: '12px 14px',
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 6 }}>
                  {EMOJIS[cat]}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: 'var(--text-muted)',
                    marginBottom: 4,
                  }}
                >
                  {cat}
                </div>
                <div
                  className="font-display"
                  style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}
                >
                  {count}
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${pct}%`, background: 'var(--accent)' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Component: Items Browser ─────────────────────────────────────────────────
function ItemsBrowser({ items, setItems, user, claims, setClaims }) {
  const [tab, setTab] = useState('all');
  const [catFilter, setCatFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [locFilter, setLocFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [claimModal, setClaimModal] = useState(false);
  const [claimMsg, setClaimMsg] = useState('');

  const filtered = items.filter((i) => {
    if (tab === 'lost' && i.type !== 'lost') return false;
    if (tab === 'found' && i.type !== 'found') return false;
    if (catFilter !== 'All' && i.category !== catFilter) return false;
    if (locFilter !== 'All' && i.location !== locFilter) return false;
    if (
      search &&
      !i.title.toLowerCase().includes(search.toLowerCase()) &&
      !i.desc.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  const submitClaim = () => {
    if (!claimMsg.trim()) return;
    const newClaim = {
      id: claims.length + 1,
      itemId: selected.id,
      itemTitle: selected.title,
      claimer: user.name,
      contact: user.email,
      message: claimMsg,
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
    };
    setClaims((c) => [newClaim, ...c]);
    setItems((items) =>
      items.map((i) =>
        i.id === selected.id ? { ...i, claimCount: i.claimCount + 1 } : i
      )
    );
    setClaimModal(false);
    setClaimMsg('');
    setSelected(null);
  };

  return (
    <div>
      <div
        style={{
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div className="font-display" style={{ fontSize: 20, fontWeight: 700 }}>
          Browse Items
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div className="search-bar" style={{ width: 220 }}>
            <span className="search-icon">🔍</span>
            <input
              placeholder="Search items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="form-select"
            style={{ width: 140 }}
            value={locFilter}
            onChange={(e) => setLocFilter(e.target.value)}
          >
            <option value="All">All Locations</option>
            {LOCATIONS.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="tabs">
        {['all', 'lost', 'found'].map((t) => (
          <button
            key={t}
            className={`tab ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t === 'all' ? 'All Items' : t === 'lost' ? '🔴 Lost' : '🟢 Found'}
          </button>
        ))}
      </div>

      <div className="chip-row">
        {['All', ...CATEGORIES].map((c) => (
          <div
            key={c}
            className={`chip ${catFilter === c ? 'active' : ''}`}
            onClick={() => setCatFilter(c)}
          >
            {c}
          </div>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <p>No items match your filters.</p>
        </div>
      ) : (
        <div className="three-col">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="item-card"
              style={{ flexDirection: 'column' }}
              onClick={() => setSelected(item)}
            >
              <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
                <div className="item-emoji">{item.emoji}</div>
                <div className="item-info">
                  <div className="item-title">{item.title}</div>
                  <div className="item-meta">
                    <span
                      className={`item-tag ${
                        item.type === 'lost' ? 'tag-lost' : 'tag-found'
                      }`}
                    >
                      {item.type === 'lost' ? 'Lost' : 'Found'}
                    </span>
                    <span
                      className={`item-tag ${
                        item.status === 'resolved'
                          ? 'tag-resolved'
                          : item.status === 'claimed'
                          ? 'tag-claimed'
                          : 'tag-pending'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: 'var(--text-muted)',
                  marginBottom: 8,
                  lineClamp: 2,
                  overflow: 'hidden',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                }}
              >
                {item.desc}
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: 12,
                  fontSize: 12,
                  color: 'var(--text-dim)',
                }}
              >
                <span>📍 {item.location}</span>
                <span>📅 {item.date}</span>
                {item.claimCount > 0 && (
                  <span>
                    🤝 {item.claimCount} claim{item.claimCount > 1 ? 's' : ''}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Item Detail Modal */}
      {selected && !claimModal && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{selected.title}</div>
              <div className="modal-close" onClick={() => setSelected(null)}>
                ✕
              </div>
            </div>
            <div className="modal-body">
              <div className="detail-hero">
                <div className="detail-emoji">{selected.emoji}</div>
                <div>
                  <div className="detail-meta">
                    <span
                      className={`item-tag ${
                        selected.type === 'lost' ? 'tag-lost' : 'tag-found'
                      }`}
                    >
                      {selected.type === 'lost' ? '⬆ Lost' : '⬇ Found'}
                    </span>
                    <span
                      className={`item-tag tag-${
                        selected.status === 'resolved'
                          ? 'resolved'
                          : selected.status === 'claimed'
                          ? 'claimed'
                          : 'pending'
                      }`}
                    >
                      {selected.status}
                    </span>
                    <span
                      className="item-tag"
                      style={{
                        background: 'var(--surface)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {selected.category}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      color: 'var(--text-muted)',
                      lineHeight: 1.6,
                    }}
                  >
                    {selected.desc}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  marginBottom: 16,
                }}
              >
                {[
                  ['📍 Location', selected.location],
                  ['📅 Date', selected.date],
                  ['👤 Reported by', selected.reporter],
                  ['🤝 Claims', selected.claimCount],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    style={{
                      background: 'var(--surface2)',
                      borderRadius: 8,
                      padding: '10px 14px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        color: 'var(--text-dim)',
                        marginBottom: 4,
                      }}
                    >
                      {k}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
            {selected.type === 'found' &&
              selected.status === 'active' &&
              selected.reporter !== user.name && (
                <div className="modal-footer">
                  <button
                    className="btn btn-ghost"
                    onClick={() => setSelected(null)}
                  >
                    Close
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={() => setClaimModal(true)}
                  >
                    🤝 Submit Ownership Claim
                  </button>
                </div>
              )}
            {!(
              selected.type === 'found' &&
              selected.status === 'active' &&
              selected.reporter !== user.name
            ) && (
              <div className="modal-footer">
                <button
                  className="btn btn-primary"
                  onClick={() => setSelected(null)}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Claim Modal */}
      {claimModal && selected && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">Submit Ownership Claim</div>
              <div
                className="modal-close"
                onClick={() => {
                  setClaimModal(false);
                  setSelected(null);
                }}
              >
                ✕
              </div>
            </div>
            <div className="modal-body">
              <div
                style={{
                  background: 'var(--surface2)',
                  borderRadius: 8,
                  padding: '12px 14px',
                  marginBottom: 16,
                  fontSize: 14,
                }}
              >
                Claiming: <strong>{selected.title}</strong>
              </div>
              <div className="form-group">
                <label className="form-label">
                  Your Message / Proof of Ownership
                </label>
                <textarea
                  className="form-textarea"
                  placeholder="Describe details that prove this belongs to you (serial number, specific features, when/where you last had it, etc.)"
                  value={claimMsg}
                  onChange={(e) => setClaimMsg(e.target.value)}
                />
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: 'var(--text-muted)',
                  padding: '10px 14px',
                  background: 'rgba(124,111,255,0.08)',
                  borderRadius: 8,
                  borderLeft: '3px solid var(--accent)',
                }}
              >
                Your claim will be reviewed by an admin. You'll be notified of
                the decision.
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setClaimModal(false);
                  setSelected(null);
                }}
              >
                Cancel
              </button>
              <button className="btn btn-primary" onClick={submitClaim}>
                Submit Claim →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Component: Report Item ───────────────────────────────────────────────────
function ReportItem({ items, setItems, user }) {
  const [form, setForm] = useState({
    type: 'lost',
    title: '',
    category: 'Electronics',
    location: '',
    date: '',
    desc: '',
  });
  const [success, setSuccess] = useState(false);
  const handle = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.title || !form.location || !form.date || !form.desc) return;
    const newItem = {
      id: items.length + 1,
      ...form,
      status: 'active',
      reporter: user.name,
      emoji: EMOJIS[form.category] || '📦',
      claimCount: 0,
    };
    setItems((i) => [newItem, ...i]);
    setSuccess(true);
    setForm({
      type: 'lost',
      title: '',
      category: 'Electronics',
      location: '',
      date: '',
      desc: '',
    });
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          className="font-display"
          style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}
        >
          Report an Item
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Lost something? Found something? Let the campus know.
        </div>
      </div>

      {success && (
        <div
          style={{
            background: 'rgba(6,214,160,0.1)',
            border: '1px solid rgba(6,214,160,0.3)',
            borderRadius: 10,
            padding: '14px 18px',
            marginBottom: 20,
            color: 'var(--success)',
            fontSize: 14,
          }}
        >
          ✅ Item reported successfully! It's now visible to the campus
          community.
        </div>
      )}

      <div className="two-col" style={{ alignItems: 'start' }}>
        <div className="card">
          <div
            className="font-display"
            style={{ fontSize: 15, fontWeight: 700, marginBottom: 20 }}
          >
            Item Details
          </div>

          <div className="form-group">
            <label className="form-label">Report Type</label>
            <div style={{ display: 'flex', gap: 10 }}>
              {['lost', 'found'].map((t) => (
                <div
                  key={t}
                  onClick={() => handle('type', t)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: 8,
                    cursor: 'pointer',
                    textAlign: 'center',
                    border: `2px solid ${
                      form.type === t
                        ? t === 'lost'
                          ? 'var(--accent2)'
                          : 'var(--accent3)'
                        : 'var(--border)'
                    }`,
                    background:
                      form.type === t
                        ? t === 'lost'
                          ? 'rgba(255,107,107,0.08)'
                          : 'rgba(78,205,196,0.08)'
                        : 'var(--surface2)',
                    fontSize: 14,
                    fontWeight: 500,
                    color:
                      form.type === t
                        ? t === 'lost'
                          ? 'var(--accent2)'
                          : 'var(--accent3)'
                        : 'var(--text-muted)',
                    transition: 'all 0.15s',
                  }}
                >
                  {t === 'lost' ? '⬆ I Lost This' : '⬇ I Found This'}
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Item Name *</label>
            <input
              className="form-input"
              placeholder="e.g. MacBook Pro, Student ID Card..."
              value={form.title}
              onChange={(e) => handle('title', e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select
                className="form-select"
                value={form.category}
                onChange={(e) => handle('category', e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Location *</label>
              <select
                className="form-select"
                value={form.location}
                onChange={(e) => handle('location', e.target.value)}
              >
                <option value="">Select location...</option>
                {LOCATIONS.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Date {form.type === 'lost' ? 'Lost' : 'Found'} *
            </label>
            <input
              className="form-input"
              type="date"
              value={form.date}
              onChange={(e) => handle('date', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              className="form-textarea"
              placeholder="Describe the item in detail — color, brand, distinguishing features, any identifiers..."
              value={form.desc}
              onChange={(e) => handle('desc', e.target.value)}
            />
          </div>

          <button
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
            onClick={submit}
          >
            Submit Report →
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div
              className="font-display"
              style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}
            >
              Preview
            </div>
            <div className="item-card" style={{ flexDirection: 'column' }}>
              <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
                <div className="item-emoji">
                  {EMOJIS[form.category] || '📦'}
                </div>
                <div>
                  <div
                    style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}
                  >
                    {form.title || 'Item Title'}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span
                      className={`item-tag ${
                        form.type === 'lost' ? 'tag-lost' : 'tag-found'
                      }`}
                    >
                      {form.type === 'lost' ? 'Lost' : 'Found'}
                    </span>
                    <span
                      className="item-tag"
                      style={{
                        background: 'var(--surface)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {form.category}
                    </span>
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: 'var(--text-muted)',
                  lineHeight: 1.6,
                  marginBottom: 10,
                }}
              >
                {form.desc || 'Description will appear here...'}
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: 12,
                  fontSize: 12,
                  color: 'var(--text-dim)',
                }}
              >
                {form.location && <span>📍 {form.location}</span>}
                {form.date && <span>📅 {form.date}</span>}
                <span>👤 {user.name}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <div
              className="font-display"
              style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}
            >
              📌 Reporting Tips
            </div>
            {[
              'Include identifying features like serial numbers, brand, or color',
              'Mention the exact location and time you lost/found it',
              'Upload a clear description to help others identify the item',
              'Check existing posts before reporting — it might already be listed!',
            ].map((tip, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 8,
                  marginBottom: 10,
                  fontSize: 13,
                  color: 'var(--text-muted)',
                }}
              >
                <span style={{ color: 'var(--accent)', flexShrink: 0 }}>→</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Component: My Items ──────────────────────────────────────────────────────
function MyItems({ items, user }) {
  const mine = items.filter((i) => i.reporter === user.name);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          className="font-display"
          style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}
        >
          My Reports
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          {mine.length} item{mine.length !== 1 ? 's' : ''} reported by you
        </div>
      </div>

      {mine.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-icon">📋</div>
          <p>You haven't reported any items yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {mine.map((item) => (
            <div
              key={item.id}
              className="card card-sm"
              style={{ display: 'flex', gap: 16, alignItems: 'center' }}
            >
              <div className="item-emoji">{item.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}>
                  {item.title}
                </div>
                <div className="item-meta">
                  <span
                    className={`item-tag ${
                      item.type === 'lost' ? 'tag-lost' : 'tag-found'
                    }`}
                  >
                    {item.type}
                  </span>
                  <span
                    className={`item-tag tag-${
                      item.status === 'resolved'
                        ? 'resolved'
                        : item.status === 'claimed'
                        ? 'claimed'
                        : 'pending'
                    }`}
                  >
                    {item.status}
                  </span>
                  <span>📍 {item.location}</span>
                  <span>📅 {item.date}</span>
                </div>
              </div>
              {item.claimCount > 0 && (
                <div
                  style={{
                    background: 'rgba(124,111,255,0.1)',
                    color: 'var(--accent)',
                    fontSize: 12,
                    fontWeight: 600,
                    padding: '6px 12px',
                    borderRadius: 20,
                  }}
                >
                  {item.claimCount} claim{item.claimCount > 1 ? 's' : ''}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Component: My Claims ─────────────────────────────────────────────────────
function MyClaims({ claims, user }) {
  const mine = claims.filter((c) => c.claimer === user.name);

  const statusStyle = {
    approved: 'tag-resolved',
    rejected: 'tag-lost',
    pending: 'tag-pending',
  };
  const statusLabel = {
    approved: '✅ Approved',
    rejected: '❌ Rejected',
    pending: '⏳ Pending',
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          className="font-display"
          style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}
        >
          My Claims
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Track the status of your ownership claims
        </div>
      </div>

      {mine.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-icon">🤝</div>
          <p>You haven't submitted any claims yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {mine.map((claim) => (
            <div key={claim.id} className="card card-sm">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                }}
              >
                <div style={{ fontSize: 15, fontWeight: 500 }}>
                  {claim.itemTitle}
                </div>
                <span className={`item-tag ${statusStyle[claim.status]}`}>
                  {statusLabel[claim.status]}
                </span>
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: 'var(--text-muted)',
                  marginBottom: 10,
                  fontStyle: 'italic',
                }}
              >
                "{claim.message}"
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>
                Submitted on {claim.date}
              </div>

              {claim.status === 'pending' && (
                <div style={{ marginTop: 12 }}>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--text-muted)',
                      marginBottom: 8,
                    }}
                  >
                    Claim progress
                  </div>
                  {[
                    ['Submitted', 'done'],
                    ['Under Review', 'active'],
                    ['Decision', 'pending'],
                  ].map(([s, state]) => (
                    <div key={s} className="claim-step">
                      <div className={`step-num step-${state}`}>
                        {state === 'done'
                          ? '✓'
                          : state === 'active'
                          ? '●'
                          : '○'}
                      </div>
                      <div style={{ fontSize: 13 }}>{s}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Component: Admin Claims ──────────────────────────────────────────────────
function AdminClaims({ claims, setClaims, items, setItems }) {
  const update = (id, status) => {
    setClaims((c) => c.map((cl) => (cl.id === id ? { ...cl, status } : cl)));
    if (status === 'approved') {
      const claim = claims.find((c) => c.id === id);
      if (claim)
        setItems((i) =>
          i.map((it) =>
            it.id === claim.itemId ? { ...it, status: 'resolved' } : it
          )
        );
    }
  };

  const statusStyle = {
    approved: 'tag-resolved',
    rejected: 'tag-lost',
    pending: 'tag-pending',
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          className="font-display"
          style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}
        >
          Manage Claims
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Review and approve ownership claims
        </div>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Claimer</th>
              <th>Item</th>
              <th>Message</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {claims.map((claim) => (
              <tr key={claim.id}>
                <td>
                  <div style={{ fontWeight: 500 }}>{claim.claimer}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {claim.contact}
                  </div>
                </td>
                <td>{claim.itemTitle}</td>
                <td
                  style={{
                    maxWidth: 200,
                    color: 'var(--text-muted)',
                    fontSize: 12,
                    fontStyle: 'italic',
                  }}
                >
                  "{claim.message.slice(0, 80)}
                  {claim.message.length > 80 ? '…' : ''}"
                </td>
                <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                  {claim.date}
                </td>
                <td>
                  <span className={`item-tag ${statusStyle[claim.status]}`}>
                    {claim.status}
                  </span>
                </td>
                <td>
                  {claim.status === 'pending' && (
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        className="btn btn-success btn-xs"
                        onClick={() => update(claim.id, 'approved')}
                      >
                        ✓ Approve
                      </button>
                      <button
                        className="btn btn-danger btn-xs"
                        onClick={() => update(claim.id, 'rejected')}
                      >
                        ✕ Reject
                      </button>
                    </div>
                  )}
                  {claim.status !== 'pending' && (
                    <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>
                      Resolved
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Component: Users ─────────────────────────────────────────────────────────
function Users({ users, setUsers }) {
  const toggle = (id) =>
    setUsers((u) =>
      u.map((usr) =>
        usr.id === id
          ? { ...usr, status: usr.status === 'active' ? 'suspended' : 'active' }
          : usr
      )
    );

  return (
    <div>
      <div
        style={{
          marginBottom: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div
            className="font-display"
            style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}
          >
            User Management
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>
            {users.length} registered users
          </div>
        </div>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Reports</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: 10 }}
                  >
                    <div
                      className="avatar"
                      style={{ width: 30, height: 30, fontSize: 12 }}
                    >
                      {user.name[0]}
                    </div>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 14 }}>
                        {user.name}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        {user.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td>
                  <span
                    className="item-tag"
                    style={{
                      background:
                        user.role === 'admin'
                          ? 'rgba(255,209,102,0.15)'
                          : 'rgba(124,111,255,0.1)',
                      color:
                        user.role === 'admin' ? 'var(--gold)' : 'var(--accent)',
                    }}
                  >
                    {user.role === 'admin' ? '🛡 Admin' : '👤 Student'}
                  </span>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{user.reports}</td>
                <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                  {user.joined}
                </td>
                <td>
                  <span
                    className={`item-tag ${
                      user.status === 'active' ? 'tag-resolved' : 'tag-lost'
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td>
                  {user.role !== 'admin' && (
                    <button
                      className={`btn btn-xs ${
                        user.status === 'active' ? 'btn-danger' : 'btn-success'
                      }`}
                      onClick={() => toggle(user.id)}
                    >
                      {user.status === 'active' ? 'Suspend' : 'Restore'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Component: Activity Log ──────────────────────────────────────────────────
function ActivityLog() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          className="font-display"
          style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}
        >
          Activity Log
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Real-time system activity monitoring
        </div>
      </div>
      <div className="card">
        {ACTIVITY.map((a) => (
          <div key={a.id} className="activity-item">
            <div className="activity-dot" style={{ background: a.color }} />
            <div style={{ flex: 1 }}>
              <div className="activity-text">{a.text}</div>
              <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
                <div className="activity-time">🕐 {a.time}</div>
                <span
                  className={`item-tag tag-${
                    a.type === 'lost'
                      ? 'lost'
                      : a.type === 'found'
                      ? 'found'
                      : a.type === 'resolved'
                      ? 'resolved'
                      : 'pending'
                  }`}
                  style={{ fontSize: 10 }}
                >
                  {a.type}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [claims, setClaims] = useState(CLAIMS);
  const [users, setUsers] = useState(USERS);
  const [searchQuery, setSearchQuery] = useState('');

  const pageTitles = {
    dashboard: 'Dashboard',
    items: 'Browse Items',
    report: 'Report Item',
    'my-items': 'My Reports',
    claims: 'My Claims',
    'admin-claims': 'Manage Claims',
    users: 'Users',
    activity: 'Activity Log',
  };

  if (!user)
    return (
      <>
        <style>{styles}</style>
        <AuthScreen onLogin={setUser} />
      </>
    );

  return (
    <>
      <style>{styles}</style>
      <div className="app noise">
        <Sidebar
          user={user}
          page={page}
          setPage={(p) => {
            setPage(p);
            setSidebarOpen(false);
          }}
          open={sidebarOpen}
        />
        <div className="main">
          <header className="header">
            <button
              className="menu-btn"
              onClick={() => setSidebarOpen((o) => !o)}
            >
              ☰
            </button>
            <div className="header-title font-display">{pageTitles[page]}</div>
            <div className="search-bar">
              <span className="search-icon">🔍</span>
              <input
                placeholder="Quick search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => setPage('report')}
            >
              + Report Item
            </button>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setUser(null)}
            >
              Sign Out
            </button>
          </header>

          <div className="content">
            {page === 'dashboard' && (
              <Dashboard items={items} claims={claims} user={user} />
            )}
            {page === 'items' && (
              <ItemsBrowser
                items={items}
                setItems={setItems}
                user={user}
                claims={claims}
                setClaims={setClaims}
              />
            )}
            {page === 'report' && (
              <ReportItem items={items} setItems={setItems} user={user} />
            )}
            {page === 'my-items' && <MyItems items={items} user={user} />}
            {page === 'claims' && <MyClaims claims={claims} user={user} />}
            {page === 'admin-claims' && user.role === 'admin' && (
              <AdminClaims
                claims={claims}
                setClaims={setClaims}
                items={items}
                setItems={setItems}
              />
            )}
            {page === 'users' && user.role === 'admin' && (
              <Users users={users} setUsers={setUsers} />
            )}
            {page === 'activity' && user.role === 'admin' && <ActivityLog />}
          </div>
        </div>
        {sidebarOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.5)',
              zIndex: 99,
            }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </div>
    </>
  );
}
