import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Command,
  Download,
  Ellipsis,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LifeBuoy,
  ListChecks,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
  UsersRound,
  WalletCards,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/")({
  component: InstituteOS,
  head: () => ({
    meta: [
      { title: "InstituteOS | Institute dashboard" },
      {
        name: "description",
        content:
          "A clear, connected workspace for running classes, people and learning at your institute.",
      },
      { property: "og:title", content: "InstituteOS | Institute dashboard" },
      {
        property: "og:description",
        content:
          "A clear, connected workspace for running classes, people and learning at your institute.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const navigation = [
  {
    label: "WORKSPACE",
    items: [
      { name: "Dashboard", icon: LayoutDashboard },
      { name: "Students", icon: UsersRound, count: "248" },
      { name: "Trainers", icon: GraduationCap },
      { name: "Courses", icon: BookOpen },
      { name: "Batches", icon: Users },
    ],
  },
  {
    label: "TEACHING",
    items: [
      { name: "Schedule", icon: CalendarDays },
      { name: "Attendance", icon: ListChecks },
      { name: "Learning materials", icon: FileText },
      { name: "Assignments", icon: Check },
      { name: "Examinations", icon: ShieldCheck },
    ],
  },
  {
    label: "OPERATIONS",
    items: [
      { name: "Fees", icon: WalletCards },
      { name: "Reports", icon: Activity },
      { name: "Settings", icon: Settings2 },
    ],
  },
];

type Student = {
  id: string;
  name: string;
  email: string;
  course: string;
  batch: string;
  status: "Active" | "On leave";
  initials: string;
};

const startingStudents: Student[] = [
  { id: "ZL-2026-001", name: "Aarav Mehta", email: "aarav.mehta@email.com", course: "Full Stack Development", batch: "FS-24 · Morning", status: "Active", initials: "AM" },
  { id: "ZL-2026-002", name: "Ishita Rao", email: "ishita.rao@email.com", course: "Data Analytics", batch: "DA-12 · Evening", status: "Active", initials: "IR" },
  { id: "ZL-2026-003", name: "Kabir Shah", email: "kabir.shah@email.com", course: "UI/UX Design", batch: "UX-08 · Weekend", status: "On leave", initials: "KS" },
  { id: "ZL-2026-004", name: "Mira Nair", email: "mira.nair@email.com", course: "Full Stack Development", batch: "FS-24 · Morning", status: "Active", initials: "MN" },
  { id: "ZL-2026-005", name: "Dev Patel", email: "dev.patel@email.com", course: "Cloud & DevOps", batch: "CD-06 · Evening", status: "Active", initials: "DP" },
  { id: "ZL-2026-006", name: "Anaya Kapoor", email: "anaya.k@email.com", course: "Data Analytics", batch: "DA-12 · Evening", status: "Active", initials: "AK" },
];

type ModuleRow = { name: string; detail: string; status: string; updated: string; initials: string };

const moduleRows: Record<string, ModuleRow[]> = {
  Trainers: [
    { name: "Rohan Desai", detail: "Full Stack · 3 batches", status: "Available", updated: "Today, 9:12 AM", initials: "RD" },
    { name: "Priya Menon", detail: "Data Analytics · 2 batches", status: "In class", updated: "Today, 8:45 AM", initials: "PM" },
    { name: "Neel Khanna", detail: "UI/UX Design · 2 batches", status: "Available", updated: "Yesterday", initials: "NK" },
    { name: "Sana Iyer", detail: "Cloud & DevOps · 1 batch", status: "On leave", updated: "Jun 14, 2026", initials: "SI" },
  ],
  Courses: [
    { name: "Full Stack Development", detail: "24 weeks · 8 modules", status: "Published", updated: "Jun 18, 2026", initials: "FS" },
    { name: "Data Analytics", detail: "16 weeks · 6 modules", status: "Published", updated: "Jun 16, 2026", initials: "DA" },
    { name: "UI/UX Design", detail: "12 weeks · 5 modules", status: "Published", updated: "Jun 12, 2026", initials: "UX" },
    { name: "Cloud & DevOps", detail: "18 weeks · 7 modules", status: "Draft", updated: "Jun 10, 2026", initials: "CD" },
  ],
  Batches: [
    { name: "FS-24 · Morning", detail: "Full Stack Development · 32 students", status: "In progress", updated: "Mon–Fri · 9:00 AM", initials: "24" },
    { name: "DA-12 · Evening", detail: "Data Analytics · 26 students", status: "In progress", updated: "Mon–Thu · 6:00 PM", initials: "12" },
    { name: "UX-08 · Weekend", detail: "UI/UX Design · 18 students", status: "In progress", updated: "Sat–Sun · 10:00 AM", initials: "08" },
    { name: "CD-06 · Evening", detail: "Cloud & DevOps · 21 students", status: "Starting soon", updated: "Starts Jun 24, 2026", initials: "06" },
  ],
  Schedule: [
    { name: "React patterns & state", detail: "Full Stack · Batch FS-24 · Rohan Desai", status: "Live now", updated: "9:00–10:30 AM · Room 204", initials: "RD" },
    { name: "SQL joins in practice", detail: "Data Analytics · Batch DA-12 · Priya Menon", status: "Upcoming", updated: "11:00 AM–12:30 PM · Lab 2", initials: "PM" },
    { name: "Design systems workshop", detail: "UI/UX Design · Batch UX-08 · Neel Khanna", status: "Upcoming", updated: "2:00–3:30 PM · Studio A", initials: "NK" },
  ],
  Attendance: [
    { name: "Full Stack · FS-24", detail: "32 students · Today's session", status: "92% present", updated: "Updated at 9:42 AM", initials: "FS" },
    { name: "Data Analytics · DA-12", detail: "26 students · Today's session", status: "88% present", updated: "Updated at 8:55 AM", initials: "DA" },
    { name: "UI/UX Design · UX-08", detail: "18 students · Last session", status: "94% present", updated: "Yesterday at 11:10 AM", initials: "UX" },
  ],
  "Learning materials": [
    { name: "React hooks — session notes", detail: "PDF · Full Stack · FS-24", status: "Published", updated: "Today, 9:36 AM", initials: "PDF" },
    { name: "SQL query practice set", detail: "Worksheet · Data Analytics · DA-12", status: "Published", updated: "Yesterday", initials: "DOC" },
    { name: "Design tokens starter kit", detail: "Figma link · UI/UX Design · UX-08", status: "Published", updated: "Jun 17, 2026", initials: "FIG" },
  ],
  Assignments: [
    { name: "Build a responsive course page", detail: "Full Stack · FS-24 · 32 students", status: "18 to review", updated: "Due Jun 21, 2026", initials: "FS" },
    { name: "Exploratory data analysis", detail: "Data Analytics · DA-12 · 26 students", status: "Due soon", updated: "Due Jun 23, 2026", initials: "DA" },
    { name: "Mobile app user flow", detail: "UI/UX Design · UX-08 · 18 students", status: "Published", updated: "Due Jun 26, 2026", initials: "UX" },
  ],
  Examinations: [
    { name: "Frontend fundamentals · Mid-course", detail: "Full Stack · FS-24 · 30 questions", status: "Upcoming", updated: "Jun 25, 2026 · 10:00 AM", initials: "FS" },
    { name: "Statistics & probability", detail: "Data Analytics · DA-12 · 24 questions", status: "In progress", updated: "Closes today at 8:00 PM", initials: "DA" },
  ],
  Fees: [
    { name: "June instalments", detail: "248 learners · ₹18.4L billed", status: "₹2.8L pending", updated: "Due Jun 30, 2026", initials: "₹" },
    { name: "Scholarship review", detail: "7 applications awaiting review", status: "Needs review", updated: "Updated today", initials: "SC" },
  ],
  Reports: [
    { name: "Monthly attendance summary", detail: "All active batches · May 2026", status: "Ready", updated: "Generated Jun 1, 2026", initials: "AT" },
    { name: "Student enrolment overview", detail: "Admissions by course · Q2 2026", status: "Ready", updated: "Generated Jun 1, 2026", initials: "EN" },
    { name: "Trainer workload report", detail: "Assigned hours · June 2026", status: "Ready", updated: "Generated today", initials: "TR" },
  ],
  Settings: [
    { name: "Institute profile", detail: "Name, contact details and branding", status: "Configured", updated: "Updated Jun 10, 2026", initials: "IP" },
    { name: "Branches & classrooms", detail: "2 branches · 8 classrooms", status: "Configured", updated: "Updated Jun 8, 2026", initials: "BR" },
    { name: "Notifications", detail: "Email reminders and in-app alerts", status: "Configured", updated: "Updated Jun 3, 2026", initials: "NO" },
  ],
};

const attendanceData = [
  { day: "Mon", attendance: 84, enrollment: 34 },
  { day: "Tue", attendance: 91, enrollment: 42 },
  { day: "Wed", attendance: 88, enrollment: 38 },
  { day: "Thu", attendance: 95, enrollment: 52 },
  { day: "Fri", attendance: 89, enrollment: 46 },
  { day: "Sat", attendance: 93, enrollment: 58 },
  { day: "Sun", attendance: 96, enrollment: 48 },
];

function InstituteOS() {
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [students, setStudents] = useState(startingStudents);
  const [studentDialogOpen, setStudentDialogOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [search, setSearch] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const filteredStudents = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return students;
    return students.filter((student) =>
      [student.name, student.id, student.email, student.course, student.batch]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search, students]);

  const openSection = (section: string) => {
    setActiveSection(section);
    setMobileNavOpen(false);
  };

  const submitStudent = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;
    const initials = newName
      .trim()
      .split(/\s+/)
      .map((part) => part[0] ?? "")
      .slice(0, 2)
      .join("")
      .toUpperCase();
    setStudents((current) => [
      {
        id: `ZL-2026-${String(current.length + 1).padStart(3, "0")}`,
        name: newName.trim(),
        email: newEmail.trim(),
        course: "Not assigned",
        batch: "Not assigned",
        status: "Active",
        initials,
      },
      ...current,
    ]);
    setNewName("");
    setNewEmail("");
    setStudentDialogOpen(false);
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNavOpen ? "sidebar-open" : ""}`}>
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true"><span>i</span></div>
          <div className="brand-copy">
            <span className="brand-name">Institute<span>OS</span></span>
            <span className="brand-subtitle">by Zyntrava Labs</span>
          </div>
          <button className="icon-button sidebar-close" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)}><X size={18} /></button>
        </div>

        <button className="institute-switcher">
          <div className="institute-avatar">N</div>
          <span className="switcher-copy"><strong>Northstar Academy</strong><small>Institute workspace</small></span>
          <ChevronDown size={16} className="switcher-chevron" />
        </button>

        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.label}>
              <p className="nav-label">{group.label}</p>
              {group.items.map(({ name, icon: Icon, count }) => (
                <button
                  key={name}
                  className={`nav-link ${activeSection === name ? "nav-link-active" : ""}`}
                  onClick={() => openSection(name)}
                  aria-current={activeSection === name ? "page" : undefined}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{name}</span>
                  {count ? <span className="nav-count">{count}</span> : null}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><CircleHelp size={17} /></div>
            <div><strong>Need a hand?</strong><span>Visit the help centre</span></div>
            <ArrowRight size={15} />
          </div>
          <div className="sidebar-footnote"><span className="status-dot" /> Demo workspace <span className="footnote-divider">·</span> v1.0</div>
          <div className="sidebar-user">
            <Avatar className="user-avatar"><AvatarFallback>AK</AvatarFallback></Avatar>
            <span className="user-copy"><strong>Ananya Kapoor</strong><small>Institute administrator</small></span>
            <MoreHorizontal size={19} className="user-more" />
          </div>
          <div className="maker-credit">A Zyntrava Labs product</div>
        </div>
      </aside>

      {mobileNavOpen ? <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} /> : null}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}><Menu size={20} /></button>
            <div className="breadcrumbs"><span>Northstar Academy</span><ChevronRight size={14} /><strong>{activeSection}</strong></div>
          </div>
          <div className="topbar-actions">
            <form className="global-search" onSubmit={(event) => { event.preventDefault(); openSection("Students"); }}>
              <Search size={16} />
              <input aria-label="Search the workspace" placeholder="Search anything..." value={search} onChange={(event) => setSearch(event.target.value)} />
              <kbd><Command size={11} /> K</kbd>
            </form>
            <div className="notification-wrap">
              <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNotificationsOpen((open) => !open)}>
                <Bell size={18} /> <span className="notification-dot" />
              </button>
              {notificationsOpen ? (
                <div className="notification-popover">
                  <div className="notification-head"><strong>Notifications</strong><Badge variant="secondary">2 new</Badge></div>
                  <div className="notification-item"><span className="notif-marker notif-blue"><CalendarDays size={14} /></span><div><strong>Class starts in 30 minutes</strong><p>React patterns · Batch FS-24</p><small>8:30 AM</small></div></div>
                  <div className="notification-item"><span className="notif-marker notif-green"><Users size={14} /></span><div><strong>3 new enrolments</strong><p>Added to Data Analytics</p><small>Yesterday</small></div></div>
                  <button className="notification-all" onClick={() => { setNotificationsOpen(false); openSection("Reports"); }}>View activity <ArrowRight size={14} /></button>
                </div>
              ) : null}
            </div>
            <div className="topbar-divider" />
            <button className="topbar-profile" aria-label="Current user Ananya Kapoor"><Avatar className="top-avatar"><AvatarFallback>AK</AvatarFallback></Avatar><ChevronDown size={14} /></button>
          </div>
        </header>

        <div className="page-content">
          <div className="demo-notice"><Sparkles size={14} /><span><strong>Demo workspace</strong> — sample institute data for preview</span><button aria-label="Dismiss demo notice" onClick={(event) => event.currentTarget.parentElement?.remove()}><X size={14} /></button></div>
          {activeSection === "Dashboard" ? (
            <Dashboard onOpen={openSection} />
          ) : activeSection === "Students" ? (
            <StudentsPage
              students={filteredStudents}
              search={search}
              onSearch={setSearch}
              onAdd={() => setStudentDialogOpen(true)}
            />
          ) : (
            <ModulePage title={activeSection} search={search} onSearch={setSearch} />
          )}
          <footer className="page-footer"><span>© 2026 Zyntrava Labs</span><span>InstituteOS <span className="footer-separator">·</span> One platform. Complete institute management.</span></footer>
        </div>
      </main>

      <Dialog open={studentDialogOpen} onOpenChange={setStudentDialogOpen}>
        <DialogContent className="student-dialog">
          <DialogHeader>
            <div className="dialog-icon"><UsersRound size={19} /></div>
            <DialogTitle>Add a student</DialogTitle>
            <DialogDescription>Start a learner profile for Northstar Academy.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submitStudent} className="student-form">
            <label htmlFor="student-name">Full name</label>
            <Input id="student-name" autoFocus placeholder="e.g. Maya Sharma" value={newName} onChange={(event) => setNewName(event.target.value)} required />
            <label htmlFor="student-email">Email address</label>
            <Input id="student-email" type="email" placeholder="maya@example.com" value={newEmail} onChange={(event) => setNewEmail(event.target.value)} required />
            <div className="demo-form-note"><Sparkles size={14} /> Preview only — new entries reset when you refresh.</div>
            <div className="dialog-actions"><Button type="button" variant="outline" onClick={() => setStudentDialogOpen(false)}>Cancel</Button><Button type="submit"><Plus size={16} /> Add student</Button></div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Dashboard({ onOpen }: { onOpen: (section: string) => void }) {
  const stats = [
    { label: "Total students", value: "248", change: "+12.8%", note: "vs. last month", icon: UsersRound, tint: "tint-blue", up: true },
    { label: "Active batches", value: "12", change: "+2", note: "this month", icon: BookOpen, tint: "tint-violet", up: true },
    { label: "Today's attendance", value: "91.4%", change: "+3.2%", note: "vs. last week", icon: ListChecks, tint: "tint-green", up: true },
    { label: "Fee collection", value: "₹18.4L", change: "84.2%", note: "of monthly target", icon: WalletCards, tint: "tint-amber", up: false },
  ];

  return (
    <>
      <div className="welcome-row">
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" /> MONDAY, JUNE 22, 2026</p>
          <h1>Good morning, Ananya <span className="wave">✦</span></h1>
          <p className="welcome-subtitle">Here’s what’s happening at your institute today.</p>
        </div>
        <div className="welcome-actions">
          <Button variant="outline" className="export-button" onClick={() => onOpen("Reports")}><Download size={16} /> Export report</Button>
          <Button className="primary-action" onClick={() => onOpen("Schedule")}><Plus size={17} /> Schedule a class</Button>
        </div>
      </div>

      <section className="stats-grid" aria-label="Institute overview">
        {stats.map(({ label, value, change, note, icon: Icon, tint, up }) => (
          <article className="stat-card" key={label}>
            <div className="stat-top"><span>{label}</span><span className={`stat-icon ${tint}`}><Icon size={17} /></span></div>
            <div className="stat-value">{value}</div>
            <div className="stat-bottom"><span className={`stat-change ${up ? "change-positive" : "change-neutral"}`}>{up ? <ArrowUpRight size={13} /> : null}{change}</span><span>{note}</span></div>
          </article>
        ))}
      </section>

      <div className="dashboard-grid">
        <section className="panel attendance-panel">
          <div className="panel-heading">
            <div><div className="panel-title-row"><h2>Attendance overview</h2><span className="live-indicator"><span /> LIVE</span></div><p>Daily attendance across all active batches</p></div>
            <button className="select-pill">This week <ChevronDown size={14} /></button>
          </div>
          <div className="chart-legend"><span><i className="legend-dot legend-blue" /> Attendance rate</span><span><i className="legend-dot legend-mint" /> Weekly average</span></div>
          <div className="attendance-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceData} margin={{ top: 10, right: 4, left: -22, bottom: 0 }}>
                <defs><linearGradient id="attendanceFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.17} /><stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.015} /></linearGradient></defs>
                <CartesianGrid vertical={false} stroke="var(--chart-grid)" strokeDasharray="3 5" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "var(--chart-label)", fontSize: 11 }} dy={9} />
                <YAxis domain={[60, 100]} axisLine={false} tickLine={false} tick={{ fill: "var(--chart-label)", fontSize: 11 }} tickFormatter={(value: number) => `${value}%`} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", boxShadow: "0 12px 30px rgba(20, 33, 61, .10)", background: "var(--card)", color: "var(--foreground)" }} formatter={(value: number) => [`${value}%`, "Attendance"]} />
                <Area type="monotone" dataKey="attendance" stroke="var(--chart-1)" strokeWidth={2.5} fill="url(#attendanceFill)" activeDot={{ r: 5, strokeWidth: 3, stroke: "var(--card)" }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-summary"><span className="summary-icon"><Activity size={15} /></span><span>Attendance is up <strong>3.2%</strong> compared to last week</span><ArrowUpRight size={15} className="summary-trend" /></div>
        </section>

        <section className="panel sessions-panel">
          <div className="panel-heading"><div><h2>Today’s sessions</h2><p>Monday, June 22</p></div><button className="panel-more" aria-label="More session options"><Ellipsis size={20} /></button></div>
          <div className="session-list">
            <article className="session-item session-live">
              <div className="session-time"><strong>09:00</strong><span>AM</span></div><div className="session-track"><span /></div>
              <div className="session-info"><div className="session-titleline"><h3>React patterns & state</h3><span className="live-tag"><i /> LIVE</span></div><p>Full Stack Development <span>·</span> FS-24</p><div className="session-meta"><Avatar className="mini-avatar"><AvatarFallback>RD</AvatarFallback></Avatar><span>Rohan Desai</span><span className="session-location">Room 204</span></div></div>
            </article>
            <article className="session-item">
              <div className="session-time"><strong>11:00</strong><span>AM</span></div><div className="session-track"><span /></div>
              <div className="session-info"><h3>SQL joins in practice</h3><p>Data Analytics <span>·</span> DA-12</p><div className="session-meta"><Avatar className="mini-avatar avatar-lilac"><AvatarFallback>PM</AvatarFallback></Avatar><span>Priya Menon</span><span className="session-location">Lab 2</span></div></div>
            </article>
            <article className="session-item">
              <div className="session-time"><strong>02:00</strong><span>PM</span></div><div className="session-track session-track-last"><span /></div>
              <div className="session-info"><h3>Design systems workshop</h3><p>UI/UX Design <span>·</span> UX-08</p><div className="session-meta"><Avatar className="mini-avatar avatar-peach"><AvatarFallback>NK</AvatarFallback></Avatar><span>Neel Khanna</span><span className="session-location">Studio A</span></div></div>
            </article>
          </div>
          <button className="panel-link" onClick={() => onOpen("Schedule")}>View full schedule <ArrowRight size={15} /></button>
        </section>

        <section className="panel activity-panel">
          <div className="panel-heading"><div><h2>Recent activity</h2><p>Latest updates from your institute</p></div><button className="panel-more" aria-label="More activity options"><Ellipsis size={20} /></button></div>
          <div className="activity-list">
            <div className="activity-row"><span className="activity-icon activity-student"><UsersRound size={15} /></span><div><p><strong>3 new students</strong> enrolled in <b>Data Analytics</b></p><span>20 min ago <i>·</i> by Ananya Kapoor</span></div></div>
            <div className="activity-row"><span className="activity-icon activity-material"><FileText size={15} /></span><div><p><strong>New class notes</strong> added to <b>FS-24</b></p><span>1 hour ago <i>·</i> by Rohan Desai</span></div></div>
            <div className="activity-row"><span className="activity-icon activity-attendance"><Check size={15} /></span><div><p><strong>Attendance submitted</strong> for <b>DA-12</b></p><span>2 hours ago <i>·</i> by Priya Menon</span></div></div>
            <div className="activity-row"><span className="activity-icon activity-assignment"><ListChecks size={15} /></span><div><p><strong>Assignment published</strong> for <b>UX-08</b></p><span>Yesterday <i>·</i> by Neel Khanna</span></div></div>
          </div>
          <button className="panel-link" onClick={() => onOpen("Reports")}>View all activity <ArrowRight size={15} /></button>
        </section>

        <section className="panel attention-panel">
          <div className="panel-heading"><div><h2>Needs your attention</h2><p>Small things to keep learning on track</p></div><span className="attention-count">3</span></div>
          <div className="attention-list">
            <button className="attention-row" onClick={() => onOpen("Assignments")}><span className="attention-icon attention-amber"><Clock3 size={15} /></span><span className="attention-text"><strong>18 assignments to review</strong><small>Full Stack · FS-24</small></span><ChevronRight size={16} /></button>
            <button className="attention-row" onClick={() => onOpen("Attendance")}><span className="attention-icon attention-red"><ArrowDownRight size={15} /></span><span className="attention-text"><strong>4 students below 75% attendance</strong><small>Across 3 active batches</small></span><ChevronRight size={16} /></button>
            <button className="attention-row" onClick={() => onOpen("Fees")}><span className="attention-icon attention-blue"><WalletCards size={15} /></span><span className="attention-text"><strong>7 instalments due this week</strong><small>₹42,500 pending</small></span><ChevronRight size={16} /></button>
          </div>
        </section>
      </div>
    </>
  );
}

function StudentsPage({ students, search, onSearch, onAdd }: { students: Student[]; search: string; onSearch: (value: string) => void; onAdd: () => void }) {
  return (
    <>
      <div className="page-heading-row">
        <div><p className="eyebrow">PEOPLE <span className="eyebrow-divider">/</span> LEARNERS</p><h1>Students</h1><p className="welcome-subtitle">Manage learners, enrolments and student records.</p></div>
        <Button className="primary-action" onClick={onAdd}><Plus size={17} /> Add student</Button>
      </div>
      <section className="panel roster-panel">
        <div className="roster-toolbar"><div className="roster-summary"><strong>All students</strong><Badge variant="secondary">{students.length} shown</Badge></div><div className="roster-tools"><div className="roster-search"><Search size={15} /><Input aria-label="Filter students" placeholder="Find a student..." value={search} onChange={(event) => onSearch(event.target.value)} /></div><button className="filter-button"><Settings2 size={15} /> Filters <span className="filter-count">2</span></button></div></div>
        <div className="table-scroll"><table className="data-table"><thead><tr><th><span>STUDENT <ChevronDown size={12} /></span></th><th>STUDENT ID</th><th>COURSE / BATCH</th><th>STATUS</th><th>ADMISSION DATE</th><th /></tr></thead><tbody>
          {students.map((student, index) => <tr key={student.id}><td><div className="table-person"><Avatar className={`table-avatar avatar-tone-${index % 4}`}><AvatarFallback>{student.initials}</AvatarFallback></Avatar><div><strong>{student.name}</strong><span>{student.email}</span></div></div></td><td className="id-cell">{student.id}</td><td><strong className="course-cell">{student.course}</strong><span className="sub-cell">{student.batch}</span></td><td><span className={`status-pill ${student.status === "Active" ? "status-active" : "status-leave"}`}><i />{student.status}</span></td><td className="date-cell">{index === 0 ? "Jun 18, 2026" : index === 1 ? "Jun 16, 2026" : index === 2 ? "Jun 12, 2026" : "Jun 08, 2026"}</td><td><button className="row-more" aria-label={`More options for ${student.name}`}><Ellipsis size={18} /></button></td></tr>)}
          {students.length === 0 ? <tr><td className="empty-cell" colSpan={6}><Search size={18} /><strong>No students found</strong><span>Try a different name, email or batch.</span></td></tr> : null}
        </tbody></table></div>
        <div className="table-footer"><span>Showing <strong>{students.length ? 1 : 0}–{students.length}</strong> of <strong>248</strong> students</span><div className="pagination"><button aria-label="Previous page" disabled><ChevronLeft size={16} /></button><button className="page-active">1</button><button>2</button><button>3</button><span>…</span><button>13</button><button aria-label="Next page"><ChevronRight size={16} /></button></div></div>
      </section>
      <div className="students-side-note"><Sparkles size={15} /><span><strong>Student records are in demo mode.</strong> Changes you make in this preview are temporary and reset when you refresh.</span></div>
    </>
  );
}

function ModulePage({ title, search, onSearch }: { title: string; search: string; onSearch: (value: string) => void }) {
  const rows = moduleRows[title] ?? [];
  const filtered = rows.filter((row) => `${row.name} ${row.detail} ${row.status}`.toLowerCase().includes(search.trim().toLowerCase()));
  const descriptions: Record<string, string> = {
    Trainers: "Manage your faculty, their expertise and their teaching workload.",
    Courses: "Build and organize the learning programs offered at your institute.",
    Batches: "Keep each cohort, its timetable and its trainer assignments in sync.",
    Schedule: "Plan sessions across classrooms, trainers and active batches.",
    Attendance: "Review attendance trends and session check-ins across your batches.",
    "Learning materials": "Keep notes, resources and recordings organized for every learner.",
    Assignments: "Track submissions, review work and keep upcoming deadlines visible.",
    Examinations: "Plan assessments and follow progress across your active cohorts.",
    Fees: "Keep a clear view of instalments, collections and upcoming dues.",
    Reports: "Explore a current snapshot of learning and institute operations.",
    Settings: "Manage the details and preferences that shape your institute workspace.",
  };
  return (
    <>
      <div className="page-heading-row"><div><p className="eyebrow">INSTITUTE <span className="eyebrow-divider">/</span> {title.toUpperCase()}</p><h1>{title}</h1><p className="welcome-subtitle">{descriptions[title] ?? "A clear overview of your institute workspace."}</p></div>{title === "Schedule" ? <Button className="primary-action"><Plus size={17} /> New session</Button> : null}</div>
      <section className="module-summary-grid"><div className="module-summary-card"><span className="stat-icon tint-blue"><Activity size={17} /></span><div><small>Active today</small><strong>{title === "Schedule" ? "3 sessions" : title === "Batches" ? "12 batches" : "On track"}</strong></div></div><div className="module-summary-card"><span className="stat-icon tint-green"><ArrowUpRight size={17} /></span><div><small>Compared to last month</small><strong>Looking good</strong></div></div><div className="module-summary-card"><span className="stat-icon tint-violet"><Clock3 size={17} /></span><div><small>Last updated</small><strong>Today, 9:42 AM</strong></div></div></section>
      <section className="panel module-panel"><div className="module-toolbar"><div><h2>{title === "Schedule" ? "Upcoming today" : `All ${title.toLowerCase()}`}</h2><p>{filtered.length} items in this demo view</p></div><div className="roster-tools"><div className="roster-search"><Search size={15} /><Input aria-label={`Search ${title}`} placeholder={`Search ${title.toLowerCase()}...`} value={search} onChange={(event) => onSearch(event.target.value)} /></div><button className="filter-button"><Settings2 size={15} /> Filters</button></div></div>
        <div className="module-list">{filtered.map((row, index) => <article className="module-list-row" key={`${row.name}-${index}`}><div className={`module-initial module-color-${index % 4}`}>{row.initials}</div><div className="module-row-main"><strong>{row.name}</strong><span>{row.detail}</span></div><span className={`module-status ${row.status.toLowerCase().includes("live") || row.status.toLowerCase().includes("available") || row.status.toLowerCase().includes("published") || row.status.toLowerCase().includes("ready") || row.status.toLowerCase().includes("progress") ? "module-status-good" : ""}`}><i />{row.status}</span><span className="module-updated">{row.updated}</span><button className="row-more" aria-label={`More options for ${row.name}`}><Ellipsis size={18} /></button></article>)}
          {filtered.length === 0 ? <div className="module-empty"><Search size={18} /><strong>No matching items</strong><span>Try another search to explore this demo data.</span></div> : null}</div>
        <div className="module-footnote"><Sparkles size={14} /> Demo information only — saved institute records will be connected in a later step.</div>
      </section>
    </>
  );
}
