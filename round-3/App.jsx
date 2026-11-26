import { useEffect, useMemo, useState } from "react";
import "./styles.css";

const DIALS = { neutral: "cool", accent: "coral", shape: "sharp", density: "compact" };
const WEEK_START = "2026-11-23";
const HOURS = Array.from({ length: 13 }, (_, index) => index + 8);

const COURSES = [
  "Algoritmalar ve Veri Yapıları",
  "Veritabanı Sistemleri",
  "Nesne Yönelimli Programlama",
  "İnsan-Bilgisayar Etkileşimi",
  "Bilgisayar Ağları",
  "Yazılım Mühendisliği",
];
const COURSE_OPTIONS = [...COURSES, "Kampüs Yazılım Topluluğu"];

const INITIAL_EVENTS = [
  { id: "e1", date: "2026-11-23", recurring: true, start: "09:00", duration: 2, title: "Algoritmalar ve Veri Yapıları", shortTitle: "Algoritma", type: "Ders", course: COURSES[0], location: "M5 Amfi 2", teacher: "Dr. Selin Aksoy", notes: "Graf algoritmaları: en kısa yol ve Dijkstra örnekleri.", files: ["Hafta 8 — Graf algoritmaları.pdf"] },
  { id: "e2", date: "2026-11-23", recurring: true, start: "13:00", duration: 2, title: "Veritabanı Sistemleri", shortTitle: "Veritabanı", type: "Ders", course: COURSES[1], location: "B-204", teacher: "Doç. Dr. Barış Yıldız", notes: "İlişkisel cebir ve SQL sorguları.", files: ["SQL çalışma notları.pdf"] },
  { id: "e3", date: "2026-11-24", recurring: true, start: "09:00", duration: 2, title: "Nesne Yönelimli Programlama", shortTitle: "OOP", type: "Ders", course: COURSES[2], location: "D-301", teacher: "Öğr. Gör. Ece Erdem", notes: "Kalıtım ve arayüzler.", files: ["Ders 6 — Arayüzler.pdf"] },
  { id: "e4", date: "2026-11-24", start: "10:00", duration: 1.5, title: "Yazılım topluluğu toplantısı", shortTitle: "Kulüp", type: "Topluluk", course: "Kampüs Yazılım Topluluğu", location: "Öğrenci Merkezi, 2. kat", teacher: "Topluluk ekibi", notes: "Hackathon görev dağılımı. Bu toplantı OOP dersiyle çakışıyor.", files: [] },
  { id: "e5", date: "2026-11-24", recurring: true, start: "14:00", duration: 2, title: "İnsan-Bilgisayar Etkileşimi", shortTitle: "İBE", type: "Ders", course: COURSES[3], location: "Tasarım Stüdyosu 1", teacher: "Dr. İpek Tan", notes: "Kullanılabilirlik testleri ve prototip değerlendirmesi.", files: ["Test senaryosu şablonu.docx"] },
  { id: "e6", date: "2026-11-25", recurring: true, start: "08:30", duration: 2, title: "Bilgisayar Ağları", shortTitle: "Ağlar", type: "Ders", course: COURSES[4], location: "M2-105", teacher: "Doç. Dr. Murat Kaya", notes: "TCP/IP katmanları.", files: ["Ağlar — bölüm 4.pdf"] },
  { id: "e7", date: "2026-11-25", recurring: true, start: "11:00", duration: 2, title: "Veritabanı laboratuvarı", shortTitle: "Veritabanı lab.", type: "Laboratuvar", course: COURSES[1], location: "Bilişim Lab 3", teacher: "Arş. Gör. Cem Kılıç", notes: "ER diyagramını SQL tablolarına dönüştürme.", files: ["Lab 7 yönergesi.pdf"] },
  { id: "e8", date: "2026-11-25", recurring: true, start: "15:00", duration: 1.5, title: "Yazılım Mühendisliği", shortTitle: "Yazılım Müh.", type: "Ders", course: COURSES[5], location: "A-110", teacher: "Dr. Gökçe Arslan", notes: "Çevik yöntemler ve sprint planlama.", files: ["Scrum kısa notlar.pdf"] },
  { id: "e9", date: "2026-11-26", recurring: true, start: "09:00", duration: 2, title: "Algoritmalar ve Veri Yapıları", shortTitle: "Algoritma", type: "Ders", course: COURSES[0], location: "M5 Amfi 2", teacher: "Dr. Selin Aksoy", notes: "Dönem projesi için soru-cevap.", files: ["Proje açıklaması.pdf"] },
  { id: "e10", date: "2026-11-26", start: "13:00", duration: 2, title: "Veritabanı Sistemleri — ara sınav", shortTitle: "Ara sınav", type: "Sınav", course: COURSES[1], location: "B-204", teacher: "Doç. Dr. Barış Yıldız", notes: "Normalleştirme, SQL ve ilişkisel cebir. Öğrenci kartını getir.", files: ["Sınav kapsamı.pdf"] },
  { id: "e11", date: "2026-11-27", start: "10:00", duration: 2, title: "Yazılım Mühendisliği proje toplantısı", shortTitle: "Proje toplantısı", type: "Topluluk", course: COURSES[5], location: "Kütüphane, grup çalışma odası 4", teacher: "Proje ekibi", notes: "Sprint 3 görevlerini gözden geçir.", files: [] },
  { id: "e12", date: "2026-11-27", recurring: true, start: "14:00", duration: 2, title: "Bilgisayar Ağları", shortTitle: "Ağlar", type: "Ders", course: COURSES[4], location: "M2-105", teacher: "Doç. Dr. Murat Kaya", notes: "Yönlendirme protokolleri.", files: ["Hafta 9 — Yönlendirme.pdf"] },
];

const INITIAL_DEADLINES = [
  { id: "d1", title: "Graf algoritmaları raporu", course: COURSES[0], date: "2026-11-27", time: "23:59", duration: 4, status: "Devam ediyor", planDate: "2026-11-26", planTime: "17:00", planDuration: 1.5, location: "Ders portalı", teacher: "Dr. Selin Aksoy", notes: "Dijkstra ve Bellman-Ford algoritmalarını karşılaştır; kısa analiz ekle.", files: ["Rapor şablonu.docx"] },
  { id: "d2", title: "ER diyagramı teslimi", course: COURSES[1], date: "2026-11-28", time: "17:00", duration: 2, status: "Başlanmadı", planDate: "", planTime: "", planDuration: 0, location: "Ders portalı", teacher: "Doç. Dr. Barış Yıldız", notes: "Kampüs kütüphanesi veritabanı için ER diyagramı.", files: ["Ödev 3 yönergesi.pdf"] },
  { id: "d3", title: "Kullanılabilirlik testi özeti", course: COURSES[3], date: "2026-12-01", time: "20:00", duration: 3, status: "Başlanmadı", planDate: "", planTime: "", planDuration: 0, location: "Ders portalı", teacher: "Dr. İpek Tan", notes: "En az üç katılımcıdan alınan bulguları bir sayfada özetle.", files: [] },
  { id: "d4", title: "Sprint 3 öz değerlendirmesi", course: COURSES[5], date: "2026-11-20", time: "18:00", duration: 1, status: "Teslim edildi", planDate: "", planTime: "", planDuration: 0, location: "Ders portalı", teacher: "Dr. Gökçe Arslan", notes: "Takım çalışması üzerine kısa değerlendirme.", files: [] },
];

const TYPE_OPTIONS = ["Tümü", "Ders", "Laboratuvar", "Sınav", "Topluluk", "Çalışma"];

const ICONS = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  left: <path d="m15 18-6-6 6-6" />,
  right: <path d="m9 18 6-6-6-6" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
  moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />,
  plus: <path d="M12 5v14m-7-7h14" />,
  close: <path d="m18 6-12 12M6 6l12 12" />,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  check: <><path d="m5 12 4 4L19 6" /><circle cx="12" cy="12" r="9" /></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8m-8 4h8" /></>,
  alert: <><path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3l-8-14a2 2 0 0 0-3.4-.1Z" /><path d="M12 9v4m0 4h.01" /></>,
  grip: <><circle cx="9" cy="5" r="1" /><circle cx="15" cy="5" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="9" cy="19" r="1" /><circle cx="15" cy="19" r="1" /></>,
};

function Icon({ name, size = "var(--icon-size)" }) {
  return <svg style={{ width: size, height: size }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>;
}

function parseDate(date) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function dateString(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function addDays(date, amount) {
  const result = parseDate(date);
  result.setDate(result.getDate() + amount);
  return dateString(result);
}

function formatDate(date, options = { day: "numeric", month: "short" }) {
  return new Intl.DateTimeFormat("tr-TR", options).format(parseDate(date));
}

function timeToMinutes(time) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function getWeekOffset(date) {
  const [year, month, day] = date.split("-").map(Number);
  const [startYear, startMonth, startDay] = WEEK_START.split("-").map(Number);
  const difference = Date.UTC(year, month - 1, day) - Date.UTC(startYear, startMonth - 1, startDay);
  return Math.floor(difference / 604800000);
}

function compactTitle(title) {
  const words = title.trim().split(/\s+/);
  return words.length > 2 ? `${words.slice(0, 2).join(" ")}…` : words.join(" ");
}

function arrangeOverlaps(events) {
  const sorted = [...events].sort((a, b) => timeToMinutes(a.start) - timeToMinutes(b.start));
  const clusters = [];
  let group = [];
  let groupEnd = -1;

  sorted.forEach((item) => {
    const start = timeToMinutes(item.start);
    if (group.length && start >= groupEnd) {
      clusters.push(group);
      group = [];
      groupEnd = -1;
    }
    group.push(item);
    groupEnd = Math.max(groupEnd, start + item.duration * 60);
  });
  if (group.length) clusters.push(group);

  return clusters.flatMap((cluster) => {
    const laneEnds = [];
    const assigned = cluster.map((item) => {
      const start = timeToMinutes(item.start);
      let lane = laneEnds.findIndex((end) => end <= start);
      if (lane === -1) lane = laneEnds.length;
      laneEnds[lane] = start + item.duration * 60;
      return { ...item, lane };
    });
    return assigned.map((item) => ({ ...item, laneCount: laneEnds.length }));
  });
}

function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDate, setSelectedDate] = useState(addDays(WEEK_START, 3));
  const [courseFilter, setCourseFilter] = useState("Tümü");
  const [typeFilter, setTypeFilter] = useState("Tümü");
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [deadlines, setDeadlines] = useState(INITIAL_DEADLINES);
  const [selectedItem, setSelectedItem] = useState(null);
  const [draggingId, setDraggingId] = useState("");
  const [draggingEventId, setDraggingEventId] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("deadline");
  const [editingEventId, setEditingEventId] = useState("");
  const [toast, setToast] = useState("");
  const [form, setForm] = useState({ title: "", course: COURSES[0], date: selectedDate, time: "17:00", duration: "2" });
  const [formErrors, setFormErrors] = useState({});
  const [eventForm, setEventForm] = useState({
    title: "",
    type: "Ders",
    course: COURSES[0],
    date: selectedDate,
    time: "10:00",
    duration: "2",
    location: "",
    teacher: "",
    notes: "",
    recurring: false,
  });
  const [eventErrors, setEventErrors] = useState({});

  useEffect(() => {
    Object.assign(document.documentElement.dataset, DIALS);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!modalOpen) return undefined;
    function onKeyDown(event) {
      if (event.key === "Escape") setModalOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 3800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const weekStart = addDays(WEEK_START, weekOffset * 7);
  const weekDays = Array.from({ length: 5 }, (_, index) => {
    const date = addDays(weekStart, index);
    return { date, label: new Intl.DateTimeFormat("tr-TR", { weekday: "short" }).format(parseDate(date)) };
  });
  const weekEnd = weekDays[4].date;

  const scheduledEvents = useMemo(() => {
    const regular = events.map((item) => ({
      ...item,
      date: item.recurring ? addDays(item.date, weekOffset * 7) : item.date,
    })).filter((item) => item.date >= weekStart && item.date <= weekEnd);
    const planned = deadlines.filter((item) => item.planDate && item.status !== "Teslim edildi")
      .map((item) => ({
        ...item,
        id: `plan-${item.id}`,
        date: item.planDate,
        start: item.planTime,
        duration: item.planDuration,
        title: item.title,
        shortTitle: compactTitle(item.title),
        type: "Çalışma",
        location: "Çalışma bloğu",
        teacher: "Kişisel plan",
        notes: item.notes,
        files: item.files,
        deadlineId: item.id,
      })).filter((item) => item.date >= weekStart && item.date <= weekEnd);
    return [...regular, ...planned];
  }, [events, deadlines, weekOffset, weekStart, weekEnd]);

  const filteredEvents = scheduledEvents.filter((item) =>
    (courseFilter === "Tümü" || item.course === courseFilter) &&
    (typeFilter === "Tümü" || item.type === typeFilter),
  );
  const upcomingDeadlines = deadlines
    .filter((item) => item.status !== "Teslim edildi")
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  const weekHours = scheduledEvents
    .filter((item) => item.type === "Ders" || item.type === "Laboratuvar")
    .reduce((sum, item) => sum + item.duration, 0);
  const weekDeadlineCount = deadlines.filter((item) =>
    item.date >= weekStart && item.date <= addDays(weekStart, 6) && item.status !== "Teslim edildi",
  ).length;
  const weekExamCount = scheduledEvents.filter((item) => item.type === "Sınav").length;
  const selectedDetails = selectedItem
    ? selectedItem.kind === "deadline"
      ? deadlines.find((item) => item.id === selectedItem.id)
      : selectedItem.kind === "plan"
        ? deadlines.find((item) => item.id === selectedItem.id)
        : scheduledEvents.find((item) => item.id === selectedItem.id)
    : null;

  function chooseEvent(item) {
    if (item.type === "Çalışma") {
      setSelectedItem({ id: item.deadlineId, kind: "plan", date: item.date, time: item.start });
      return;
    }
    setSelectedItem({ id: item.id, kind: "event", date: item.date, time: item.start });
  }

  function chooseDeadline(item) {
    setSelectedItem({ id: item.id, kind: "deadline" });
  }

  function chooseDay(date) {
    setSelectedDate(date);
    setSelectedItem(null);
    setForm((current) => ({ ...current, date }));
  }

  function goToWeek(offset) {
    setWeekOffset(offset);
    setSelectedDate(addDays(addDays(WEEK_START, offset * 7), 3));
    setSelectedItem(null);
  }

  function openModal() {
    setForm({ title: "", course: COURSES[0], date: selectedDate, time: "17:00", duration: "2" });
    setFormErrors({});
    setModalMode("deadline");
    setEditingEventId("");
    setModalOpen(true);
  }

  function openEventModal() {
    setEventForm({
      title: "",
      type: "Ders",
      course: COURSES[0],
      date: selectedDate,
      time: "10:00",
      duration: "2",
      location: "",
      teacher: "",
      notes: "",
      recurring: false,
    });
    setEventErrors({});
    setEditingEventId("");
    setModalMode("event");
    setModalOpen(true);
  }

  function editEvent(item) {
    const source = events.find((event) => event.id === item.id);
    if (!source) {
      setToast("Etkinlik bulunamadı. Takvimi yenileyin ve yeniden deneyin.");
      return;
    }

    setEventForm({
      title: item.title,
      type: item.type,
      course: item.course,
      date: item.date,
      time: item.start,
      duration: String(item.duration),
      location: item.location,
      teacher: item.teacher,
      notes: item.notes,
      recurring: Boolean(source.recurring),
    });
    setEventErrors({});
    setEditingEventId(item.id);
    setModalMode("event");
    setModalOpen(true);
  }

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setFormErrors((current) => ({ ...current, [field]: "" }));
  }

  function updateEventForm(field, value) {
    setEventForm((current) => ({ ...current, [field]: value }));
    setEventErrors((current) => ({ ...current, [field]: "" }));
  }

  function addDeadline(event) {
    event.preventDefault();
    const errors = {};
    if (!form.title.trim()) errors.title = "Teslim başlığını yazın.";
    if (!form.date) errors.date = "Teslim tarihini seçin.";
    if (!form.time) errors.time = "Teslim saatini seçin.";
    const duration = Number(form.duration);
    if (!Number.isFinite(duration) || duration <= 0 || duration > 24) errors.duration = "Süre 0'dan büyük, en fazla 24 saat olmalı.";
    setFormErrors(errors);
    if (Object.keys(errors).length) return;

    const newDeadline = {
      id: `d-${Date.now()}`,
      title: form.title.trim(),
      course: form.course,
      date: form.date,
      time: form.time,
      duration,
      status: "Başlanmadı",
      planDate: "",
      planTime: "",
      planDuration: 0,
      location: "Ders portalı",
      teacher: "Ders sorumlusu",
      notes: "Yeni eklenen teslim için henüz not yok.",
      files: [],
    };
    setDeadlines((current) => [newDeadline, ...current]);
    setSelectedItem({ id: newDeadline.id, kind: "deadline" });
    setModalOpen(false);
    setToast("Yeni teslim planına eklendi.");
  }

  function saveEvent(event) {
    event.preventDefault();
    const errors = {};
    if (!eventForm.title.trim()) errors.title = "Etkinlik adını yazın.";
    const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(eventForm.date) ? parseDate(eventForm.date) : null;
    if (!parsedDate || dateString(parsedDate) !== eventForm.date) {
      errors.date = "Geçerli bir tarih seçin.";
    } else if (parsedDate.getDay() === 0 || parsedDate.getDay() === 6) {
      errors.date = "Takvimde yalnızca hafta içi günler gösterilir.";
    }
    if (!eventForm.time) errors.time = "Başlangıç saatini seçin.";
    const duration = Number(eventForm.duration);
    if (!Number.isFinite(duration) || duration <= 0 || duration > 12) errors.duration = "Süre 0'dan büyük, en fazla 12 saat olmalı.";
    setEventErrors(errors);
    if (Object.keys(errors).length) return;

    const id = editingEventId || `e-${Date.now()}`;
    const existing = events.find((item) => item.id === editingEventId);
    const savedEvent = {
      ...existing,
      id,
      date: eventForm.recurring ? addDays(eventForm.date, -weekOffset * 7) : eventForm.date,
      recurring: Boolean(eventForm.recurring),
      start: eventForm.time,
      duration,
      title: eventForm.title.trim(),
      shortTitle: compactTitle(eventForm.title),
      type: eventForm.type,
      course: eventForm.course,
      location: eventForm.location.trim() || "Yer belirtilmedi",
      teacher: eventForm.teacher.trim() || "Sorumlu belirtilmedi",
      notes: eventForm.notes.trim(),
      files: existing?.files || [],
    };

    setEvents((current) => editingEventId
      ? current.map((item) => item.id === editingEventId ? savedEvent : item)
      : [savedEvent, ...current],
    );
    setWeekOffset(getWeekOffset(eventForm.date));
    setSelectedDate(eventForm.date);
    setCourseFilter("Tümü");
    setTypeFilter("Tümü");
    setSelectedItem({ id, kind: "event", date: eventForm.date, time: eventForm.time });
    setModalOpen(false);
    setToast(editingEventId ? "Etkinlik güncellendi." : "Yeni etkinlik eklendi.");
  }

  function markSubmitted(item) {
    setDeadlines((current) => current.map((deadline) =>
      deadline.id === item.id ? { ...deadline, status: "Teslim edildi", planDate: "", planTime: "", planDuration: 0 } : deadline,
    ));
    setSelectedItem({ id: item.id, kind: "deadline" });
    setToast(`“${item.title}” teslim edildi olarak işaretlendi.`);
  }

  function dragDeadlineStart(event, item) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("application/x-planner-deadline", item.id);
    event.dataTransfer.setData("text/plain", item.id);
    setDraggingId(item.id);
  }

  function dragEventStart(event, item) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("application/x-planner-event", item.id);
    setDraggingEventId(item.id);
  }

  function dragCalendarItem(event, item) {
    if (item.type === "Çalışma") {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("application/x-planner-deadline", item.deadlineId);
      setDraggingId(item.deadlineId);
      return;
    }
    dragEventStart(event, item);
  }

  function dropTime(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeY = Math.max(0, Math.min(event.clientY - bounds.top, bounds.height));
    const minutesFromStart = 480 + Math.floor(relativeY / bounds.height * 720 / 30) * 30;
    const start = Math.min(minutesFromStart, 1170);
    return `${String(Math.floor(start / 60)).padStart(2, "0")}:${String(start % 60).padStart(2, "0")}`;
  }

  function handleCalendarDrop(event, date) {
    event.preventDefault();
    const eventId = event.dataTransfer.getData("application/x-planner-event") || draggingEventId;
    if (eventId) {
      const item = events.find((scheduled) => scheduled.id === eventId);
      if (!item) {
        setToast("Etkinlik artık bulunamıyor. Takvimi yenileyin ve yeniden deneyin.");
        return;
      }

      const time = dropTime(event);
      const eventDate = item.recurring ? addDays(date, -weekOffset * 7) : date;
      setEvents((current) => current.map((scheduled) =>
        scheduled.id === eventId ? { ...scheduled, date: eventDate, start: time } : scheduled,
      ));
      setSelectedDate(date);
      setSelectedItem({ id: eventId, kind: "event", date, time });
      setDraggingEventId("");
      setToast(`“${item.title}” ${formatDate(date)} ${time} saatine taşındı.`);
      return;
    }

    const deadlineId = event.dataTransfer.getData("application/x-planner-deadline") ||
      event.dataTransfer.getData("text/plain") ||
      draggingId;
    if (deadlineId) dropDeadline(event, date, deadlineId);
  }

  function dropDeadline(event, date, droppedId) {
    event.preventDefault();
    const id = droppedId || event.dataTransfer.getData("text/plain") || draggingId;
    const item = deadlines.find((deadline) => deadline.id === id);
    if (!item) return;

    const time = dropTime(event);
    const start = timeToMinutes(time);
    const planDuration = Math.min(item.duration, (1200 - start) / 60);

    setDeadlines((current) => current.map((deadline) =>
      deadline.id === id ? { ...deadline, planDate: date, planTime: time, planDuration } : deadline,
    ));
    setSelectedItem({ id, kind: "plan", date, time });
    setDraggingId("");
    setToast(`“${item.title}” için ${formatDate(date)} ${time} çalışma bloğu eklendi.`);
  }

  function removePlan(item) {
    setDeadlines((current) => current.map((deadline) =>
      deadline.id === item.id ? { ...deadline, planDate: "", planTime: "", planDuration: 0 } : deadline,
    ));
    setSelectedItem({ id: item.id, kind: "deadline" });
    setToast("Çalışma bloğu takvimden kaldırıldı.");
  }

  const detailDate = selectedItem?.kind === "plan" || selectedItem?.kind === "event"
    ? selectedItem.date
    : selectedDetails?.date;
  const detailTime = selectedItem?.kind === "plan" || selectedItem?.kind === "event"
    ? selectedItem.time
    : selectedDetails?.time;
  const detailDuration = selectedItem?.kind === "plan"
    ? selectedDetails?.planDuration
    : selectedDetails?.duration;

  return (
    <div className="planner-app">
      <header className="topbar">
        <a className="brand" href="?round=3" aria-label="Dönemlik ana sayfa">
          <span className="brand-mark"><Icon name="calendar" /></span>
          <span>Dönemlik</span>
          <span className="brand-divider" />
          <span className="brand-context">Haftalık plan</span>
        </a>
        <div className="topbar-actions">
          <span className="semester-label">2026–27 · Güz dönemi</span>
          <button className="icon-button" type="button" aria-label={theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç"} title={theme === "dark" ? "Açık tema" : "Koyu tema"} onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}>
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          <span className="user-name">Kerem</span>
        </div>
      </header>

      <main className="main">
        <section className="page-heading">
          <div>
            <div className="overline">YAZILIM MÜHENDİSLİĞİ · 3. SINIF</div>
            <h1>Haftanı netleştir.</h1>
            <p className="subtitle">Ders, sınav ve teslimlerini tek haftada gör. Bir bloğu seçip düzenle; yeni etkinlik veya teslim ekleyerek planını güncel tut.</p>
          </div>
          <div className="page-actions">
            <button className="button button-ghost" type="button" onClick={openEventModal}><Icon name="plus" /> Etkinlik ekle</button>
            <button className="button button-primary" type="button" onClick={openModal}><Icon name="plus" /> Yeni teslim</button>
          </div>
        </section>

        <section className="stats" aria-label="Bu haftanın yükü">
          <article className="stat-tile">
            <span className="stat-label">Ders ve laboratuvar</span>
            <div className="stat-value"><strong>{weekHours}</strong><span>saat</span></div>
            <div className="meter" aria-label={`${weekHours} saat ders`}><span style={{ width: `${Math.min(weekHours / 30 * 100, 100)}%` }} /></div>
          </article>
          <article className="stat-tile">
            <span className="stat-label">Yaklaşan teslim</span>
            <div className="stat-value"><strong>{weekDeadlineCount}</strong><span>bu hafta</span></div>
            <span className="stat-note">{deadlines.filter((item) => item.status === "Teslim edildi").length} tamamlandı</span>
          </article>
          <article className="stat-tile">
            <span className="stat-label">Sınav</span>
            <div className="stat-value"><strong>{weekExamCount}</strong><span>bu hafta</span></div>
            <span className="stat-note">{scheduledEvents.length} etkinlik planlandı</span>
          </article>
        </section>

        <section className="workspace">
          <section className="panel calendar-panel" aria-label="Haftalık takvim">
            <div className="panel-heading">
              <div>
                <h2>Haftalık takvim</h2>
                <p>{formatDate(weekStart)} – {formatDate(weekEnd, { day: "numeric", month: "long", year: "numeric" })}</p>
              </div>
              <div className="week-controls">
                <button className="button button-ghost compact-button" type="button" aria-label="Önceki hafta" onClick={() => goToWeek(weekOffset - 1)}><Icon name="left" /><span>Önceki</span></button>
                <button className="button button-ghost compact-button" type="button" onClick={() => goToWeek(0)} disabled={weekOffset === 0}>Bu hafta</button>
                <button className="button button-ghost compact-button" type="button" aria-label="Sonraki hafta" onClick={() => goToWeek(weekOffset + 1)}><span>Sonraki</span><Icon name="right" /></button>
              </div>
            </div>

            <div className="toolbar">
              <label className="filter-field"><span>Ders</span><select value={courseFilter} onChange={(event) => setCourseFilter(event.target.value)} aria-label="Derse göre filtrele"><option>Tümü</option>{COURSE_OPTIONS.map((course) => <option key={course}>{course}</option>)}</select></label>
              <label className="filter-field"><span>Tür</span><select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)} aria-label="Etkinlik türüne göre filtrele">{TYPE_OPTIONS.map((type) => <option key={type}>{type}</option>)}</select></label>
              <div className="legend" aria-label="Takvim işaretleri"><span><i className="legend-dot" />Ders</span><span><i className="legend-dot legend-exam" />Sınav</span><span><i className="legend-dot legend-conflict" />Çakışma</span></div>
            </div>

            <div className="calendar-scroll">
              <div className="calendar-grid">
                <div className="calendar-days">
                  <div className="time-spacer" />
                  {weekDays.map((day) => <button key={day.date} className={`day-heading ${day.date === selectedDate ? "day-selected" : ""}`} type="button" onClick={() => chooseDay(day.date)}>
                    <span>{day.label}</span><strong>{formatDate(day.date, { day: "numeric" })}</strong>
                  </button>)}
                </div>
                <div className="calendar-body">
                  <div className="time-axis">{HOURS.map((hour) => <div key={hour} className="hour-label">{String(hour).padStart(2, "0")}:00</div>)}</div>
                  {weekDays.map((day) => {
                    const dayItems = arrangeOverlaps(filteredEvents.filter((item) => item.date === day.date));
                    return <div
                      key={day.date}
                      className={`day-column ${day.date === selectedDate ? "column-selected" : ""} ${draggingId || draggingEventId ? "drop-ready" : ""}`}
                      onClick={() => chooseDay(day.date)}
                      onDragOver={(event) => { if (draggingId || draggingEventId) { event.preventDefault(); event.dataTransfer.dropEffect = "move"; } }}
                      onDrop={(event) => handleCalendarDrop(event, day.date)}
                    >
                      {HOURS.slice(0, -1).map((hour) => <div className="hour-slot" key={hour} />)}
                      {dayItems.map((item) => {
                        const start = timeToMinutes(item.start);
                        const top = ((start - 480) / 720) * 100;
                        const height = (item.duration * 60 / 720) * 100;
                        const left = item.lane * (100 / item.laneCount);
                        const width = 100 / item.laneCount;
                        const overlapping = dayItems.some((other) =>
                          other.id !== item.id &&
                          start < timeToMinutes(other.start) + other.duration * 60 &&
                          start + item.duration * 60 > timeToMinutes(other.start),
                        );
                        const selected = selectedItem?.id === (item.deadlineId || item.id);
                        return <button
                          key={item.id}
                          className={`event-block ${item.type === "Sınav" ? "event-exam" : ""} ${item.type === "Çalışma" ? "event-study" : ""} ${overlapping ? "event-overlap" : ""} ${selected ? "event-selected" : ""}`}
                          style={{ top: `${top}%`, height: `${height}%`, left: `calc(${left}% + var(--event-inset))`, width: `calc(${width}% - var(--event-gutter))` }}
                          type="button"
                          draggable
                          title={item.title}
                          aria-label={`${item.title}, ${item.start}, ${item.type}${overlapping ? ", çakışma var" : ""}. Sürükleyerek zamanını değiştirebilirsin.`}
                          onDragStart={(event) => dragCalendarItem(event, item)}
                          onDragEnd={() => { setDraggingEventId(""); setDraggingId(""); }}
                          onClick={(event) => { event.stopPropagation(); chooseEvent(item); }}
                        >
                          <span className="event-time">{item.start}{overlapping && <Icon name="alert" size="var(--small-icon-size)" />}</span>
                          <span className="event-title">{item.shortTitle || compactTitle(item.title)}</span>
                        </button>;
                      })}
                    </div>;
                  })}
                </div>
              </div>
              {!filteredEvents.length && <div className="calendar-empty">Bu hafta bu filtrelerle eşleşen etkinlik yok.</div>}
            </div>
            <div className="calendar-footer"><span>08.00–20.00 · Hafta içi</span><span>{filteredEvents.length} etkinlik</span></div>
          </section>

          <aside className="side-column">
            {selectedDetails ? (
              <section className="panel detail-panel" aria-label="Seçili etkinlik ayrıntıları">
                <div className="panel-heading side-heading">
                  <div><span className="overline">AYRINTILAR</span><h2>{selectedItem.kind === "event" ? selectedDetails.type : "Teslim"}</h2></div>
                  <button className="icon-button" type="button" aria-label="Ayrıntıları kapat" onClick={() => setSelectedItem(null)}><Icon name="close" /></button>
                </div>
                <h3 className="detail-title">{selectedDetails.title}</h3>
                <p className="detail-course">{selectedDetails.course}</p>
                <dl className="detail-list">
                  <div><dt><Icon name="calendar" />Tarih</dt><dd>{formatDate(detailDate || selectedDetails.date, { weekday: "long", day: "numeric", month: "long" })}</dd></div>
                  <div><dt><Icon name="clock" />Saat</dt><dd>{detailTime || selectedDetails.time}{selectedItem.kind === "event" || selectedItem.kind === "plan" ? ` · ${detailDuration} saat` : ""}</dd></div>
                  {selectedItem.kind === "plan" && <div><dt>Son teslim</dt><dd>{formatDate(selectedDetails.date, { day: "numeric", month: "short" })} · {selectedDetails.time}</dd></div>}
                  <div><dt><Icon name="pin" />Yer</dt><dd>{selectedDetails.location}</dd></div>
                  <div><dt>Yürütücü</dt><dd>{selectedDetails.teacher}</dd></div>
                  {selectedDetails.status && <div><dt>Durum</dt><dd><span className={`status-chip ${selectedDetails.status === "Teslim edildi" ? "status-done" : ""}`}>{selectedDetails.status}</span></dd></div>}
                </dl>
                <section className="detail-section"><h4>Notlar</h4><p>{selectedDetails.notes || "Bu etkinlik için henüz not eklenmedi."}</p></section>
                <section className="detail-section"><h4>İlgili dosyalar</h4>
                  {selectedDetails.files?.length ? <ul className="file-list">{selectedDetails.files.map((file) => <li key={file}><Icon name="file" /><span>{file}</span></li>)}</ul> : <p className="muted-copy">Henüz dosya eklenmedi.</p>}
                </section>
                {selectedDetails.status && selectedDetails.status !== "Teslim edildi" && <div className="detail-actions">
                  {selectedDetails.planDate && <button className="button button-ghost" type="button" onClick={() => removePlan(selectedDetails)}>Çalışma bloğunu kaldır</button>}
                  <button className="button button-ghost" type="button" onClick={() => markSubmitted(selectedDetails)}><Icon name="check" /> Teslim edildi</button>
                </div>}
                {selectedItem.kind === "event" && <div className="detail-actions">
                  <button className="button button-ghost" type="button" onClick={() => editEvent(selectedDetails)}>Etkinliği düzenle</button>
                </div>}
                {selectedDetails.status === "Teslim edildi" && <p className="success-note"><Icon name="check" /> Bu teslim tamamlandı.</p>}
              </section>
            ) : (
              <section className="panel deadline-panel" aria-label="Yaklaşan teslimler">
                <div className="panel-heading side-heading">
                  <div><span className="overline">SONRAKİ ADIMLAR</span><h2>Yaklaşan teslimler</h2></div>
                  <span className="count-chip">{upcomingDeadlines.length}</span>
                </div>
                <div className="deadline-list">
                  {upcomingDeadlines.length ? upcomingDeadlines.slice(0, 4).map((item) => {
                    const remaining = Math.ceil((parseDate(item.date) - new Date(new Date().toDateString())) / 86400000);
                    return <button
                      className={`deadline-row ${draggingId === item.id ? "is-dragging" : ""}`}
                      type="button"
                      draggable={item.status !== "Teslim edildi"}
                      key={item.id}
                      onClick={() => chooseDeadline(item)}
                      onDragStart={(event) => dragDeadlineStart(event, item)}
                      onDragEnd={() => setDraggingId("")}
                      aria-label={`${item.title}, ${formatDate(item.date)}, ${item.status}. Takvime sürükleyerek çalışma saati planla.`}
                    >
                      <span className="deadline-date">{formatDate(item.date, { day: "2-digit", month: "short" })}<small>{item.time}</small></span>
                      <span className="deadline-copy"><strong>{item.title}</strong><small>{item.course}</small><span className="deadline-status">{item.planDate ? `Planlandı · ${formatDate(item.planDate)} ${item.planTime}` : item.status}</span></span>
                      <span className={`remaining ${remaining <= 1 ? "remaining-soon" : ""}`}>{remaining < 0 ? "Geçti" : remaining === 0 ? "Bugün" : `${remaining} gün`}</span>
                      <span className="drag-handle" aria-hidden="true"><Icon name="grip" /></span>
                    </button>;
                  }) : <div className="empty-side">Yaklaşan teslim yok. Yeni bir teslim ekleyerek dönem planını güncelle.</div>}
                </div>
                <p className="drag-hint"><Icon name="grip" /> Bir teslimi takvimdeki güne sürükleyerek çalışma saati planla.</p>
                <p className="conflict-note"><Icon name="alert" /> Salı 10.00’da kulüp toplantısı OOP dersiyle çakışıyor.</p>
              </section>
            )}
          </aside>
        </section>
      </main>

      {modalOpen && <div className="modal-scrim" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}>
        <form className="modal" onSubmit={modalMode === "deadline" ? addDeadline : saveEvent} noValidate aria-labelledby="modal-title">
          <div className="modal-heading">
            <div><span className="overline">DÖNEM PLANI</span><h2 id="modal-title">{modalMode === "deadline" ? "Yeni teslim" : editingEventId ? "Etkinliği düzenle" : "Yeni etkinlik"}</h2></div>
            <button className="icon-button" type="button" aria-label="Kapat" onClick={() => setModalOpen(false)}><Icon name="close" /></button>
          </div>
          {modalMode === "deadline" ? (
            <>
              <label className="field"><span>Ders</span><select value={form.course} onChange={(event) => updateForm("course", event.target.value)}>{COURSES.map((course) => <option key={course}>{course}</option>)}</select></label>
              <label className="field"><span>Ödev başlığı</span><input autoFocus value={form.title} onChange={(event) => updateForm("title", event.target.value)} placeholder="Örn. Dönem projesi raporu" aria-invalid={Boolean(formErrors.title)} aria-describedby={formErrors.title ? "title-error" : undefined} />{formErrors.title && <small className="field-error" id="title-error">{formErrors.title}</small>}</label>
              <div className="field-grid">
                <label className="field"><span>Teslim tarihi</span><input type="date" value={form.date} onChange={(event) => updateForm("date", event.target.value)} aria-invalid={Boolean(formErrors.date)} />{formErrors.date && <small className="field-error">{formErrors.date}</small>}</label>
                <label className="field"><span>Saat</span><input type="time" value={form.time} onChange={(event) => updateForm("time", event.target.value)} aria-invalid={Boolean(formErrors.time)} />{formErrors.time && <small className="field-error">{formErrors.time}</small>}</label>
              </div>
              <label className="field"><span>Tahmini çalışma süresi (saat)</span><input type="number" min="0.5" max="24" step="0.5" value={form.duration} onChange={(event) => updateForm("duration", event.target.value)} aria-invalid={Boolean(formErrors.duration)} aria-describedby={formErrors.duration ? "duration-error" : undefined} />{formErrors.duration && <small className="field-error" id="duration-error">{formErrors.duration}</small>}</label>
            </>
          ) : (
            <>
              <div className="field-grid">
                <label className="field"><span>Etkinlik türü</span><select value={eventForm.type} onChange={(event) => updateEventForm("type", event.target.value)}>{["Ders", "Laboratuvar", "Sınav", "Topluluk"].map((type) => <option key={type}>{type}</option>)}</select></label>
                <label className="field"><span>Ders / topluluk</span><select value={eventForm.course} onChange={(event) => updateEventForm("course", event.target.value)}>{COURSE_OPTIONS.map((course) => <option key={course}>{course}</option>)}</select></label>
              </div>
              <label className="field"><span>Etkinlik adı</span><input autoFocus value={eventForm.title} onChange={(event) => updateEventForm("title", event.target.value)} placeholder="Örn. Proje değerlendirmesi" aria-invalid={Boolean(eventErrors.title)} aria-describedby={eventErrors.title ? "event-title-error" : undefined} />{eventErrors.title && <small className="field-error" id="event-title-error">{eventErrors.title}</small>}</label>
              <div className="field-grid">
                <label className="field"><span>Tarih</span><input type="date" value={eventForm.date} onChange={(event) => updateEventForm("date", event.target.value)} aria-invalid={Boolean(eventErrors.date)} aria-describedby={eventErrors.date ? "event-date-error" : undefined} />{eventErrors.date && <small className="field-error" id="event-date-error">{eventErrors.date}</small>}</label>
                <label className="field"><span>Başlangıç saati</span><input type="time" value={eventForm.time} onChange={(event) => updateEventForm("time", event.target.value)} aria-invalid={Boolean(eventErrors.time)} />{eventErrors.time && <small className="field-error">{eventErrors.time}</small>}</label>
              </div>
              <div className="field-grid">
                <label className="field"><span>Süre (saat)</span><input type="number" min="0.5" max="12" step="0.5" value={eventForm.duration} onChange={(event) => updateEventForm("duration", event.target.value)} aria-invalid={Boolean(eventErrors.duration)} aria-describedby={eventErrors.duration ? "event-duration-error" : undefined} />{eventErrors.duration && <small className="field-error" id="event-duration-error">{eventErrors.duration}</small>}</label>
                <label className="field"><span>Yer</span><input value={eventForm.location} onChange={(event) => updateEventForm("location", event.target.value)} placeholder="Örn. M5 Amfi 2" /></label>
              </div>
              <label className="field"><span>Hoca / sorumlu</span><input value={eventForm.teacher} onChange={(event) => updateEventForm("teacher", event.target.value)} placeholder="Örn. Dr. Selin Aksoy" /></label>
              <label className="field"><span>Not</span><textarea rows="3" value={eventForm.notes} onChange={(event) => updateEventForm("notes", event.target.value)} placeholder="Hazırlık veya gündem notu" /></label>
              <label className="repeat-field"><input type="checkbox" checked={eventForm.recurring} onChange={(event) => updateEventForm("recurring", event.target.checked)} /><span>Her hafta tekrarla</span></label>
            </>
          )}
          <div className="modal-actions">
            <button type="button" className="button button-ghost" onClick={() => setModalOpen(false)}>Vazgeç</button>
            <button type="submit" className="button button-primary">{modalMode === "deadline" ? "Teslimi kaydet" : "Etkinliği kaydet"}</button>
          </div>
        </form>
      </div>}

      <div className={`toast ${toast ? "toast-visible" : ""}`} role="status" aria-live="polite"><Icon name="check" />{toast}</div>
    </div>
  );
}

export default App;
