import { useMemo, useState } from "react";
import {
  Activity,
  ChevronDown,
  ChevronUp,
  CircleHelp,
  Construction,
  Filter,
  Layers3,
  MapPin,
  Menu,
  Search,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import MapPanel from "./components/MapPanel";
import ProjectDrawer from "./components/ProjectDrawer";
import ParkTicketDrawer from "./components/ParkTicketDrawer";
import IssueReportForm from "./components/IssueReportForm";
import {
  projects,
  type CitizenComment,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
} from "./data/projects";
import type {
  IssueReportDraft,
  MapLocation,
  StoredIssueReport,
} from "./data/issues";
import { fa } from "./utils/fa";

const categories: (ProjectCategory | "همه دسته‌ها")[] = [
  "همه دسته‌ها",
  "حمل‌ونقل",
  "محیط‌زیست",
  "بازآفرینی شهری",
  "زیرساخت شهری",
  "فضای سبز",
];
const statuses: (ProjectStatus | "همه وضعیت‌ها")[] = [
  "همه وضعیت‌ها",
  "در حال اجرا",
  "مراحل پایانی",
  "تکمیل فاز اول",
];
const loadComments = (): Record<string, CitizenComment[]> => {
  try {
    return JSON.parse(
      localStorage.getItem("rashtnama-comments-v1") || "{}",
    ) as Record<string, CitizenComment[]>;
  } catch {
    return {};
  }
};

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProjectCategory | "همه دسته‌ها">(
    "همه دسته‌ها",
  );
  const [status, setStatus] = useState<ProjectStatus | "همه وضعیت‌ها">(
    "همه وضعیت‌ها",
  );
  const [selected, setSelected] = useState<Project | null>(null);
  const [parkTicketsOpen, setParkTicketsOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [commentsByProject, setCommentsByProject] =
    useState<Record<string, CitizenComment[]>>(loadComments);
  const [toast, setToast] = useState("");
  const [pickIssueLocation, setPickIssueLocation] = useState(false);
  const [issueLocation, setIssueLocation] = useState<MapLocation | null>(null);
  const [issueFormOpen, setIssueFormOpen] = useState(false);
  const visibleProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          (category === "همه دسته‌ها" || project.category === category) &&
          (status === "همه وضعیت‌ها" || project.status === status) &&
          project.title
            .toLocaleLowerCase("fa")
            .includes(query.trim().toLocaleLowerCase("fa")),
      ),
    [category, status, query],
  );
  const avgProgress = Math.round(
    projects.reduce((sum, project) => sum + project.progress, 0) /
      projects.length,
  );
  const postComment = (comment: CitizenComment) => {
    if (!selected) return;
    setCommentsByProject((previous) => {
      const next = {
        ...previous,
        [selected.id]: [...(previous[selected.id] || []), comment],
      };
      localStorage.setItem("rashtnama-comments-v1", JSON.stringify(next));
      return next;
    });
  };
  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };
  const saveIssueReport = (draft: IssueReportDraft) => {
    try {
      const previous = JSON.parse(
        localStorage.getItem("rashtnama-issue-reports-v1") || "[]",
      ) as StoredIssueReport[];
      const report: StoredIssueReport = {
        ...draft,
        id: `local-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem(
        "rashtnama-issue-reports-v1",
        JSON.stringify([report, ...previous].slice(0, 100)),
      );
      setIssueFormOpen(false);
      notify("گزارش در همین مرورگر ثبت شد؛ هنوز به نهاد دولتی ارسال نشده است.");
    } catch {
      notify(
        "ذخیره محلی گزارش ممکن نشد. این نسخه نمایشی به سامانه دولتی متصل نیست.",
      );
    }
  };
  const chooseIssueLocation = (location: MapLocation) => {
    setIssueLocation(location);
    setPickIssueLocation(false);
    setIssueFormOpen(true);
  };
  const openProject = (project: Project) => {
    setParkTicketsOpen(false);
    setSelected(project);
    setMobileMenu(false);
  };
  const openParkTickets = () => {
    setSelected(null);
    setParkTicketsOpen(true);
  };
  const categoryClass = (item: Project) =>
    item.category === "حمل‌ونقل"
      ? "transport"
      : item.category === "محیط‌زیست" || item.category === "فضای سبز"
        ? "green"
        : item.category === "بازآفرینی شهری"
          ? "culture"
          : "infra";
  return (
    <div className="app-shell" dir="rtl">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark">
            <span>ر</span>
            <i />
          </div>
          <div className="brand-copy">
            <strong>رشت هوشمند</strong>
            <span>سامانه هوشمند پروژه‌های عمرانی</span>
          </div>
        </div>
        <div className="topbar-center">
          <span className="live-badge">
            <i /> پایش شهری
          </span>
          <span className="topbar-divider" />
          <span className="topbar-subtitle">
            شهر رشت <b>·</b> استان گیلان
          </span>
        </div>
        <div className="topbar-actions">
          <span className="update-date">
            آذر ۱۴۰۵ <i /> داده نمایشی
          </span>
          <button
            className={`mobile-menu-toggle ${mobileMenu ? "active" : ""}`}
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="نمایش فهرست پروژه‌ها"
          >
            {mobileMenu ? <X size={19} /> : <Menu size={19} />}
          </button>
          <button
            className="help-button"
            onClick={() =>
              notify(
                "این داشبورد نسخه نمایشی است؛ داده‌های پروژه‌ها نمونه هستند.",
              )
            }
          >
            <CircleHelp size={17} />
            <span>درباره سامانه</span>
          </button>
        </div>
      </header>
      <div className="dashboard-layout">
        <aside className={`project-sidebar ${mobileMenu ? "mobile-open" : ""}`}>
          <div className="sidebar-intro">
            <div className="sidebar-title-row">
              <div>
                <span className="eyebrow">پایش توسعه شهری</span>
                <h1>پروژه‌های رشت</h1>
              </div>
              <span className="project-total">
                {fa(projects.length)} <small>طرح</small>
              </span>
            </div>
            <p>تصویری شفاف از مسیر ساختن شهر</p>
          </div>
          <div className="search-box">
            <Search size={17} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی نام پروژه..."
              aria-label="جستجوی پروژه"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="پاک‌کردن جستجو">
                <X size={15} />
              </button>
            )}
            <kbd>⌘ K</kbd>
          </div>
          <div className="filters-heading">
            <span>
              <Filter size={14} /> پالایش پروژه‌ها
            </span>
            <button
              onClick={() => {
                setCategory("همه دسته‌ها");
                setStatus("همه وضعیت‌ها");
                setQuery("");
              }}
            >
              پاک‌سازی
            </button>
          </div>
          <div className="filter-selects">
            <label>
              <span>دسته‌بندی</span>
              <select
                value={category}
                onChange={(event) =>
                  setCategory(
                    event.target.value as ProjectCategory | "همه دسته‌ها",
                  )
                }
              >
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              <span>وضعیت اجرا</span>
              <select
                value={status}
                onChange={(event) =>
                  setStatus(
                    event.target.value as ProjectStatus | "همه وضعیت‌ها",
                  )
                }
              >
                {statuses.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="project-list-header">
            <strong>فهرست پروژه‌ها</strong>
            <span>{fa(visibleProjects.length)} مورد</span>
          </div>
          <div className="project-list">
            {visibleProjects.length ? (
              visibleProjects.map((project, index) => (
                <motion.button
                  key={project.id}
                  className={`project-list-card ${selected?.id === project.id ? "active" : ""}`}
                  onClick={() => openProject(project)}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.035 }}
                  layout
                >
                  <div className="list-card-photo">
                    <img src={project.images[0].src} alt="" />
                    <span
                      className={`category-dot ${categoryClass(project)}`}
                    />
                  </div>
                  <div className="list-card-info">
                    <div className="list-card-title">
                      <strong>{project.shortTitle}</strong>
                      <span
                        className={`status-indicator ${project.status === "مراحل پایانی" ? "finish" : project.status === "تکمیل فاز اول" ? "phase" : ""}`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <div className="list-card-bottom">
                      <span>{project.category}</span>
                      <b>{fa(project.progress)}٪</b>
                    </div>
                    <div className="mini-progress">
                      <i style={{ width: `${project.progress}%` }} />
                    </div>
                  </div>
                </motion.button>
              ))
            ) : (
              <div className="empty-state">
                <Search size={19} />
                <span>پروژه‌ای با این مشخصات پیدا نشد.</span>
                <button
                  onClick={() => {
                    setQuery("");
                    setCategory("همه دسته‌ها");
                    setStatus("همه وضعیت‌ها");
                  }}
                >
                  نمایش همه پروژه‌ها
                </button>
              </div>
            )}
          </div>
          <button
            className="summary-toggle"
            onClick={() => setSummaryOpen(!summaryOpen)}
            aria-expanded={summaryOpen}
          >
            <span>
              <Activity size={16} /> نمای کلی شهر
            </span>
            {summaryOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          <AnimatePresence initial={false}>
            {summaryOpen && (
              <motion.div
                className="city-summary"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                <div className="summary-metric">
                  <div>
                    <span className="summary-icon">
                      <Construction size={16} />
                    </span>
                    <span>پروژه‌های فعال</span>
                  </div>
                  <strong>
                    {fa(projects.length)}
                    <small> طرح</small>
                  </strong>
                </div>
                <div className="summary-metric">
                  <div>
                    <span className="summary-icon teal">
                      <Layers3 size={16} />
                    </span>
                    <span>میانگین پیشرفت</span>
                  </div>
                  <strong>
                    {fa(avgProgress)}
                    <small>٪</small>
                  </strong>
                </div>
                <div className="summary-foot">
                  <span>به‌روزرسانی نمایشی</span>
                  <b>
                    <i /> آذر ۱۴۰۵
                  </b>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="sidebar-footer">
            <span>نسخه نمایشی · اطلاعات نمونه</span>
            <span className="footer-mark">R / ۰۱</span>
          </div>
        </aside>
        <main className="map-stage">
          <MapPanel
            projects={visibleProjects}
            selected={selected}
            onSelect={openProject}
            pickLocationMode={pickIssueLocation}
            issueLocation={issueLocation}
            onLocationPick={chooseIssueLocation}
            onParkSelect={openParkTickets}
          />
          <div className="map-floating-top">
            <div className="map-context">
              {/* <span className="map-context-icon">
                <Layers3 size={16} />
              </span>
              <div>
                <strong>نقشه پروژه‌های عمرانی</strong>
                <span>نمایش زنده روی نقشه رشت</span>
              </div> */}
              <button
                className={`issue-report-launcher ${pickIssueLocation ? "active" : ""}`}
                onClick={() => {
                  setIssueFormOpen(false);
                  setPickIssueLocation(true);
                }}
              >
                <MapPin size={15} />
                <span>گزارش مشکل در این محل</span>
              </button>
            </div>
            <div className="map-top-actions">
              <div className="map-key">
                <span>
                  <i className="key-dot transport" /> حمل‌ونقل
                </span>
                <span>
                  <i className="key-dot green" /> محیط و فضای سبز
                </span>
                <span>
                  <i className="key-dot culture" /> بازآفرینی شهری
                </span>
              </div>
            </div>
          </div>
          <AnimatePresence>
            {pickIssueLocation && (
              <motion.div
                className="issue-select-prompt"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <span>روی محل وقوع مشکل در نقشه کلیک یا لمس کنید.</span>
                <button onClick={() => setPickIssueLocation(false)}>لغو</button>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="map-bottom-note">
            <span className="north-mark">N</span>
            <span>رشت، گیلان</span>
            <i />{" "}
            <span>
              {fa(37.2808)}° شمالی&nbsp; / &nbsp;{fa(49.5832)}° شرقی
            </span>
          </div>
          <div className="map-demo-note">
            <span className="demo-pulse" /> داده‌ها و موقعیت پروژه‌ها نمایشی
            هستند
          </div>
        </main>
      </div>
      <AnimatePresence>
        {selected && (
          <ProjectDrawer
            key={selected.id}
            project={selected}
            comments={[
              ...selected.comments,
              ...(commentsByProject[selected.id] || []),
            ]}
            onClose={() => setSelected(null)}
            onComment={postComment}
            onToast={notify}
            onFundingRequest={() => {}}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {parkTicketsOpen && (
          <ParkTicketDrawer onClose={() => setParkTicketsOpen(false)} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {issueFormOpen && issueLocation && (
          <IssueReportForm
            key={`${issueLocation.lat}-${issueLocation.lng}`}
            location={issueLocation}
            onClose={() => {
              setIssueFormOpen(false);
              setIssueLocation(null);
            }}
            onSubmit={saveIssueReport}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast-message"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <span>
              <Activity size={15} />
            </span>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
      {mobileMenu && (
        <button
          className="mobile-scrim"
          aria-label="بستن فهرست"
          onClick={() => setMobileMenu(false)}
        />
      )}
    </div>
  );
}
