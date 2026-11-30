import { useState, type FormEvent, type ReactNode } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Baby,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Droplets,
  Heart,
  HeartPulse,
  LineChart as LineChartIcon,
  Menu,
  MessageCircle,
  Moon,
  MoreHorizontal,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Syringe,
  X,
} from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

type Role = 'parent' | 'doctor' | 'admin';
type Page = 'Overview' | 'Growth' | 'Daily care' | 'Vaccines' | 'Appointments' | 'Nurtura AI' | 'Verifications' | 'Audit log';

const growthData = [
  { month: 'Birth', baby: 3.2, average: 3.3 },
  { month: '1 mo', baby: 4.1, average: 4.3 },
  { month: '2 mo', baby: 5.2, average: 5.4 },
  { month: '3 mo', baby: 6.1, average: 6.4 },
  { month: '4 mo', baby: 6.8, average: 7.0 },
  { month: '5 mo', baby: 7.3, average: 7.5 },
  { month: '6 mo', baby: 7.8, average: 7.9 },
];

const navByRole: Record<Role, { label: Page; icon: typeof Activity }[]> = {
  parent: [
    { label: 'Overview', icon: Activity },
    { label: 'Growth', icon: LineChartIcon },
    { label: 'Daily care', icon: HeartPulse },
    { label: 'Vaccines', icon: Syringe },
    { label: 'Appointments', icon: CalendarDays },
    { label: 'Nurtura AI', icon: Sparkles },
  ],
  doctor: [
    { label: 'Overview', icon: Activity },
    { label: 'Growth', icon: LineChartIcon },
    { label: 'Daily care', icon: HeartPulse },
    { label: 'Appointments', icon: CalendarDays },
    { label: 'Nurtura AI', icon: Sparkles },
  ],
  admin: [
    { label: 'Overview', icon: Activity },
    { label: 'Verifications', icon: ShieldCheck },
    { label: 'Audit log', icon: LineChartIcon },
  ],
};

const roleCopy: Record<Role, { name: string; subtitle: string; avatar: string }> = {
  parent: { name: 'Sarah Jenkins', subtitle: 'Parent account', avatar: 'SJ' },
  doctor: { name: 'Dr. Ananya Sharma', subtitle: 'Pediatrician', avatar: 'AS' },
  admin: { name: 'Nurtura Admin', subtitle: 'Platform administrator', avatar: 'NA' },
};

const tips = [
  'What should I track at 6 months?',
  'Help me prepare for our next checkup',
  'How do I read this growth chart?',
];

function App() {
  const [role, setRole] = useState<Role>('parent');
  const [page, setPage] = useState<Page>('Overview');
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  const [logType, setLogType] = useState('Feed');
  const [logs, setLogs] = useState([
    { type: 'Feed', detail: 'Breastfeeding · 16 min', time: '10:24 AM', icon: Droplets },
    { type: 'Nap', detail: 'Slept peacefully · 1h 20m', time: '9:05 AM', icon: Moon },
    { type: 'Diaper', detail: 'Wet diaper', time: '8:32 AM', icon: Baby },
  ]);
  const [vaccineDone, setVaccineDone] = useState(false);
  const [appointmentBooked, setAppointmentBooked] = useState(false);
  const [chat, setChat] = useState<{ from: 'ai' | 'you'; text: string }[]>([
    { from: 'ai', text: 'Hi Sarah! I can help you organize questions for your pediatrician and understand the information in Aarav’s care dashboard. What’s on your mind?' },
  ]);
  const [message, setMessage] = useState('');
  const [mobileNav, setMobileNav] = useState(false);
  const account = roleCopy[role];

  function chooseRole(nextRole: Role) {
    setRole(nextRole);
    setPage('Overview');
    setShowRoleMenu(false);
  }

  function addLog(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const detail = String(formData.get('detail') || 'Added to today’s care log');
    const now = new Date();
    setLogs([{ type: logType, detail, time: now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }), icon: logType === 'Nap' ? Moon : logType === 'Diaper' ? Baby : Droplets }, ...logs]);
    setShowLogModal(false);
    setPage('Overview');
  }

  function sendMessage(text = message) {
    const clean = text.trim();
    if (!clean) return;
    setChat([...chat, { from: 'you', text: clean }, { from: 'ai', text: 'I can help you prepare questions and find relevant information in this demo. For personal medical advice or urgent concerns, please contact your pediatrician or local emergency services.' }]);
    setMessage('');
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark"><Baby size={22} strokeWidth={2.2} /></div>
          <div><span className="brand-name">nurtura</span><span className="brand-tagline">little care, made clearer</span></div>
          <button className="icon-button close-nav" aria-label="Close menu" onClick={() => setMobileNav(false)}><X size={19} /></button>
        </div>
        <button className="baby-switcher" onClick={() => setPage('Overview')}>
          <div className="baby-avatar">A</div>
          <div className="baby-switcher-text"><span className="muted-label">YOUR LITTLE ONE</span><strong>Aarav Sharma</strong><small>6 months old</small></div>
          <ChevronDown size={16} />
        </button>
        <span className="nav-caption">YOUR SPACE</span>
        <nav className="main-nav" aria-label="Main navigation">
          {navByRole[role].map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-link ${page === label ? 'active' : ''}`} onClick={() => { setPage(label); setMobileNav(false); }}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              {label === 'Nurtura AI' && <span className="nav-new">NEW</span>}
              {page === label && <span className="active-mark" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="care-note"><div className="care-note-icon"><Heart size={16} /></div><p><strong>A gentle reminder</strong><span>Every little step counts. You’re doing great.</span></p></div>
          <button className="nav-link help-link" onClick={() => setPage('Nurtura AI')}><CircleHelp size={18} /><span>Help & support</span><ArrowRight size={15} /></button>
          <button className="profile-switcher" onClick={() => setShowRoleMenu(!showRoleMenu)}>
            <div className="profile-avatar">{account.avatar}</div>
            <div className="profile-copy"><strong>{account.name}</strong><span>{account.subtitle}</span></div>
            <MoreHorizontal size={19} />
          </button>
          {showRoleMenu && <div className="role-menu">
            <span className="muted-label">SWITCH DEMO PORTAL</span>
            {(['parent', 'doctor', 'admin'] as Role[]).map((item) => <button key={item} onClick={() => chooseRole(item)}>{item === 'parent' ? 'Parent portal' : item === 'doctor' ? 'Doctor portal' : 'Admin console'}{role === item && <Check size={15} />}</button>)}
          </div>}
        </div>
      </aside>
      {mobileNav && <button className="mobile-backdrop" aria-label="Close menu" onClick={() => setMobileNav(false)} />}
      <main className="main-area">
        <header className="topbar">
          <button className="icon-button menu-button" aria-label="Open menu" onClick={() => setMobileNav(true)}><Menu size={21} /></button>
          <div className="breadcrumb"><span>My workspace</span><ChevronRight size={14} /><strong>{page}</strong></div>
          <div className="topbar-right">
            <span className="today-label"><span className="live-dot" /> Demo environment</span>
            <div className="notification-wrap">
              <button className={`icon-button notification-button ${showNotifications ? 'pressed' : ''}`} aria-label="Notifications" onClick={() => setShowNotifications(!showNotifications)}><Bell size={19} /><i /></button>
              {showNotifications && <div className="notification-popover"><strong>You’re all caught up</strong><span>Reminders and updates will show here.</span></div>}
            </div>
            <div className="topbar-avatar">{account.avatar}</div>
          </div>
        </header>
        <div className="content-wrap">
          <div className="demo-banner"><Sparkles size={14} /><span>INTERACTIVE DEMO</span><i /> All profiles and health information shown are fictional sample data.</div>
          {page === 'Overview' && <Overview role={role} logs={logs} onLog={(type) => { setLogType(type); setShowLogModal(true); }} onPage={setPage} vaccineDone={vaccineDone} onVaccine={() => setVaccineDone(!vaccineDone)} appointmentBooked={appointmentBooked} onBook={() => setAppointmentBooked(true)} />}
          {page === 'Growth' && <GrowthPage />}
          {page === 'Daily care' && <DailyCare logs={logs} onLog={(type) => { setLogType(type); setShowLogModal(true); }} />}
          {page === 'Vaccines' && <Vaccines vaccineDone={vaccineDone} onToggle={() => setVaccineDone(!vaccineDone)} />}
          {page === 'Appointments' && <Appointments role={role} booked={appointmentBooked} onBook={() => setAppointmentBooked(true)} />}
          {page === 'Verifications' && <AdminReview />}
          {page === 'Audit log' && <AuditLog />}
          {page === 'Nurtura AI' && <AiPage chat={chat} message={message} setMessage={setMessage} onSend={sendMessage} />}
          <footer className="app-footer"><span>Made with care for every little milestone</span><span>For demo purposes only · Not medical advice</span></footer>
        </div>
      </main>
      {showLogModal && <div className="modal-backdrop" onClick={() => setShowLogModal(false)}><form className="log-modal" onClick={(event) => event.stopPropagation()} onSubmit={addLog}>
        <button type="button" className="icon-button modal-close" aria-label="Close" onClick={() => setShowLogModal(false)}><X size={19} /></button>
        <div className="modal-icon"><Plus size={19} /></div><span className="eyebrow">A LITTLE MOMENT</span><h2>Log {logType.toLowerCase()}</h2><p>Keep a gentle note of Aarav’s day. This stays in this demo session.</p>
        <label className="field-label">Type of activity</label><div className="type-options">{['Feed', 'Nap', 'Diaper'].map((type) => <button type="button" key={type} className={logType === type ? 'selected' : ''} onClick={() => setLogType(type)}>{type}</button>)}</div>
        <label className="field-label" htmlFor="log-detail">A note (optional)</label><input id="log-detail" name="detail" placeholder={logType === 'Feed' ? 'e.g. Breastfeeding · 15 min' : logType === 'Nap' ? 'e.g. Slept peacefully · 1h' : 'e.g. Wet diaper'} />
        <button className="primary-button full-button" type="submit">Save to today <ArrowRight size={16} /></button>
      </form></div>}
    </div>
  );
}

function Overview({ role, logs, onLog, onPage, vaccineDone, onVaccine, appointmentBooked, onBook }: {
  role: Role;
  logs: { type: string; detail: string; time: string; icon: typeof Activity }[];
  onLog: (type: string) => void;
  onPage: (page: Page) => void;
  vaccineDone: boolean;
  onVaccine: () => void;
  appointmentBooked: boolean;
  onBook: () => void;
}) {
  if (role === 'doctor') return <DoctorOverview onPage={onPage} />;
  if (role === 'admin') return <AdminOverview onPage={onPage} />;
  const welcome = 'A lovely day to grow, Sarah';
  const intro = 'Here’s a little look at how Aarav’s doing today.';
  return <>
    <section className="welcome-row"><div><div className="eyebrow"><span className="sun-icon">✳</span> MONDAY, NOVEMBER 30, 2026</div><h1>{welcome}<span className="heading-period">.</span></h1><p>{intro}</p></div><button className="date-button"><CalendarDays size={16} /> Today <ChevronDown size={14} /></button></section>
    <section className="hero-card">
      <div className="hero-copy"><span className="hero-kicker"><span className="kicker-star">✳</span> YOUR LITTLE ONE’S TODAY</span><h2>Growing at their<br />own <em>beautiful</em> pace.</h2><p>Small moments make a big difference. Here’s what you’ve been keeping track of.</p><button className="hero-button" onClick={() => onPage('Growth')}>Explore growth <ArrowRight size={16} /></button></div>
      <div className="hero-art" aria-hidden="true"><div className="sunburst" /><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="baby-illustration"><div className="baby-hair" /><div className="baby-face"><span /><span /><i /></div><div className="baby-body" /></div><div className="art-sticker sticker-heart"><Heart size={18} fill="currentColor" /></div><div className="art-sticker sticker-leaf">✳</div><div className="growth-bubble"><span>THIS MONTH</span><strong>+0.4 <small>kg</small></strong><i><ArrowUpRight size={12} /> growing steadily</i></div></div>
      <div className="hero-bottom"><span><span className="mini-dot" /> A little progress, every day</span><button onClick={() => onPage('Growth')}>View growth journey <ArrowRight size={14} /></button></div>
    </section>
    <div className="section-heading"><div><span className="section-overline">A QUICK CHECK-IN</span><h2>Your day, in little things</h2></div><button className="text-button" onClick={() => onPage('Daily care')}>See all activity <ArrowRight size={15} /></button></div>
    <section className="stats-grid">
      <Metric icon={<Droplets size={18} />} label="Feeds today" value={`${Math.max(3, logs.filter((log) => log.type === 'Feed').length + 2)}`} unit="sessions" color="peach" trend="A good rhythm" />
      <Metric icon={<Moon size={18} />} label="Sleep so far" value="3.5" unit="hours" color="lavender" trend="Across 2 naps" />
      <Metric icon={<LineChartIcon size={18} />} label="Last weight" value="7.8" unit="kg" color="mint" trend="May 12, 2026" />
      <Metric icon={<Heart size={18} />} label="Little milestones" value="8" unit="celebrated" color="yellow" trend="Look how far you’ve come" />
    </section>
    <section className="dashboard-columns">
      <div className="panel activity-panel">
        <div className="panel-heading"><div><span className="section-overline">THE LITTLE MOMENTS</span><h3>Today’s activity</h3></div><button className="icon-button subtle-button" aria-label="More activity options"><MoreHorizontal size={19} /></button></div>
        <div className="activity-list">{logs.slice(0, 4).map((log, index) => <div className="activity-item" key={`${log.time}-${index}`}><div className={`activity-icon activity-${log.type.toLowerCase()}`}><log.icon size={16} /></div><div className="activity-copy"><strong>{log.type}</strong><span>{log.detail}</span></div><time>{log.time}</time></div>)}</div>
        <div className="quick-log"><span>ADD A LITTLE NOTE</span><div>{['Feed', 'Nap', 'Diaper'].map((type) => <button key={type} onClick={() => onLog(type)}><Plus size={14} /> {type}</button>)}</div></div>
      </div>
      <div className="panel aside-panel">
        <div className="panel-heading"><div><span className="section-overline">COMING UP</span><h3>A gentle nudge</h3></div><div className="reminder-sparkle"><Sparkles size={17} /></div></div>
        <div className="reminder-card"><div className="reminder-icon"><Syringe size={18} /></div><div className="reminder-copy"><span>NEXT VACCINATION</span><strong>{vaccineDone ? 'You’re all caught up!' : '6-month check-in'}</strong><small>{vaccineDone ? 'Saved in this demo session' : 'Dec 4 · in 4 days'}</small></div><button className={`reminder-arrow ${vaccineDone ? 'done' : ''}`} aria-label={vaccineDone ? 'Undo completed' : 'Mark vaccine as given'} onClick={onVaccine}>{vaccineDone ? <Check size={17} /> : <ArrowRight size={17} />}</button></div>
        <div className="appointment-card"><div className="doctor-avatar">AS</div><div className="appointment-copy"><span>YOUR PEDIATRICIAN</span><strong>Dr. Ananya Sharma</strong><small>{appointmentBooked ? 'Visit requested · demo' : 'Next visit · Dec 8, 10:30 AM'}</small></div><button className="icon-button appointment-arrow" aria-label="View appointments" onClick={() => onPage('Appointments')}><ChevronRight size={17} /></button></div>
        <button className="appointment-cta" onClick={() => appointmentBooked ? onPage('Appointments') : onBook()}>{appointmentBooked ? 'View your request' : 'Book an appointment'} <ArrowRight size={14} /></button>
      </div>
    </section>
    <section className="insight-strip"><div className="insight-icon"><Sparkles size={17} /></div><p><strong>A little insight</strong><span>Aarav’s growth is following a steady path. Keep bringing your questions to each check-in.</span></p><button onClick={() => onPage('Nurtura AI')}>Explore with AI <ArrowRight size={14} /></button></section>
  </>;
}

function Metric({ icon, label, value, unit, color, trend }: { icon: ReactNode; label: string; value: string; unit: string; color: string; trend: string }) {
  return <article className="metric-card"><div className="metric-top"><div className={`metric-icon ${color}`}>{icon}</div><span className="metric-label">{label}</span><button className="metric-more" aria-label={`More about ${label}`}><MoreHorizontal size={17} /></button></div><div className="metric-value">{value}<span>{unit}</span></div><div className="metric-trend"><span className="trend-mark"><ArrowUpRight size={12} /></span>{trend}</div></article>;
}

function DoctorOverview({ onPage }: { onPage: (page: Page) => void }) {
  return <>
    <PageHeader eyebrow="YOUR CLINICAL WORKSPACE" title="Good morning, Dr. Sharma" description="A calm, organized view of your patients and today’s schedule." action={<button className="secondary-button"><CalendarDays size={15} /> Today <ChevronDown size={14} /></button>} />
    <section className="stats-grid">
      <Metric icon={<Baby size={18} />} label="Active patients" value="28" unit="families" color="mint" trend="Across your care team" />
      <Metric icon={<CalendarDays size={18} />} label="Today’s visits" value="4" unit="visits" color="lavender" trend="Next one at 10:30 AM" />
      <Metric icon={<Clock3 size={18} />} label="Visit requests" value="3" unit="to review" color="peach" trend="From verified families" />
      <Metric icon={<HeartPulse size={18} />} label="Follow-ups" value="2" unit="this week" color="yellow" trend="Ready for a check-in" />
    </section>
    <section className="dashboard-columns portal-columns">
      <div className="panel activity-panel"><div className="panel-heading"><div><span className="section-overline">YOUR CARE TEAM</span><h3>Recent patients</h3></div><button className="text-button" onClick={() => onPage('Growth')}>View growth <ArrowRight size={14} /></button></div>
        {[['Aarav Sharma', '6 months · Growth check-in', 'AS'], ['Mira Patel', '11 months · Follow-up', 'MP'], ['Ishaan Rao', '3 months · New visit', 'IR']].map(([name, detail, initials]) => <div className="patient-row" key={name}><div className="patient-avatar">{initials}</div><div className="appointment-copy"><strong>{name}</strong><small>{detail}</small></div><button className="icon-button appointment-arrow" aria-label={`View ${name}`} onClick={() => onPage('Growth')}><ChevronRight size={16} /></button></div>)}
      </div>
      <div className="panel aside-panel"><div className="panel-heading"><div><span className="section-overline">MONDAY, NOVEMBER 30</span><h3>Today’s visits</h3></div><div className="reminder-sparkle"><CalendarDays size={16} /></div></div>
        {[['10:30 AM', 'Aarav Sharma', 'Wellness visit'], ['11:15 AM', 'Mira Patel', 'Growth follow-up'], ['1:00 PM', 'Ishaan Rao', 'First consultation']].map(([time, name, kind]) => <div className="schedule-row" key={time}><span>{time}</span><div><strong>{name}</strong><small>{kind}</small></div></div>)}
        <button className="appointment-cta" onClick={() => onPage('Appointments')}>Open appointment calendar <ArrowRight size={14} /></button>
      </div>
    </section>
    <div className="insight-strip"><div className="insight-icon"><ShieldCheck size={17} /></div><p><strong>Demo workspace</strong><span>Sample patients and visit details are fictional and do not represent real clinical records.</span></p><button onClick={() => onPage('Nurtura AI')}>Explore AI summaries <ArrowRight size={14} /></button></div>
  </>;
}

function AdminOverview({ onPage }: { onPage: (page: Page) => void }) {
  return <>
    <PageHeader eyebrow="PLATFORM AT A GLANCE" title="A thoughtful start" description="A sample overview of the Nurtura platform. All figures below are fictional demo data." action={<span className="verified-tag"><span className="live-dot" /> DEMO ENVIRONMENT</span>} />
    <section className="stats-grid">
      <Metric icon={<HeartPulse size={18} />} label="Total families" value="2,190" unit="parents" color="mint" trend="Fictional demo metric" />
      <Metric icon={<ShieldCheck size={18} />} label="Verified clinicians" value="185" unit="doctors" color="lavender" trend="Fictional demo metric" />
      <Metric icon={<Clock3 size={18} />} label="Needs review" value="14" unit="applications" color="peach" trend="Sample verification queue" />
      <Metric icon={<CalendarDays size={18} />} label="Appointments" value="4,620" unit="all time" color="yellow" trend="Fictional demo metric" />
    </section>
    <section className="dashboard-columns portal-columns">
      <div className="panel activity-panel"><div className="panel-heading"><div><span className="section-overline">KEEPING CARE TRUSTED</span><h3>Verification queue</h3></div><button className="text-button" onClick={() => onPage('Verifications')}>Review queue <ArrowRight size={14} /></button></div>
        {[['Dr. Maya Kapoor', 'Pediatrics · submitted today', 'MK'], ['Dr. Leo Chen', 'Neonatology · submitted yesterday', 'LC'], ['Dr. Priya Nair', 'Pediatrics · submitted yesterday', 'PN']].map(([name, detail, initials]) => <div className="patient-row" key={name}><div className="patient-avatar">{initials}</div><div className="appointment-copy"><strong>{name}</strong><small>{detail}</small></div><span className="due-pill">PENDING</span></div>)}
      </div>
      <div className="panel aside-panel"><div className="panel-heading"><div><span className="section-overline">RECENT ACTIVITY</span><h3>Platform audit</h3></div><div className="reminder-sparkle"><Activity size={16} /></div></div>
        {[['10:42 AM', 'Doctor profile submitted'], ['9:18 AM', 'Parent account created'], ['Yesterday', 'Verification reviewed']].map(([time, event]) => <div className="schedule-row" key={event}><span>{time}</span><div><strong>{event}</strong><small>Sample audit event</small></div></div>)}
        <button className="appointment-cta" onClick={() => onPage('Audit log')}>View all activity <ArrowRight size={14} /></button>
      </div>
    </section>
    <div className="insight-strip"><div className="insight-icon"><ShieldCheck size={17} /></div><p><strong>Privacy first</strong><span>For this prototype, admin actions are examples only and do not affect real accounts.</span></p><button onClick={() => onPage('Verifications')}>Explore governance <ArrowRight size={14} /></button></div>
  </>;
}

function AdminReview() {
  const [reviewed, setReviewed] = useState<string[]>([]);
  const applicants = [['Dr. Maya Kapoor', 'Pediatrics · MED-DEMO-1042', 'MK'], ['Dr. Leo Chen', 'Neonatology · MED-DEMO-2086', 'LC'], ['Dr. Priya Nair', 'Pediatrics · MED-DEMO-3119', 'PN']];
  return <><PageHeader eyebrow="TRUST & SAFETY" title="Doctor verifications" description="Review sample practitioner profiles. Actions only update this browser demo." />
    <div className="vaccine-note"><div className="vaccine-note-icon"><ShieldCheck size={17} /></div><p><strong>Credential review matters</strong><span>These are fictional sample applicants. This demo does not verify real medical licenses.</span></p></div>
    <section className="panel review-panel"><div className="panel-heading"><div><span className="section-overline">PENDING REVIEW</span><h3>Practitioner applications</h3></div><span className="due-pill">{applicants.length - reviewed.length} TO REVIEW</span></div>
      {applicants.map(([name, detail, initials]) => <div className="review-row" key={name}><div className="patient-avatar">{initials}</div><div className="appointment-copy"><strong>{name}</strong><small>{detail}</small></div>{reviewed.includes(name) ? <span className="verified-tag"><Check size={13} /> REVIEWED</span> : <button className="secondary-button compact" onClick={() => setReviewed([...reviewed, name])}>Mark reviewed <Check size={14} /></button>}</div>)}
    </section>
  </>;
}

function AuditLog() {
  return <><PageHeader eyebrow="TRANSPARENCY BY DESIGN" title="Platform activity" description="A sample audit trail for this non-connected demo environment." />
    <section className="panel timeline-panel"><div className="panel-heading"><div><span className="section-overline">RECENT EVENTS</span><h3>Audit log</h3></div><button className="secondary-button compact"><CalendarDays size={14} /> Last 7 days</button></div>
      {[['10:42 AM', 'Doctor profile submitted', 'A new practitioner application entered the sample review queue.', 'New application'], ['9:18 AM', 'Parent account created', 'A fictional sample account was added to the demo.', 'Account event'], ['Yesterday, 4:32 PM', 'Verification reviewed', 'A sample administrator completed a review action.', 'Review event'], ['Yesterday, 1:15 PM', 'Appointment requested', 'A fictional family requested a sample visit.', 'Care event']].map(([time, title, detail, kind]) => <div className="audit-row" key={title}><time>{time}</time><div><strong>{title}</strong><span>{detail}</span></div><span className="audit-kind">{kind}</span></div>)}
    </section>
  </>;
}

function GrowthPage() {
  return <><PageHeader eyebrow="A LITTLE AT A TIME" title="A growing story" description="Every baby finds their own rhythm. Here’s Aarav’s growth journey so far." action={<button className="secondary-button"><CalendarDays size={15} /> Last 6 months <ChevronDown size={14} /></button>} />
    <section className="growth-summary"><div className="growth-highlight"><div className="metric-icon mint"><LineChartIcon size={18} /></div><span className="section-overline">LATEST WEIGHT</span><div className="big-reading">7.8 <small>kg</small></div><div className="growth-delta"><ArrowUpRight size={14} /> +0.4 kg since last visit</div><span className="reading-date">Recorded Nov 24, 2026</span></div>
      <div className="growth-chart panel"><div className="panel-heading"><div><span className="section-overline">WEIGHT FOR AGE</span><h3>Aarav’s growth curve</h3></div><button className="icon-button subtle-button"><MoreHorizontal size={19} /></button></div><div className="chart-legend"><span><i className="legend-baby" /> Aarav</span><span><i className="legend-average" /> WHO median reference</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><LineChart data={growthData} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}><CartesianGrid stroke="#edf0eb" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8f9992', fontSize: 11 }} dy={10} /><YAxis domain={[0, 10]} axisLine={false} tickLine={false} tick={{ fill: '#a2aaa4', fontSize: 11 }} /><Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e8ede8', boxShadow: '0 8px 24px #1e35241a', fontSize: 12 }} formatter={(value) => [`${value} kg`, '']} /><Line type="monotone" dataKey="average" stroke="#d7ddd7" strokeWidth={2} strokeDasharray="5 6" dot={false} /><Line type="monotone" dataKey="baby" stroke="#3b7163" strokeWidth={3} activeDot={{ r: 5, fill: '#3b7163', stroke: '#fff', strokeWidth: 3 }} dot={{ r: 3, fill: '#3b7163', stroke: '#fff', strokeWidth: 2 }} /></LineChart></ResponsiveContainer></div><div className="chart-footnote"><ShieldCheck size={14} /> Reference curves are illustrative demo data, not a medical assessment.</div></div></section>
    <div className="section-heading"><div><span className="section-overline">RECENT CHECK-INS</span><h2>Measurements</h2></div><button className="text-button"><Plus size={15} /> Log measurement</button></div><section className="panel measurements"><div className="measurement-row measurement-head"><span>DATE</span><span>WEIGHT</span><span>HEIGHT</span><span>NOTE</span><span /></div>{[['Nov 24, 2026', '7.8 kg', '66.2 cm', '6-month check-in'], ['Oct 10, 2026', '7.4 kg', '64.8 cm', 'Growing steadily'], ['Sep 12, 2026', '6.9 kg', '62.5 cm', '4-month check-in']].map((row) => <div className="measurement-row" key={row[0]}>{row.map((cell) => <span key={cell}>{cell}</span>)}<button className="icon-button subtle-button"><MoreHorizontal size={17} /></button></div>)}</section>
  </>;
}

function DailyCare({ logs, onLog }: { logs: { type: string; detail: string; time: string; icon: typeof Activity }[]; onLog: (type: string) => void }) {
  return <><PageHeader eyebrow="THE LITTLE MOMENTS" title="Daily care" description="A simple place to notice the patterns in Aarav’s day." action={<button className="primary-button" onClick={() => onLog('Feed')}><Plus size={16} /> Add a moment</button>} />
    <div className="care-overview-grid"><Metric icon={<Droplets size={18} />} label="Feeds" value="5" unit="today" color="peach" trend="Last one at 10:24 AM" /><Metric icon={<Moon size={18} />} label="Sleep" value="3.5" unit="hours" color="lavender" trend="2 little naps" /><Metric icon={<Baby size={18} />} label="Diapers" value="4" unit="today" color="mint" trend="All looking good" /></div>
    <section className="panel timeline-panel"><div className="panel-heading"><div><span className="section-overline">MONDAY, MAY 18</span><h3>Today’s timeline</h3></div><button className="secondary-button compact">Today <ChevronDown size={14} /></button></div><div className="timeline">{logs.map((log, i) => <div className="timeline-item" key={`${log.time}-${i}`}><time>{log.time}</time><div className={`activity-icon activity-${log.type.toLowerCase()}`}><log.icon size={16} /></div><div className="activity-copy"><strong>{log.type}</strong><span>{log.detail}</span></div><button className="icon-button subtle-button"><MoreHorizontal size={17} /></button></div>)}</div></section>
  </>;
}

function Vaccines({ vaccineDone, onToggle }: { vaccineDone: boolean; onToggle: () => void }) {
  return <><PageHeader eyebrow="HERE WHEN YOU NEED IT" title="Vaccine schedule" description="A friendly overview to help keep those important dates in view." action={<button className="secondary-button"><CalendarDays size={15} /> Schedule <ChevronDown size={14} /></button>} />
    <div className="vaccine-note"><div className="vaccine-note-icon"><Heart size={17} /></div><p><strong>One step at a time</strong><span>Schedules vary by child and location. Confirm timing with your pediatrician.</span></p></div>
    <section className="panel vaccine-panel"><div className="panel-heading"><div><span className="section-overline">UP NEXT</span><h3>Coming up for Aarav</h3></div><span className="due-pill">{vaccineDone ? 'COMPLETED' : 'IN 4 DAYS'}</span></div><div className="vaccine-item"><div className="vaccine-icon"><Syringe size={19} /></div><div className="vaccine-detail"><strong>6-month check-in</strong><span>Recommended schedule · Dec 4, 2026</span><small>Discuss the schedule with your pediatrician at your next visit.</small></div><button className={vaccineDone ? 'secondary-button' : 'primary-button'} onClick={onToggle}>{vaccineDone ? <><Check size={15} /> Mark as upcoming</> : <><Check size={15} /> Mark as given</>}</button></div></section>
    <section className="panel vaccine-panel previous-vaccine"><div className="panel-heading"><div><span className="section-overline">LOOKING BACK</span><h3>Previous check-ins</h3></div></div>{[['4-month check-in', 'September 18, 2026'], ['2-month check-in', 'July 18, 2026']].map(([name, date]) => <div className="previous-row" key={name}><span className="completed-check"><Check size={14} /></span><div><strong>{name}</strong><span>{date}</span></div><span className="completed-label">COMPLETED</span></div>)}</section>
  </>;
}

function Appointments({ role, booked, onBook }: { role: Role; booked: boolean; onBook: () => void }) {
  return <><PageHeader eyebrow="A PARTNER IN YOUR CARE" title={role === 'doctor' ? 'Your appointments' : 'Care, together'} description={role === 'doctor' ? 'A tidy view of your upcoming patient visits.' : 'Stay connected with your pediatrician, every step of the way.'} action={<button className="primary-button" onClick={onBook}><Plus size={16} /> Request a visit</button>} />
    <section className="panel doctor-profile"><div className="doctor-avatar doctor-avatar-large">AS</div><div className="doctor-info"><span className="verified-tag"><ShieldCheck size={13} /> VERIFIED PEDIATRICIAN</span><h3>Dr. Ananya Sharma</h3><span>Pediatrics · Little Grove Children’s Clinic</span><div className="doctor-meta"><span><CalendarDays size={14} /> Video & in-person visits</span><span><Clock3 size={14} /> Usually replies in a day</span></div></div><button className="secondary-button message-doctor"><MessageCircle size={15} /> Message</button></section>
    <div className="section-heading"><div><span className="section-overline">UPCOMING</span><h2>Your care calendar</h2></div></div><section className="panel appointment-list"><div className="appointment-list-row"><div className="calendar-tile"><span>DEC</span><strong>8</strong></div><div className="appointment-details"><span className="appointment-kind">WELLNESS VISIT</span><strong>{appointmentTitle(booked)}</strong><span>Dr. Ananya Sharma · Little Grove Clinic</span></div><div className="appointment-time"><Clock3 size={14} /> 10:30 AM</div><button className="icon-button subtle-button"><MoreHorizontal size={18} /></button></div></section>
    {booked && <div className="success-message"><Check size={16} /> Visit request saved in this demo session. No real appointment was sent.</div>}
  </>;
}

function appointmentTitle(booked: boolean) { return booked ? 'Visit request received' : 'Aarav’s 6-month check-in'; }

function AiPage({ chat, message, setMessage, onSend }: { chat: { from: 'ai' | 'you'; text: string }[]; message: string; setMessage: (value: string) => void; onSend: (text?: string) => void }) {
  return <><PageHeader eyebrow="A THOUGHTFUL LITTLE HELPER" title="Meet Nurtura AI" description="A gentle guide to help you organize questions and learn about your care dashboard." />
    <div className="ai-layout"><section className="panel ai-chat-panel"><div className="ai-chat-header"><div className="ai-avatar"><Sparkles size={18} /></div><div><strong>Your care companion</strong><span><i className="live-dot" /> Here to help you prepare</span></div><button className="icon-button subtle-button"><MoreHorizontal size={18} /></button></div><div className="chat-messages">{chat.map((item, index) => <div key={index} className={`chat-message ${item.from === 'you' ? 'from-user' : ''}`}>{item.from === 'ai' && <div className="chat-ai-mark"><Sparkles size={13} /></div>}<p>{item.text}</p></div>)}</div><div className="suggestion-area"><span>TRY ASKING</span><div>{tips.map((tip) => <button key={tip} onClick={() => onSend(tip)}>{tip}</button>)}</div></div><form className="chat-composer" onSubmit={(event) => { event.preventDefault(); onSend(); }}><input aria-label="Message Nurtura AI" placeholder="Ask a question or make a note…" value={message} onChange={(event) => setMessage(event.target.value)} /><button className="send-button" aria-label="Send message" type="submit"><Send size={17} /></button></form></section>
      <aside className="ai-aside"><div className="ai-info-card"><div className="ai-aside-icon"><HeartPulse size={19} /></div><span className="section-overline">BUILT FOR PEACE OF MIND</span><h3>A little help, never a diagnosis.</h3><p>Nurtura AI is designed to explain general information and help you prepare for a conversation with your care team.</p><div className="ai-boundary"><ShieldCheck size={16} /><span>It can’t diagnose, prescribe, or replace your pediatrician.</span></div></div><div className="ai-info-card soft-card"><span className="section-overline">GOOD TO KNOW</span><p>If you think your baby may need urgent care, contact your local emergency service or healthcare professional right away.</p></div></aside></div>
  </>;
}

function PageHeader({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <section className="page-header"><div><span className="section-overline">{eyebrow}</span><h1>{title}<span className="heading-period">.</span></h1><p>{description}</p></div>{action}</section>;
}

export default App;
