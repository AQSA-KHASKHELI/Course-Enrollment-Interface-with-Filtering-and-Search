// src/CourseEnrollmentDashboardV3.jsx
import React, { useState, useMemo } from "react";
import {
  Search,
  X,
  Clock,
  Star,
  BookOpen,
  CheckCircle2,
  Code2,
  Database,
  PenTool,
  Briefcase,
  Megaphone,
  ChevronRight,
  Users,
} from "lucide-react";

// ---------- Brand Brand Component ----------
function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <defs>
        <linearGradient id="pw-grad" x1="0" y1="0" x2="40" y2="40">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#pw-grad)" />
      <rect x="10" y="21" width="5" height="10" rx="1.5" fill="white" fillOpacity="0.55" />
      <rect x="17.5" y="15" width="5" height="16" rx="1.5" fill="white" fillOpacity="0.8" />
      <rect x="25" y="9" width="5" height="22" rx="1.5" fill="white" />
    </svg>
  );
}

// ---------- Category Metadata ----------
const CATEGORY_META = {
  "Web Development": { icon: Code2, bg: "bg-rose-500", soft: "bg-rose-50 text-rose-700" },
  "Data Science": { icon: Database, bg: "bg-sky-500", soft: "bg-sky-50 text-sky-700" },
  Design: { icon: PenTool, bg: "bg-fuchsia-500", soft: "bg-fuchsia-50 text-fuchsia-700" },
  Business: { icon: Briefcase, bg: "bg-amber-500", soft: "bg-amber-50 text-amber-700" },
  Marketing: { icon: Megaphone, bg: "bg-teal-500", soft: "bg-teal-50 text-teal-700" },
};
const CATEGORIES = Object.keys(CATEGORY_META);

// ---------- Mock Seed Data ----------
const seedCourses = [
  { id: 1, title: "React for Production", instructor: "Mina Alvarez", category: "Web Development", level: "Intermediate", duration: "6 weeks", hours: "24 hrs", rating: 4.8, price: 149, seatsFilled: 42, seatsTotal: 50, description: "Build and ship real React applications — component architecture, state management, testing, and deployment pipelines used in production teams.", curriculum: ["Component patterns & composition", "State management with hooks and context", "Testing with React Testing Library", "CI/CD and deployment to Vercel"] },
  { id: 2, title: "Practical SQL for Analysts", instructor: "Devon Park", category: "Data Science", level: "Beginner", duration: "4 weeks", hours: "16 hrs", rating: 4.9, price: 99, seatsFilled: 18, seatsTotal: 60, description: "Go from zero to confident with SQL — querying, joins, window functions, and building reports analysts use every day.", curriculum: ["SELECT, WHERE, and filtering data", "Joins across multiple tables", "Aggregations and window functions", "Building a reporting dashboard"] },
  { id: 3, title: "UI Design Fundamentals", instructor: "Sofia Bianchi", category: "Design", level: "Beginner", duration: "5 weeks", hours: "20 hrs", rating: 4.7, price: 129, seatsFilled: 50, seatsTotal: 50, description: "Learn the principles behind interfaces that feel effortless — layout, type, color, and how to critique your own work like a pro.", curriculum: ["Grid systems and visual hierarchy", "Typography and color theory", "Prototyping in Figma", "Running a design critique"] },
  { id: 4, title: "Machine Learning Foundations", instructor: "Devon Park", category: "Data Science", level: "Advanced", duration: "8 weeks", hours: "32 hrs", rating: 4.6, price: 199, seatsFilled: 31, seatsTotal: 40, description: "A rigorous introduction to supervised and unsupervised learning, with hands-on model building in Python from day one.", curriculum: ["Regression and classification models", "Model evaluation and overfitting", "Clustering and dimensionality reduction", "Capstone: end-to-end ML project"] },
  { id: 5, title: "Startup Finance Essentials", instructor: "Priya Nair", category: "Business", level: "Beginner", duration: "3 weeks", hours: "12 hrs", rating: 4.5, price: 89, seatsFilled: 12, seatsTotal: 45, description: "Read a balance sheet, model runway, and speak the language investors expect — built for first-time founders.", curriculum: ["Reading financial statements", "Modeling runway and burn rate", "Pricing and unit economics", "Pitching to investors"] },
  { id: 6, title: "Growth Marketing Playbook", instructor: "Jonas Weber", category: "Marketing", level: "Intermediate", duration: "5 weeks", hours: "18 hrs", rating: 4.4, price: 119, seatsFilled: 47, seatsTotal: 50, description: "Channel strategy, funnel analytics, and experimentation frameworks used by growth teams to find repeatable acquisition loops.", curriculum: ["Mapping the acquisition funnel", "Running A/B tests that matter", "Retention and lifecycle campaigns", "Attribution and reporting"] },
  { id: 7, title: "Advanced CSS & Layout", instructor: "Mina Alvarez", category: "Web Development", level: "Advanced", duration: "4 weeks", hours: "16 hrs", rating: 4.8, price: 109, seatsFilled: 9, seatsTotal: 35, description: "Grid, container queries, and animation techniques for interfaces that hold up across every screen size.", curriculum: ["CSS Grid and subgrid", "Container queries", "Fluid type and spacing scales", "Performant animation"] },
  { id: 8, title: "Product Design Systems", instructor: "Sofia Bianchi", category: "Design", level: "Intermediate", duration: "6 weeks", hours: "22 hrs", rating: 4.9, price: 159, seatsFilled: 22, seatsTotal: 40, description: "Design and document a token-based system that scales across a product — components, guidelines, and governance.", curriculum: ["Design tokens and theming", "Building a component library", "Documentation that gets used", "Rolling out to a team"] },
];

function statusOf(filled, total) {
  if (filled >= total) return { label: "Full", cls: "bg-rose-50 text-rose-700 ring-rose-600/20" };
  if (filled / total >= 0.85) return { label: "Filling fast", cls: "bg-amber-50 text-amber-700 ring-amber-600/20" };
  return { label: "Open", cls: "bg-emerald-50 text-emerald-700 ring-emerald-600/20" };
}

// ---------- Child Component: Individual Course Row ----------
function CourseRow({ course, onOpen, enrolled }) {
  const meta = CATEGORY_META[course.category];
  const Icon = meta.icon;
  const status = statusOf(course.seatsFilled, course.seatsTotal);
  const seatsLeft = Math.max(0, course.seatsTotal - course.seatsFilled);

  return (
    <button
      onClick={() => onOpen(course)}
      className="group flex w-full flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:border-indigo-200 hover:shadow-md sm:flex-row sm:items-center sm:p-5"
    >
      <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${meta.bg}`}>
        <Icon size={24} className="text-white" strokeWidth={2} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-indigo-700">
            {course.title}
          </h3>
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${status.cls}`}>
            {enrolled ? "Enrolled" : status.label}
          </span>
        </div>
        <p className="line-clamp-1 text-sm text-slate-500">{course.description}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span className="font-medium text-slate-700">{course.instructor}</span>
          <span className="flex items-center gap-1"><Clock size={11} /> {course.duration}</span>
          <span className="flex items-center gap-1"><Star size={11} className="fill-amber-400 text-amber-400" /> {course.rating}</span>
          <span className="flex items-center gap-1"><Users size={11} /> {seatsLeft} seats left</span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end sm:gap-1">
        <p className="font-display text-lg font-extrabold text-slate-900">${course.price}</p>
        <ChevronRight size={18} className="text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-indigo-500" />
      </div>
    </button>
  );
}

// ---------- Main Application Component ----------
export default function CourseEnrollmentDashboardV3() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [enrolledIds, setEnrolledIds] = useState(new Set());

  const filtered = useMemo(() => {
    return seedCourses.filter((c) => {
      const q = search.toLowerCase();
      const matchesSearch = c.title.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q);
      const matchesCategory = activeCategory === "All" || c.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  function toggleEnroll(course) {
    setEnrolledIds((prev) => {
      const next = new Set(prev);
      if (next.has(course.id)) next.delete(course.id);
      else next.add(course.id);
      return next;
    });
  }

  return (
    <div className="min-h-screen w-full bg-slate-50 font-sans text-slate-900antialiased">
      {/* Navbar */}
      <div className="sticky top-0 z-30 border-b border-slate-800 bg-slate-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Logo />
            <span className="font-display text-lg font-bold text-white">Pathwise</span>
          </div>
          <div className="hidden items-center gap-6 text-sm font-medium text-slate-300 sm:flex">
            <span className="cursor-pointer text-white">Browse</span>
            <span className="cursor-pointer hover:text-white">My Courses</span>
            <span className="cursor-pointer hover:text-white">Instructors</span>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500 text-xs font-semibold text-white">
            {enrolledIds.size}
          </div>
        </div>
      </div>

      {/* Hero Header Area */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 pb-14 pt-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-200">
            {seedCourses.length} live courses
          </p>
          <h1 className="max-w-lg font-display text-3xl font-extrabold text-white sm:text-4xl">
            Learn something new this month
          </h1>
          <p className="mt-2 max-w-md text-sm text-indigo-100">
            Browse hands-on courses across web development, data, design, business, and marketing.
          </p>
        </div>
      </div>

      {/* Control Panel Filter Card */}
      <div className="mx-auto -mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-lg sm:p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by course title or instructor..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-shadow focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["All", ...CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                    activeCategory === cat
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Stream Container */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="mb-4 text-sm text-slate-500">
          {filtered.length} course{filtered.length !== 1 ? "s" : ""}
          {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
        </p>

        {filtered.length > 0 ? (
          <div className="flex flex-col gap-3">
            {filtered.map((course) => (
              <CourseRow
                key={course.id}
                course={course}
                onOpen={setSelected}
                enrolled={enrolledIds.has(course.id)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white py-16 text-center shadow-sm">
            <BookOpen size={28} className="text-slate-300" />
            <p className="text-sm font-medium text-slate-600">No courses match your search.</p>
            <p className="text-xs text-slate-400">Try a different keyword or category.</p>
          </div>
        )}
      </div>

      {/* Informative Side-Modal/Drawer Overlay */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className={`flex items-center justify-between p-5 ${CATEGORY_META[selected.category].bg}`}>
              <div className="flex items-center gap-3">
                {React.createElement(CATEGORY_META[selected.category].icon, { size: 22, className: "text-white" })}
                <span className="text-sm font-semibold text-white">{selected.category}</span>
              </div>
              <button onClick={() => setSelected(null)} className="rounded-md p-1.5 text-white/80 hover:bg-white/10 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <div className="px-6 pb-6 pt-5">
              <h2 className="font-display text-xl font-bold text-slate-900">{selected.title}</h2>
              <p className="mt-1 text-sm text-slate-500">
                {selected.instructor} · {selected.level} level
              </p>

              <div className="mt-4 grid grid-cols-4 gap-2 rounded-xl bg-slate-50 p-3 text-center">
                <div>
                  <p className="text-xs text-slate-400">Duration</p>
                  <p className="text-sm font-semibold text-slate-800">{selected.duration}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Time</p>
                  <p className="text-sm font-semibold text-slate-800">{selected.hours}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Rating</p>
                  <p className="text-sm font-semibold text-slate-800">{selected.rating}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Seats left</p>
                  <p className="text-sm font-semibold text-slate-800">
                    {Math.max(0, selected.seatsTotal - selected.seatsFilled)}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">{selected.description}</p>

              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">What you'll learn</p>
                <ul className="space-y-2">
                  {selected.curriculum.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-indigo-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                <p className="font-display text-lg font-extrabold text-slate-900">${selected.price}</p>
                <button
                  onClick={() => toggleEnroll(selected)}
                  disabled={!enrolledIds.has(selected.id) && selected.seatsFilled >= selected.seatsTotal}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold shadow-sm transition-colors disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 ${
                    enrolledIds.has(selected.id)
                      ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      : "bg-amber-500 text-white hover:bg-amber-600"
                  }`}
                >
                  {enrolledIds.has(selected.id) ? (
                    <><CheckCircle2 size={15} /> Enrolled</>
                  ) : selected.seatsFilled >= selected.seatsTotal ? (
                    "Class full"
                  ) : (
                    "Enroll now"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}