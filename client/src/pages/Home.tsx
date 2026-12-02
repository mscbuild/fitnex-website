import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  CalendarPlus,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  CreditCard,
  Download,
  Flame,
  Gauge,
  HeartPulse,
  Info,
  MapPin,
  Megaphone,
  Menu,
  Navigation,
  Play,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Ticket,
  Trophy,
  UserRound,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

import heroGymImage from "@/assets/hero-gym.jpg";
import photozoneCrewImage from "@/assets/photozone-crew.jpg";

const HERO_IMAGE = heroGymImage;
const PHOTOZONE_IMAGE = photozoneCrewImage;

type ClassEvent = {
  id: string;
  day: string;
  date: string;
  time: string;
  name: string;
  coach: string;
  level: string;
  spot: string;
  location: string;
  accent: "lime" | "blue" | "coral";
  avatar: string;
};

const events: ClassEvent[] = [
  {
    id: "reset",
    day: "WED",
    date: "16",
    time: "06:30",
    name: "Reset / Strength",
    coach: "Maya Chen",
    level: "All levels",
    spot: "04 spots left",
    location: "Studio 07 · North Hall",
    accent: "lime",
    avatar: "MC",
  },
  {
    id: "engine",
    day: "FRI",
    date: "18",
    time: "18:15",
    name: "Engine Room",
    coach: "Noah Williams",
    level: "Intermediate",
    spot: "08 spots left",
    location: "The Yard · Track 2",
    accent: "blue",
    avatar: "NW",
  },
  {
    id: "sunday",
    day: "SUN",
    date: "20",
    time: "09:00",
    name: "Sunday Sweat",
    coach: "Jules Martin",
    level: "All levels",
    spot: "02 spots left",
    location: "Studio 07 · Main Floor",
    accent: "coral",
    avatar: "JM",
  },
];

const days = [
  { label: "MON", date: "14", count: "02" },
  { label: "TUE", date: "15", count: "01" },
  { label: "WED", date: "16", count: "03" },
  { label: "THU", date: "17", count: "02" },
  { label: "FRI", date: "18", count: "04" },
  { label: "SAT", date: "19", count: "01" },
  { label: "SUN", date: "20", count: "03" },
];

const leaderboard = [
  { name: "Sofia Alvarez", initials: "SA", attendance: 18, streak: "12 wk", color: "lime" },
  { name: "Alex Kim", initials: "AK", attendance: 16, streak: "09 wk", color: "blue" },
  { name: "Milo Jones", initials: "MJ", attendance: 14, streak: "07 wk", color: "coral" },
  { name: "Jamie Lee", initials: "JL", attendance: 12, streak: "06 wk", color: "lime" },
];

const quickStats = [
  { value: "03", label: "sessions this week", icon: CalendarDays },
  { value: "28", label: "active crew", icon: Users },
  { value: "09", label: "routes unlocked", icon: Navigation },
];

function formatCountdown(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [days, hours, minutes, seconds].map((value) => String(value).padStart(2, "0"));
}

export default function Home() {
  const [location, setLocation] = useLocation();
  const isAdminRoute = location === "/admin";
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedDay, setSelectedDay] = useState("WED");
  const [selectedEvent, setSelectedEvent] = useState<ClassEvent | null>(null);
  const [flowStep, setFlowStep] = useState<"details" | "payment" | "confirmed">("details");
  const [hasBooked, setHasBooked] = useState(false);
  const [registrantCounts, setRegistrantCounts] = useState<Record<string, number>>({ reset: 24, engine: 18, sunday: 26, "open-gym": 6 });
  const [announcement, setAnnouncement] = useState("");
  const [countdownTarget] = useState(() => Date.now() + 2 * 86400000 + 14 * 3600000 + 35 * 60000);
  const [countdown, setCountdown] = useState(formatCountdown(countdownTarget - Date.now()));

  useEffect(() => {
    const interval = window.setInterval(() => setCountdown(formatCountdown(countdownTarget - Date.now())), 1000);
    return () => window.clearInterval(interval);
  }, [countdownTarget]);

  const visibleEvent = useMemo(() => events.find((event) => event.day === selectedDay) ?? { id: "open-gym", day: selectedDay, date: days.find((day) => day.label === selectedDay)?.date ?? "", time: "OPEN", name: "Open gym / self-led", coach: "Fitnex floor team", level: "Drop-in", spot: "06 spots left", location: "Studio 07 · Open floor", accent: "blue" as const, avatar: "FX" }, [selectedDay]);

  function jumpTo(id: string) {
    if (isAdminRoute) setLocation("/");
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), isAdminRoute ? 60 : 0);
    setMobileMenu(false);
  }

  function openRegistration(event: ClassEvent) {
    setSelectedEvent(event);
    setFlowStep("details");
    setHasBooked(false);
  }

  function finishPayment() {
    if (selectedEvent && !hasBooked) {
      setRegistrantCounts((current) => ({ ...current, [selectedEvent.id]: (current[selectedEvent.id] ?? 0) + 1 }));
      setHasBooked(true);
    }
    setFlowStep("confirmed");
  }

  function downloadRegistrants() {
    const csv = [
      "Name,Email,Class,Status",
      "Sofia Alvarez,sofia@example.com,Reset / Strength,Confirmed",
      "Alex Kim,alex@example.com,Engine Room,Confirmed",
      "Milo Jones,milo@example.com,Sunday Sweat,Waitlist",
    ].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "fitnex-registrants.csv";
    link.click();
    URL.revokeObjectURL(link.href);
    toast.success("Registrants exported", { description: "fitnex-registrants.csv is ready." });
  }

  function sendAnnouncement() {
    if (!announcement.trim()) {
      toast.error("Write an announcement first");
      return;
    }
    toast.success("Announcement sent to 28 participants", { description: announcement });
    setAnnouncement("");
  }

  return (
    <div className="fitnex-app">
      <header className="site-header">
        <div className="brand-lockup" onClick={() => setLocation("/")} role="button" tabIndex={0}>
          <div className="brand-mark"><span>F</span><i /></div>
          <span className="brand-name">FITNEX</span>
          <span className="brand-sub">TRAIN DIFFERENT</span>
        </div>
        <nav className={`site-nav ${mobileMenu ? "is-open" : ""}`}>
          <button onClick={() => jumpTo("classes")}>Classes</button>
          <button onClick={() => jumpTo("community")}>Community</button>
          <button onClick={() => jumpTo("guide")}>Start here</button>
          <button onClick={() => jumpTo("routes")}>Routes</button>
        </nav>
        <div className="header-actions">
          <button className="admin-link" onClick={() => setLocation(isAdminRoute ? "/" : "/admin")}>
            <BarChart3 size={15} /> {isAdminRoute ? "Back to site" : "Organizer"}
          </button>
          <button className="header-cta" onClick={() => openRegistration(events[0])}>Book a class <ArrowUpRight size={16} /></button>
          <button className="mobile-menu" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation"><Menu size={21} /></button>
        </div>
      </header>

      {isAdminRoute ? (
        <AdminView
          events={events}
          registrantCounts={registrantCounts}
          announcement={announcement}
          setAnnouncement={setAnnouncement}
          downloadRegistrants={downloadRegistrants}
          sendAnnouncement={sendAnnouncement}
          onAddEvent={() => toast.success("New event draft created", { description: "Add a time, coach, route, and capacity to publish." })}
        />
      ) : (
        <>
          <main>
            <section className="hero-section">
              <div className="hero-copy">
                <div className="eyebrow"><span className="live-dot" /> PERSONAL TRAINING / 07:00 CLUB</div>
                <h1>Move <em>different.</em></h1>
                <p className="hero-lede">A training crew for people who want more from their week. Small groups, smart programming, zero autopilot.</p>
                <div className="hero-actions">
                  <button className="primary-button" onClick={() => openRegistration(events[0])}>Find your pace <ArrowUpRight size={18} /></button>
                  <button className="ghost-button" onClick={() => jumpTo("guide")}><Play size={15} fill="currentColor" /> See how it works</button>
                </div>
                <div className="hero-proof">
                  <div className="avatar-stack"><span>SA</span><span>AK</span><span>MJ</span><span>+25</span></div>
                  <div><strong>28 people moving this week</strong><small>Real people. Real consistency.</small></div>
                </div>
              </div>
              <div className="hero-media">
                <img src={HERO_IMAGE} alt="Two athletes training together in a dark gym" />
                <div className="hero-grain" />
                <div className="media-stamp"><span>FITNEX / 001</span><strong>SHOW<br />UP.</strong></div>
                <div className="countdown-card">
                  <div className="countdown-top"><span><span className="live-dot" /> NEXT SESSION</span><span>THIS WEEK</span></div>
                  <div className="countdown-name">SUNDAY SWEAT <span>09:00</span></div>
                  <div className="countdown-values">{countdown.map((value, index) => <div key={index}><strong>{value}</strong><small>{["DAYS", "HRS", "MIN", "SEC"][index]}</small></div>)}</div>
                  <button onClick={() => openRegistration(events[2])}>Save my spot <ArrowUpRight size={15} /></button>
                </div>
              </div>
              <div className="hero-side-label">TRAIN / RECOVER / REPEAT</div>
            </section>

            <section className="stat-strip">
              {quickStats.map(({ value, label, icon: Icon }) => <div key={label} className="quick-stat"><Icon size={18} /><strong>{value}</strong><span>{label}</span></div>)}
              <div className="quick-stat stat-note"><Sparkles size={18} /><span>Built for busy people who still want to feel strong.</span></div>
            </section>

            <section className="content-section classes-section" id="classes">
              <div className="section-heading"><div><div className="eyebrow">THE WEEK AHEAD</div><h2>Pick your <em>pace.</em></h2></div><button className="text-button" onClick={() => toast.info("Full calendar is coming next", { description: "For now, choose a day and grab a live session." })}>Open full calendar <ChevronRight size={16} /></button></div>
              <div className="calendar-row">{days.map((day) => <button key={day.label} className={`day-tile ${selectedDay === day.label ? "selected" : ""}`} onClick={() => setSelectedDay(day.label)}><span>{day.label}</span><strong>{day.date}</strong><small>{day.count} sessions</small></button>)}</div>
              <div className="class-layout">
                <div className="class-feature-card">
                  <div className="class-feature-top"><span className={`class-tag ${visibleEvent.accent}`}>{visibleEvent.level}</span><span className="capacity-tag"><span className="capacity-dot" /> {registrantCounts[visibleEvent.id]}/28 joined</span></div>
                  <div className="class-feature-time"><strong>{visibleEvent.time}</strong><span>45 min / {visibleEvent.location}</span></div>
                  <h3>{visibleEvent.name}</h3>
                  <p>Strength, conditioning, and a little bit of good chaos. Leave feeling more capable than you arrived.</p>
                  <div className="class-feature-footer"><div className="coach"><div className={`coach-avatar ${visibleEvent.accent}`}>{visibleEvent.avatar}</div><div><small>COACHED BY</small><strong>{visibleEvent.coach}</strong></div></div><button className="primary-button compact" onClick={() => openRegistration(visibleEvent)}>Join this class <ArrowUpRight size={16} /></button></div>
                </div>
                <div className="event-list">{events.map((event) => <div className={`event-row ${event.id === visibleEvent.id ? "active" : ""}`} key={event.id} onClick={() => setSelectedDay(event.day)}><div className={`event-date ${event.accent}`}><span>{event.day}</span><strong>{event.date}</strong></div><div className="event-info"><div><strong>{event.name}</strong><span>{event.time} · {event.location}</span></div><span className="event-spot">{event.spot}</span></div><button className="icon-button" onClick={(e) => { e.stopPropagation(); openRegistration(event); }} aria-label={`Join ${event.name}`}><ArrowUpRight size={17} /></button></div>)}</div>
              </div>
            </section>

            <section className="content-section route-section" id="routes">
              <div className="section-heading"><div><div className="eyebrow">GET THERE, FEEL GOOD</div><h2>Routes that make<br /><em>the miles count.</em></h2></div><div className="route-tabs"><button className="active" onClick={() => toast.info("The Yard route selected", { description: "400m loop · sled lane · North District" })}>THE YARD</button><button onClick={() => toast.info("Studio 07 route selected", { description: "Main floor · 07:00 club · Studio 07" })}>STUDIO 07</button><button onClick={() => toast.info("Rooftop route selected", { description: "Sunrise circuit · Level 4 rooftop" })}>ROOFTOP</button></div></div>
              <div className="route-card"><div className="route-copy"><span className="route-number">01 / 03</span><h3>THE YARD</h3><p>Our outdoor engine room. A 400m loop, sled lane, and enough room to get loud.</p><div className="route-details"><div><MapPin size={15} /><span>8 Vale Lane<br /><strong>North District</strong></span></div><div><Clock3 size={15} /><span>Open today<br /><strong>06:00 — 22:00</strong></span></div></div><button className="secondary-button" onClick={() => toast.success("Directions opened", { description: "The Yard · 8 Vale Lane" })}><Navigation size={16} /> Get directions</button></div><div className="map-illustration"><div className="map-grid" /><div className="map-road road-a" /><div className="map-road road-b" /><div className="map-road road-c" /><div className="map-route"><span /><span /><span /><span /></div><div className="map-pin"><MapPin size={20} fill="currentColor" /></div><span className="map-label label-yard">THE YARD</span><span className="map-label label-canal">NORTH CANAL</span><span className="map-label label-district">DISTRICT 04</span><div className="map-scale">500 M</div></div></div>
            </section>

            <section className="content-section community-section" id="community">
              <div className="section-heading"><div><div className="eyebrow">THE CREW KEEPS SCORE</div><h2>Consistency is<br /><em>a superpower.</em></h2></div><button className="text-button" onClick={() => toast.info("Leaderboard updated", { description: "You are 3 check-ins away from the top 10." })}>View full leaderboard <ChevronRight size={16} /></button></div>
              <div className="community-grid"><div className="leaderboard-card"><div className="leaderboard-head"><span className="card-kicker"><Trophy size={14} /> ATTENDANCE / NOV</span><span className="week-chip">WEEK 46 <ChevronDown size={13} /></span></div>{leaderboard.map((person, index) => <div className="leader-row" key={person.name}><span className={`rank rank-${index + 1}`}>{String(index + 1).padStart(2, "0")}</span><div className={`leader-avatar ${person.color}`}>{person.initials}</div><div className="leader-person"><strong>{person.name}</strong><small>{person.streak} streak</small></div><div className="leader-progress"><span style={{ width: `${(person.attendance / 18) * 100}%` }} /></div><strong className="leader-score">{person.attendance}<small> visits</small></strong></div>)}<div className="your-score"><div><span className="leader-avatar coral">YO</span><span><strong>Your pace</strong><small>3 visits / 1 week streak</small></span></div><button onClick={() => jumpTo("classes")}>Book next <ArrowUpRight size={15} /></button></div></div><div className="photo-zone"><img src={PHOTOZONE_IMAGE} alt="Fitnex crew celebrating after a workout" /><div className="photo-overlay"><span className="card-kicker">PHOTO ZONE / 07</span><strong>Good days<br /><em>look like this.</em></strong><button onClick={() => toast.success("Photo zone opened", { description: "You can add a post after your next class." })}>Browse the wall <ArrowUpRight size={15} /></button></div><div className="photo-caption">@fitnexclub <span>#movedifferent</span></div></div></div>
            </section>

            <section className="content-section guide-section" id="guide"><div className="guide-intro"><div className="eyebrow">NEW HERE? PERFECT.</div><h2>Your first week,<br /><em>made simple.</em></h2><p>Skip the guesswork. We built the on-ramp for people who want to start strong without pretending they already know everything.</p><button className="primary-button" onClick={() => toast.success("Starter guide saved", { description: "We'll send the 5-minute guide to your inbox." })}>Send me the guide <Send size={16} /></button></div><div className="guide-steps"><div className="guide-step active"><span>01</span><div><strong>Choose your pace</strong><p>Start with an all-level session. No ego, no pressure.</p></div><Check size={18} /></div><div className="guide-step"><span>02</span><div><strong>Meet your coach</strong><p>Arrive 10 minutes early and tell us what you need.</p></div><Info size={18} /></div><div className="guide-step"><span>03</span><div><strong>Leave with a next step</strong><p>We'll give you one thing to repeat before you return.</p></div><ChevronRight size={18} /></div></div></section>

            <section className="closing-cta"><div><span className="eyebrow">YOUR NEXT REP STARTS HERE</span><h2>Show up.<br /><em>Level up.</em></h2></div><button className="primary-button" onClick={() => openRegistration(events[0])}>Book your first class <ArrowUpRight size={18} /></button><div className="closing-deco"><Zap size={33} /><span>FITNEX<br />CLUB / 07</span></div></section>
          </main>
          <footer className="site-footer"><div className="brand-lockup"><div className="brand-mark"><span>F</span><i /></div><span className="brand-name">FITNEX</span></div><span>Personal training for people in motion.</span><span>© 2026 Fitnex Club</span></footer>
        </>
      )}

      {selectedEvent && <RegistrationModal event={selectedEvent} flowStep={flowStep} setFlowStep={setFlowStep} hasBooked={hasBooked} onClose={() => setSelectedEvent(null)} onPayment={finishPayment} count={registrantCounts[selectedEvent.id]} />}
    </div>
  );
}

function RegistrationModal({ event, flowStep, setFlowStep, hasBooked, onClose, onPayment, count }: { event: ClassEvent; flowStep: "details" | "payment" | "confirmed"; setFlowStep: (step: "details" | "payment" | "confirmed") => void; hasBooked: boolean; onClose: () => void; onPayment: () => void; count: number }) {
  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><div className="booking-modal"><button className="modal-close" onClick={onClose} aria-label="Close modal"><X size={18} /></button>{flowStep !== "confirmed" && <div className="modal-steps"><span className="active">01 Details</span><i /><span className={flowStep === "payment" ? "active" : ""}>02 Payment</span><i /><span>03 Done</span></div>}{flowStep === "details" && <><div className="modal-kicker"><Ticket size={15} /> RESERVE YOUR SPOT</div><h2>{event.name}<em>{event.time} · {event.day} {event.date}</em></h2><p className="modal-muted">{event.location} · coached by {event.coach}</p><div className="modal-capacity"><span><Users size={16} /> {count}/28 joined</span><strong>{event.spot}</strong></div><form onSubmit={(e) => { e.preventDefault(); setFlowStep("payment"); }}><label>Full name<input required placeholder="Your name" defaultValue="Jordan Miles" /></label><label>Email<input required type="email" placeholder="you@email.com" defaultValue="jordan@example.com" /></label><label className="checkbox-line"><input type="checkbox" defaultChecked /> I agree to the class terms and cancellation policy.</label><button className="primary-button full" type="submit">Continue to payment <ArrowUpRight size={17} /></button></form></>}{flowStep === "payment" && <><div className="modal-kicker"><ShieldCheck size={15} /> SECURE CHECKOUT</div><h2>Lock it in.<em>€18 / session</em></h2><p className="modal-muted">You're booking {event.name} on {event.day} {event.date} at {event.time}.</p><div className="payment-summary"><div><span>Class pass</span><strong>€18.00</strong></div><div><span>Member service fee</span><strong>€0.00</strong></div><div className="total"><span>Total today</span><strong>€18.00</strong></div></div><label>Card details<div className="fake-card"><CreditCard size={16} /><span>•••• 4242</span><span>12/28</span></div></label><div className="payment-note"><ShieldCheck size={15} /> Encrypted checkout. Your card is never stored in Fitnex.</div><button className="primary-button full" onClick={onPayment}>Pay €18 & confirm <Check size={17} /></button><button className="back-button" onClick={() => setFlowStep("details")}>Back to details</button></>}{flowStep === "confirmed" && <div className="confirmed-state"><div className="success-mark"><Check size={30} /></div><div className="modal-kicker">YOU'RE IN</div><h2>Class booked.<em>See you on the floor.</em></h2><p>{event.name} · {event.day} {event.date} at {event.time}</p><div className="confirmation-ticket"><span>FITNEX PASS</span><strong>{hasBooked ? "FNX-2048" : "FNX-2048"}</strong><small>Show this at check-in · {event.location}</small></div><button className="primary-button full" onClick={onClose}>Done <ArrowUpRight size={17} /></button></div>}</div></div>;
}

function AdminView({ events, registrantCounts, announcement, setAnnouncement, downloadRegistrants, sendAnnouncement, onAddEvent }: { events: ClassEvent[]; registrantCounts: Record<string, number>; announcement: string; setAnnouncement: (value: string) => void; downloadRegistrants: () => void; sendAnnouncement: () => void; onAddEvent: () => void }) {
  return <main className="admin-page"><div className="admin-topline"><div><div className="eyebrow">FITNEX / ORGANIZER CONSOLE</div><h1>Keep the crew <em>moving.</em></h1><p>Publish sessions, keep capacity visible, and keep every participant in the loop.</p></div><button className="primary-button" onClick={onAddEvent}><CalendarPlus size={17} /> Post an event</button></div><div className="admin-stat-grid"><div><span>ACTIVE PARTICIPANTS</span><strong>28</strong><small>+12% vs last month <ArrowUpRight size={13} /></small></div><div><span>THIS WEEK'S CHECK-INS</span><strong>74</strong><small>87% attendance rate <ArrowUpRight size={13} /></small></div><div><span>EVENT REVENUE</span><strong>€1,332</strong><small>+€184 this week <ArrowUpRight size={13} /></small></div><div><span>OPEN SPOTS</span><strong>14</strong><small>Across 3 upcoming sessions</small></div></div><div className="admin-grid"><section className="admin-card events-admin"><div className="admin-card-head"><div><span className="card-kicker"><CalendarDays size={14} /> UPCOMING EVENTS</span><h2>Live sessions</h2></div><button className="icon-button" onClick={onAddEvent}><Plus size={17} /></button></div>{events.map((event) => <div className="admin-event-row" key={event.id}><div className={`event-date ${event.accent}`}><span>{event.day}</span><strong>{event.date}</strong></div><div><strong>{event.name}</strong><small>{event.time} · {event.location}</small></div><div className="admin-capacity"><span>{registrantCounts[event.id]}/28</span><div><i style={{ width: `${(registrantCounts[event.id] / 28) * 100}%` }} /></div></div><button className="icon-button"><ChevronRight size={16} /></button></div>)}<button className="admin-text-button" onClick={onAddEvent}>Manage all events <ArrowUpRight size={15} /></button></section><section className="admin-card announce-admin"><div className="admin-card-head"><div><span className="card-kicker"><Megaphone size={14} /> PARTICIPANT COMMS</span><h2>Send an update</h2></div><span className="send-status"><span /> All 28 participants</span></div><textarea value={announcement} onChange={(e) => setAnnouncement(e.target.value)} placeholder="e.g. Sunday Sweat is moving to The Yard this week..." /><div className="announce-actions"><span><ShieldCheck size={14} /> Only confirmed participants receive this.</span><button className="primary-button compact" onClick={sendAnnouncement}><Send size={15} /> Send announcement</button></div></section><section className="admin-card registrants-admin"><div className="admin-card-head"><div><span className="card-kicker"><Users size={14} /> REGISTRANT LISTS</span><h2>Export and share</h2></div><Download size={18} /></div><p>Download a clean CSV of names, emails, class choice, and payment status for any event.</p><button className="secondary-button" onClick={downloadRegistrants}><Download size={16} /> Export registrants CSV</button><div className="export-meta"><span><Check size={14} /> Last export 2 days ago</span><span><Activity size={14} /> 100% payment matched</span></div></section><section className="admin-card insight-admin"><div className="admin-card-head"><div><span className="card-kicker"><Gauge size={14} /> ATTENDANCE PULSE</span><h2>Keep the momentum</h2></div><span className="trend-up">+18%</span></div><div className="pulse-chart"><span style={{ height: "34%" }} /><span style={{ height: "48%" }} /><span style={{ height: "42%" }} /><span style={{ height: "64%" }} /><span style={{ height: "58%" }} /><span style={{ height: "79%" }} /><span style={{ height: "92%" }} /></div><div className="chart-labels"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div></section></div></main>;
}
