import { useMemo, useState } from "react";

const initialItems = [
  { id: 1, title: "Lineer Cebir", type: "Ders", date: "2026-11-23", time: "09:00", end: "10:30", place: "B-204", color: "blue" },
  { id: 2, title: "Veri Yapıları", type: "Ders", date: "2026-11-23", time: "11:00", end: "12:30", place: "Lab 3", color: "purple" },
  { id: 3, title: "Akademik İngilizce", type: "Ders", date: "2026-11-23", time: "14:00", end: "15:30", place: "D-112", color: "orange" },
  { id: 4, title: "Mikroekonomi", type: "Ders", date: "2026-11-24", time: "10:00", end: "11:30", place: "A-105", color: "green" },
  { id: 5, title: "Veri Yapıları projesi", type: "Ödev", date: "2026-11-24", time: "13:00", end: "14:00", place: "Teslim · 23:59", color: "pink" },
  { id: 6, title: "Lineer Cebir", type: "Ders", date: "2026-11-24", time: "15:00", end: "16:30", place: "B-204", color: "blue" },
  { id: 7, title: "Olasılık ve İstatistik", type: "Ders", date: "2026-11-25", time: "09:30", end: "11:00", place: "C-301", color: "yellow" },
  { id: 8, title: "Veri Yapıları", type: "Ders", date: "2026-11-25", time: "12:00", end: "13:30", place: "Lab 3", color: "purple" },
  { id: 9, title: "Mikroekonomi", type: "Ders", date: "2026-11-26", time: "09:00", end: "10:30", place: "A-105", color: "green" },
  { id: 10, title: "Lineer Cebir ara sınavı", type: "Sınav", date: "2026-11-26", time: "13:30", end: "15:00", place: "B-204", color: "red" },
  { id: 11, title: "Akademik İngilizce", type: "Ders", date: "2026-11-26", time: "16:00", end: "17:30", place: "D-112", color: "orange" },
  { id: 12, title: "Olasılık ve İstatistik", type: "Ders", date: "2026-11-27", time: "10:00", end: "11:30", place: "C-301", color: "yellow" },
  { id: 13, title: "Tasarım raporu", type: "Ödev", date: "2026-11-27", time: "15:00", end: "16:00", place: "Teslim · 18:00", color: "pink" },
];

const days = [
  { date: "2026-11-23", short: "Pzt", number: "23" },
  { date: "2026-11-24", short: "Sal", number: "24" },
  { date: "2026-11-25", short: "Çar", number: "25" },
  { date: "2026-11-26", short: "Per", number: "26" },
  { date: "2026-11-27", short: "Cum", number: "27" },
];

const deadlines = [
  { title: "Veri Yapıları projesi", course: "Veri Yapıları", date: "24 Kas", left: "Bugün", color: "purple", done: false },
  { title: "Tasarım raporu", course: "İnsan-Bilgisayar Etkileşimi", date: "27 Kas", left: "2 gün", color: "pink", done: false },
  { title: "Ara sınav hazırlığı", course: "Olasılık ve İstatistik", date: "30 Kas", left: "5 gün", color: "yellow", done: true },
];

const iconPaths = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  check: <><path d="m5 12 4 4L19 6" /><circle cx="12" cy="12" r="9" /></>,
  book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
  chart: <><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-5 5" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  left: <path d="m15 18-6-6 6-6" />,
  right: <path d="m9 18 6-6-6-6" />,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  close: <path d="m18 6-12 12M6 6l12 12" />,
};

function Icon({ name, size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>;
}

function App() {
  const [items, setItems] = useState(initialItems);
  const [activeNav, setActiveNav] = useState("Genel Bakış");
  const [selectedDay, setSelectedDay] = useState("2026-11-26");
  const [filter, setFilter] = useState("Tümü");
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newType, setNewType] = useState("Ödev");

  const visibleItems = useMemo(
    () => items.filter((item) => item.date === selectedDay && (filter === "Tümü" || item.type === filter)),
    [items, selectedDay, filter],
  );

  function addItem(event) {
    event.preventDefault();
    if (!newTitle.trim()) return;
    setItems((current) => [...current, {
      id: Date.now(),
      title: newTitle.trim(),
      type: newType,
      date: selectedDay,
      time: "18:00",
      end: "19:00",
      place: newType === "Ders" ? "Derslik eklenecek" : "Teslim · 23:59",
      color: newType === "Sınav" ? "red" : newType === "Ders" ? "blue" : "pink",
    }]);
    setNewTitle("");
    setShowForm(false);
  }

  return (
    <div className="app-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
        :root{font-family:'DM Sans',sans-serif;color:#202538;background:#f7f8fc;font-synthesis:none;text-rendering:optimizeLegibility}
        *{box-sizing:border-box}
        body{margin:0;min-width:320px}
        button,input,select{font:inherit}
        button{cursor:pointer}
        .app-shell{min-height:100vh;display:flex}
        .sidebar{width:246px;background:#fff;border-right:1px solid #eceef4;padding:27px 17px 22px;display:flex;flex-direction:column;flex-shrink:0}
        .brand{display:flex;align-items:center;gap:11px;padding:0 12px 35px;color:#202538;font:800 19px Manrope,sans-serif;letter-spacing:-.7px}
        .brand-mark{width:34px;height:34px;border-radius:11px;background:#6957e8;color:#fff;display:grid;place-items:center;box-shadow:0 6px 14px #6957e83b}
        .workspace-label{font-size:10px;font-weight:700;color:#a1a6b5;letter-spacing:1.15px;padding:0 13px 10px;text-transform:uppercase}
        .nav-list{display:grid;gap:5px}
        .nav-item{border:0;background:transparent;color:#7a8092;border-radius:9px;padding:11px 12px;display:flex;gap:12px;align-items:center;text-align:left;font-size:13px;font-weight:600;transition:.18s}
        .nav-item:hover{background:#f7f6ff;color:#6253d5}
        .nav-item.active{color:#6555dc;background:#f0eeff}
        .nav-item .nav-count{margin-left:auto;background:#fff;color:#8e86dd;border-radius:6px;padding:2px 7px;font-size:10px}
        .sidebar-spacer{flex:1}
        .semester-card{margin:12px 5px 19px;background:#f8f7ff;border:1px solid #eeebff;border-radius:12px;padding:14px}
        .semester-top{display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:#555b70}
        .semester-top span:last-child{color:#9187dc;font-size:10px}
        .progress{height:5px;background:#e8e5fb;border-radius:5px;margin:12px 0 8px;overflow:hidden}
        .progress span{height:100%;width:61%;display:block;background:#7869e9;border-radius:5px}
        .semester-note{color:#969bad;font-size:10px}
        .profile{display:flex;align-items:center;gap:10px;border-top:1px solid #eff0f5;padding:17px 7px 0}
        .avatar{width:35px;height:35px;border-radius:50%;display:grid;place-items:center;background:#f4dfd4;color:#915e45;font-size:11px;font-weight:700}
        .profile-name{font-size:12px;font-weight:700;color:#35394b}
        .profile-course{font-size:10px;color:#9da1af;margin-top:3px}
        .main{width:min(100%,1600px);margin:0 auto;padding:29px 35px 36px}
        .topbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:31px}
        .breadcrumb{color:#a1a5b2;font-size:12px}
        .breadcrumb strong{color:#464b5c;font-weight:600}
        .top-actions{display:flex;align-items:center;gap:18px}
        .icon-button{width:36px;height:36px;border:1px solid #eceef4;border-radius:10px;background:#fff;color:#858b9d;display:grid;place-items:center;position:relative}
        .notification-dot{position:absolute;width:7px;height:7px;border-radius:50%;background:#ff8177;top:7px;right:7px;border:1.5px solid white}
        .page-heading{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:23px}
        .eyebrow{font-size:11px;color:#969bad;margin-bottom:7px}
        h1{font:800 26px Manrope,sans-serif;letter-spacing:-.8px;margin:0;color:#24283a}
        .subtitle{font-size:12px;color:#969bad;margin-top:7px}
        .primary-button{display:flex;align-items:center;gap:8px;background:#6957e8;border:0;border-radius:9px;color:white;font-size:12px;font-weight:700;padding:11px 15px;box-shadow:0 5px 12px #6957e82e;transition:.18s}
        .primary-button:hover{background:#5745d5;transform:translateY(-1px)}
        .stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:22px}
        .stat-card{background:white;border:1px solid #eef0f5;border-radius:12px;padding:16px 17px;display:flex;justify-content:space-between;align-items:center;min-height:88px}
        .stat-label{font-size:11px;color:#9297a7;margin-bottom:8px}
        .stat-value{font:800 21px Manrope,sans-serif;color:#2e3345;letter-spacing:-.5px}
        .stat-caption{font-size:10px;color:#a2a6b3;margin-left:5px;font-weight:500;letter-spacing:0}
        .stat-icon{height:36px;width:36px;border-radius:10px;display:grid;place-items:center}
        .si-violet{background:#f0eeff;color:#7464e4}.si-green{background:#e8f7f0;color:#43ac83}.si-orange{background:#fff2e8;color:#ee9b56}.si-blue{background:#eaf3ff;color:#5795e6}
        .content-grid{display:grid;grid-template-columns:minmax(0,1fr) 286px;gap:18px;align-items:start}
        .panel{background:#fff;border:1px solid #eef0f5;border-radius:13px}
        .schedule-panel{padding:19px 19px 17px}
        .panel-heading{display:flex;justify-content:space-between;align-items:center}
        .panel-title{font:700 14px Manrope,sans-serif;color:#303548}
        .panel-subtitle{font-size:10px;color:#a0a4b2;margin-top:5px}
        .week-controls{display:flex;align-items:center;gap:9px}
        .week-label{font-size:11px;font-weight:700;color:#555b6d}
        .arrow-buttons{display:flex;gap:4px}
        .arrow-button{width:26px;height:26px;border:1px solid #eceef4;background:#fff;color:#8b90a0;border-radius:7px;display:grid;place-items:center}
        .week-strip{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));margin:19px 0 16px;border:1px solid #f0f1f5;border-radius:10px;overflow:hidden}
        .day-button{border:0;border-right:1px solid #f0f1f5;background:white;padding:10px 8px;text-align:center;color:#8f94a4;transition:.16s}
        .day-button:last-child{border-right:0}
        .day-button:hover{background:#faf9ff}
        .day-name{font-size:10px;display:block;margin-bottom:6px}
        .day-number{width:27px;height:27px;border-radius:8px;display:grid;place-items:center;margin:auto;color:#4f5466;font-size:11px;font-weight:700}
        .day-button.selected .day-name{color:#7768df}
        .day-button.selected .day-number{background:#6957e8;color:white;box-shadow:0 3px 8px #6957e84a}
        .day-button.today:not(.selected) .day-number{background:#f0eeff;color:#6957e8}
        .schedule-toolbar{display:flex;justify-content:space-between;align-items:center;margin:0 0 12px}
        .selected-date{font-size:11px;font-weight:700;color:#555b6c}
        .filter-select{border:1px solid #eceef4;background:#fff;color:#73798b;border-radius:7px;padding:6px 9px;font-size:10px;outline:none}
        .event-list{display:grid;gap:8px}
        .event-row{display:grid;grid-template-columns:58px 3px minmax(0,1fr) auto;gap:11px;align-items:stretch;min-height:59px}
        .event-time{font-size:10px;color:#9297a6;padding-top:10px;white-space:nowrap}
        .event-rail{width:3px;border-radius:5px;background:#ddd}
        .event-card{border-radius:8px;padding:9px 11px;display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:0}
        .event-card.blue{background:#f0f4ff}.event-card.purple{background:#f4f0ff}.event-card.orange{background:#fff5ee}.event-card.green{background:#eef9f4}.event-card.yellow{background:#fff9e9}.event-card.red{background:#fff0ee}.event-card.pink{background:#fff1f7}
        .event-rail.blue{background:#6885ed}.event-rail.purple{background:#9270e8}.event-rail.orange{background:#ed9d60}.event-rail.green{background:#55b38c}.event-rail.yellow{background:#e8b64e}.event-rail.red{background:#ed7770}.event-rail.pink{background:#df78a4}
        .event-name{font-size:11px;font-weight:700;color:#414659;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .event-meta{display:flex;align-items:center;gap:10px;margin-top:5px;color:#999eac;font-size:9px}
        .event-type{font-size:9px;border-radius:5px;padding:4px 7px;color:#777d8e;background:#ffffffa8;white-space:nowrap}
        .empty-state{text-align:center;padding:35px 12px;color:#989dae;font-size:11px}
        .side-column{display:grid;gap:17px}
        .deadlines-panel{padding:18px 17px}
        .section-heading{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
        .section-heading h2{margin:0;font:700 13px Manrope,sans-serif;color:#303548}
        .text-link{border:0;background:none;color:#7566db;font-size:10px;font-weight:700;padding:4px}
        .deadline-list{display:grid;gap:14px}
        .deadline{display:grid;grid-template-columns:32px minmax(0,1fr) auto;gap:10px;align-items:center}
        .deadline-icon{width:31px;height:31px;border-radius:9px;display:grid;place-items:center;color:#8c78e4;background:#f2efff}
        .deadline-icon.pink{color:#d8789b;background:#fff0f6}.deadline-icon.yellow{color:#c79b42;background:#fff8e6}
        .deadline-title{font-size:10px;font-weight:700;color:#4c5163;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .deadline-course{font-size:9px;color:#a1a5b2;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .deadline-date{text-align:right;font-size:9px;font-weight:700;color:#777d8e;white-space:nowrap}
        .deadline-date span{display:block;color:#a1a5b2;font-weight:500;margin-top:4px}
        .deadline-date .urgent{color:#e77b74}
        .week-progress{padding:17px}
        .progress-title{display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700;color:#4a4f61}
        .progress-title span:last-child{color:#7869df}
        .week-progress .progress{margin:13px 0 8px;height:6px}
        .week-progress .progress span{width:68%}
        .progress-foot{font-size:9px;color:#a1a5b2}
        .tip-card{background:#f1efff;border:1px solid #eae7ff;border-radius:12px;padding:15px}
        .tip-top{display:flex;align-items:center;gap:7px;color:#7668d8;font-size:10px;font-weight:700;margin-bottom:8px}
        .tip-copy{font-size:10px;line-height:1.6;color:#777b91}
        .modal-backdrop{position:fixed;inset:0;background:#20223865;display:grid;place-items:center;padding:18px;z-index:5}
        .modal{width:min(100%,400px);background:#fff;border-radius:15px;padding:22px;box-shadow:0 20px 70px #17172b30}
        .modal-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}
        .modal-header h2{font:700 16px Manrope,sans-serif;margin:0}
        .modal-close{border:0;background:#f5f5f9;color:#7f8494;border-radius:8px;width:30px;height:30px;display:grid;place-items:center}
        .form-field{display:grid;gap:7px;margin-bottom:14px}
        .form-field label{font-size:11px;font-weight:700;color:#626779}
        .form-field input,.form-field select{border:1px solid #e8eaf0;border-radius:8px;padding:10px 11px;color:#414659;outline:none;font-size:12px;background:#fff}
        .form-field input:focus,.form-field select:focus{border-color:#9c91ed;box-shadow:0 0 0 3px #f1efff}
        .form-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:20px}
        .secondary-button{border:1px solid #e8eaf0;color:#73798b;background:#fff;border-radius:8px;padding:9px 13px;font-size:11px;font-weight:600}
        @media(max-width:1100px){.main{padding:25px 24px}.sidebar{width:215px}.content-grid{grid-template-columns:minmax(0,1fr) 260px}.stats{gap:9px}.stat-card{padding:14px}}
        @media(max-width:850px){.sidebar{width:68px;padding:22px 10px}.brand{padding:0 7px 32px}.brand-name,.workspace-label,.nav-label,.nav-count,.semester-card,.profile-copy{display:none}.nav-item{justify-content:center;padding:12px 0}.profile{justify-content:center;padding:16px 0 0}.main{padding:22px 18px}.content-grid{grid-template-columns:1fr}.side-column{grid-template-columns:1fr 1fr}.tip-card{grid-column:1/-1}}
        @media(max-width:600px){.sidebar{width:55px;padding:18px 6px}.brand{padding:0 4px 28px}.brand-mark{width:32px;height:32px}.main{padding:18px 13px}.topbar{margin-bottom:24px}.top-actions{gap:9px}.page-heading{align-items:flex-start;gap:12px}.page-heading h1{font-size:22px}.primary-button{padding:10px;font-size:0;gap:0}.primary-button svg{width:19px;height:19px}.stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.stat-card{min-height:78px;padding:11px}.stat-value{font-size:18px}.stat-icon{width:31px;height:31px}.content-grid{gap:12px}.schedule-panel{padding:15px 11px}.panel-title{font-size:13px}.week-label{font-size:9px}.event-row{grid-template-columns:46px 3px minmax(0,1fr);gap:8px}.event-type{display:none}.event-card{padding:9px}.event-name{font-size:10px}.event-meta{gap:6px;font-size:8px}.side-column{grid-template-columns:1fr}.tip-card{grid-column:auto}.week-strip{margin-top:15px}.day-button{padding:9px 4px}}
      `}</style>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Icon name="calendar" size={18} /></div>
          <span className="brand-name">dönemlik</span>
        </div>
        <div className="workspace-label">ÇALIŞMA ALANI</div>
        <nav className="nav-list" aria-label="Ana menü">
          {[
            ["Genel Bakış", "grid"],
            ["Takvimim", "calendar", "5"],
            ["Görevlerim", "check", "3"],
            ["Derslerim", "book"],
            ["İstatistikler", "chart"],
          ].map(([label, icon, count]) => (
            <button key={label} className={`nav-item ${activeNav === label ? "active" : ""}`} onClick={() => setActiveNav(label)}>
              <Icon name={icon} size={17} /><span className="nav-label">{label}</span>{count && <span className="nav-count">{count}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <div className="semester-card">
          <div className="semester-top"><span>Güz dönemi</span><span>2026–27</span></div>
          <div className="progress"><span /></div>
          <div className="semester-note">Dönemin %61'i tamamlandı</div>
        </div>
        <button className={`nav-item ${activeNav === "Ayarlar" ? "active" : ""}`} onClick={() => setActiveNav("Ayarlar")}><Icon name="settings" size={17} /><span className="nav-label">Ayarlar</span></button>
        <div className="profile">
          <div className="avatar">AY</div>
          <div className="profile-copy"><div className="profile-name">Ada Yılmaz</div><div className="profile-course">Bilgisayar Mühendisliği</div></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">Dönemlik <span style={{ margin: "0 7px", color: "#d0d2da" }}>/</span> <strong>{activeNav}</strong></div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Bildirimler"><Icon name="bell" size={17} /><span className="notification-dot" /></button>
            <div className="avatar">AY</div>
          </div>
        </header>

        <section className="page-heading">
          <div>
            <div className="eyebrow">PERŞEMBE, 26 KASIM 2026</div>
            <h1>Merhaba, Ada <span aria-hidden="true">✦</span></h1>
            <div className="subtitle">Döneminin ritmini yakala. Bugün planın hazır.</div>
          </div>
          <button className="primary-button" onClick={() => setShowForm(true)}><Icon name="plus" size={16} /> Yeni etkinlik</button>
        </section>

        <section className="stats" aria-label="Dönem özeti">
          <div className="stat-card"><div><div className="stat-label">Bu haftaki dersler</div><div className="stat-value">12 <span className="stat-caption">ders</span></div></div><div className="stat-icon si-violet"><Icon name="book" size={17} /></div></div>
          <div className="stat-card"><div><div className="stat-label">Yaklaşan sınav</div><div className="stat-value">1 <span className="stat-caption">5 gün içinde</span></div></div><div className="stat-icon si-orange"><Icon name="clock" size={17} /></div></div>
          <div className="stat-card"><div><div className="stat-label">Teslim edilecek</div><div className="stat-value">2 <span className="stat-caption">ödev</span></div></div><div className="stat-icon si-blue"><Icon name="check" size={17} /></div></div>
          <div className="stat-card"><div><div className="stat-label">Tamamlanan görev</div><div className="stat-value">8 <span className="stat-caption">/ 11</span></div></div><div className="stat-icon si-green"><Icon name="chart" size={17} /></div></div>
        </section>

        <div className="content-grid">
          <section className="panel schedule-panel">
            <div className="panel-heading">
              <div><div className="panel-title">Haftalık program</div><div className="panel-subtitle">Derslerini ve önemli tarihlerini takip et</div></div>
              <div className="week-controls"><span className="week-label">23 – 29 Kasım</span><div className="arrow-buttons"><button className="arrow-button" aria-label="Önceki hafta"><Icon name="left" size={14} /></button><button className="arrow-button" aria-label="Sonraki hafta"><Icon name="right" size={14} /></button></div></div>
            </div>
            <div className="week-strip">
              {days.map((day) => <button key={day.date} className={`day-button ${selectedDay === day.date ? "selected" : ""} ${day.date === "2026-11-26" ? "today" : ""}`} onClick={() => setSelectedDay(day.date)}>
                <span className="day-name">{day.short}</span><span className="day-number">{day.number}</span>
              </button>)}
            </div>
            <div className="schedule-toolbar">
              <div className="selected-date">{days.find((day) => day.date === selectedDay)?.short || "Seçili gün"}, {selectedDay.slice(8)} Kasım</div>
              <select className="filter-select" value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Etkinlik türüne göre filtrele">
                <option>Tümü</option><option>Ders</option><option>Sınav</option><option>Ödev</option>
              </select>
            </div>
            <div className="event-list">
              {visibleItems.length ? visibleItems.sort((a, b) => a.time.localeCompare(b.time)).map((item) => (
                <div className="event-row" key={item.id}>
                  <div className="event-time">{item.time} – {item.end}</div>
                  <div className={`event-rail ${item.color}`} />
                  <div className={`event-card ${item.color}`}>
                    <div style={{ minWidth: 0 }}><div className="event-name">{item.title}</div><div className="event-meta"><span><Icon name="pin" size={11} /> {item.place}</span></div></div>
                    <span className="event-type">{item.type}</span>
                  </div>
                </div>
              )) : <div className="empty-state">Bu gün için bu türde planlanmış etkinlik yok.</div>}
            </div>
          </section>

          <aside className="side-column">
            <section className="panel deadlines-panel">
              <div className="section-heading"><h2>Yaklaşan teslimler</h2><button className="text-link" onClick={() => setActiveNav("Görevlerim")}>Tümünü gör</button></div>
              <div className="deadline-list">
                {deadlines.map((deadline) => <div className="deadline" key={deadline.title}>
                  <div className={`deadline-icon ${deadline.color}`}><Icon name={deadline.done ? "check" : "book"} size={15} /></div>
                  <div><div className="deadline-title">{deadline.title}</div><div className="deadline-course">{deadline.course}</div></div>
                  <div className="deadline-date">{deadline.date}<span className={deadline.left === "Bugün" ? "urgent" : ""}>{deadline.left}</span></div>
                </div>)}
              </div>
            </section>
            <section className="panel week-progress">
              <div className="progress-title"><span>Haftalık hedefin</span><span>68%</span></div>
              <div className="progress"><span /></div>
              <div className="progress-foot">11 görevden 8'ini tamamladın. Harika gidiyorsun!</div>
            </section>
            <section className="tip-card">
              <div className="tip-top"><span aria-hidden="true">✦</span> Haftanın notu</div>
              <div className="tip-copy">Perşembe günü sınavın var. Bugün kısa bir tekrar seansı planlamak ister misin?</div>
            </section>
          </aside>
        </div>
      </main>

      {showForm && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowForm(false); }}>
        <form className="modal" onSubmit={addItem}>
          <div className="modal-header"><h2>Yeni etkinlik ekle</h2><button type="button" className="modal-close" aria-label="Kapat" onClick={() => setShowForm(false)}><Icon name="close" size={16} /></button></div>
          <div className="form-field"><label htmlFor="event-title">Etkinlik adı</label><input id="event-title" autoFocus value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder="Örn. Fizik laboratuvarı" required /></div>
          <div className="form-field"><label htmlFor="event-type">Etkinlik türü</label><select id="event-type" value={newType} onChange={(event) => setNewType(event.target.value)}><option>Ders</option><option>Sınav</option><option>Ödev</option></select></div>
          <div className="form-field"><label>Tarih</label><input value={`${selectedDay.slice(8)} Kasım 2026`} readOnly /></div>
          <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Vazgeç</button><button type="submit" className="primary-button">Etkinliği ekle</button></div>
        </form>
      </div>}
    </div>
  );
}

export default App;
